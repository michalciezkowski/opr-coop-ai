import {
  canEndRound,
  createInitialGameState,
  createInitialObjectives,
  cycleObjectiveOwner,
  deployAmbushUnit,
  deployRandomly,
  disembarkAllFromTransport,
  disembarkUnit,
  drawNextAiActivation,
  endRound,
  setTransportPassenger,
  setUnitActivity,
  setUnitMorale,
  setUnitRole,
  stepUnitZone,
  toggleLimitedWeapon,
} from './engine.ts';
import { UI_TEXT, getZoneLabel } from './i18n.ts';
import {
  adjustVp,
  discardMissionCard,
  drawUpToThree,
  scoreMissionCard,
  startMissionDeck,
} from './missions.ts';
import { createManualUnit, parseArmyForgeRoster } from './parser.ts';
import { drawRoundDoctrine, rollCasterSpell } from './tactics.ts';
import type { ActivityState, GameState, Language, TacticalRole } from './types.ts';
import { attachTooltipEvents, hideRuleTooltip, renderHeader } from './ui-helpers.ts';
import { renderPlayPhase } from './ui-play.ts';
import {
  renderDeployPhase,
  renderImportPhase,
  renderVerifyPhase,
} from './ui-setup.ts';

const SAMPLE_ROSTER = `++ Blessed Sisters (v3.6.1) [GF 2000pts] [10 Units] ++

Celestial High Sister [1] Q3+ D4+ | 65pts | Hero, Tough(3), Devout, Armor(3+)
Hand Weapon (A3)

Fanatic Superior [1] Q5+ D5+ | 80pts | Devout, Fearless, Hero, Piercing Charge, Tough(3), Fast Aura
Great Chain-Sword (A4, Shred)
| Joined to:
Fanatic Sisters [10] Q5+ D5+ | 150pts | 10x Fearless, 10x Devout, 10x Piercing Charge
10x Dual Arc-Flails (A2)

Warrior Sisters [10] Q4+ D4+ | 265pts | 10x Devout, Regeneration Aura
8x Battle Rifle (24", A1), 10x Strike (A1), 2x Heavy Machinegun (30", A3, AP(1))

Warrior Sisters [10] Q4+ D4+ | 245pts | 10x Devout, Regeneration Aura
8x Battle Rifle (24", A1), 10x Strike (A1), 2x Heavy Flamer (12", A1, AP(1), Blast(3), Reliable)

Assault Sisters [10] Q4+ D4+ | 390pts | 10x Flying, 10x Devout, 10x Furious
8x Pistol (12", A1, Assault), 10x Energy Sword (A1, Rending), 2x Burst Plasma Pistol (12", A2, AP(2), Assault)

Vanguard Snipers [3] Q4+ D4+ | 130pts | 3x Scout, 3x Strider, 3x Devout, 3x Stealth
3x Strike (A1), 3x Sniper Rifle (30", A1, AP(1), Reliable, Takedown)

Vanguard Snipers [3] Q4+ D4+ | 125pts | 3x Scout, 3x Strider, 3x Devout, 3x Stealth
3x Flame-Sniper Carbine (18", A1, Blast(3), Reliable), 3x Strike (A1)

Biker Fanatics [6] Q5+ D5+ | 300pts | 6x Fast, 6x Fearless, Tough(3), 6x Devout, 6x Piercing Charge
6x Assault Bike-Rifle (12", A2, Assault), 6x Chain-Sword (A1, Shred)

Exo-Suit [1] Q4+ D3+ | 100pts | Fear(1), Tough(6), Devout
Energy Mace (A1, AP(1), Blast(3)), Stomp (A2, AP(1))

APC [1] Q4+ D3+ | 150pts | Devout, Fast, Tough(6), Transport(11)
Hull Burst Cyclic Rifle (18", A3, Ignores Cover, Surge), Overrun (A2, Thrust)`;

const MAX_UNDO_HISTORY = 30;

let state: GameState = createInitialGameState('pl');
let undoStack: GameState[] = [];
let rawRosterDraft = '';
let importError = '';
let infoAlert = '';

function t() {
  return UI_TEXT[state.lang];
}

function pushUndoSnapshot(): void {
  const snapshot = JSON.parse(JSON.stringify(state)) as GameState;
  undoStack.push(snapshot);
  if (undoStack.length > MAX_UNDO_HISTORY) {
    undoStack.shift();
  }
}

function render(): void {
  hideRuleTooltip();
  document.documentElement.lang = state.lang;
  const root = document.getElementById('app');
  if (!root) {
    return;
  }

  let bodyHtml = '';
  if (state.phase === 'import') {
    bodyHtml = renderImportPhase(state, rawRosterDraft, importError);
  } else if (state.phase === 'verify') {
    bodyHtml = renderVerifyPhase(state);
  } else if (state.phase === 'deploy') {
    bodyHtml = renderDeployPhase(state);
  } else {
    bodyHtml = renderPlayPhase(state, undoStack.length > 0, infoAlert);
  }

  root.innerHTML = `${renderHeader(state)}<main>${bodyHtml}</main>`;
}

function handleAction(button: HTMLElement): void {
  const action = button.getAttribute('data-action');
  const unitId = button.getAttribute('data-unit-id');
  if (!action) return;

  switch (action) {
    case 'set-lang': {
      const nextLang = button.getAttribute('data-lang') as Language | null;
      if (nextLang !== 'pl' && nextLang !== 'en') return;
      state = { ...state, lang: nextLang };
      importError = '';
      render();
      break;
    }
    case 'load-sample': {
      rawRosterDraft = SAMPLE_ROSTER;
      importError = '';
      render();
      break;
    }
    case 'clear-import': {
      rawRosterDraft = '';
      importError = '';
      render();
      break;
    }
    case 'parse-roster': {
      const textarea = document.getElementById('roster-textarea') as HTMLTextAreaElement | null;
      rawRosterDraft = textarea ? textarea.value : rawRosterDraft;
      const parsed = parseArmyForgeRoster(rawRosterDraft, state.lang);
      if (parsed.units.length === 0) {
        importError = parsed.warnings[0] ?? t().parseEmptyFallback;
        render();
        return;
      }
      importError = '';
      state = {
        ...state,
        phase: 'verify',
        rosterTitle: parsed.title,
        expectedUnitCount: parsed.expectedUnitCount,
        parseWarnings: parsed.warnings,
        units: parsed.units,
        round: 1,
        lastDraw: null,
      };
      render();
      break;
    }
    case 'back-to-import': {
      state = { ...state, phase: 'import' };
      render();
      break;
    }
    case 'delete-unit': {
      if (!unitId) return;
      state = {
        ...state,
        units: state.units
          .filter((u) => u.id !== unitId)
          .map((u) => (u.embarkedInId === unitId ? { ...u, embarkedInId: null } : u)),
      };
      render();
      break;
    }
    case 'add-unit': {
      const nameInput = document.getElementById('new-unit-name') as HTMLInputElement | null;
      const weaponsInput = document.getElementById('new-unit-weapons') as HTMLInputElement | null;
      const name = nameInput?.value.trim() ?? '';
      if (!name) {
        nameInput?.focus();
        return;
      }
      state = {
        ...state,
        units: [...state.units, createManualUnit(name, weaponsInput?.value ?? '')],
      };
      render();
      break;
    }
    case 'accept-and-deploy': {
      if (state.units.length === 0) return;
      state = {
        ...state,
        phase: 'deploy',
        units: deployRandomly(state.units),
        objectives: createInitialObjectives(),
        round: 1,
        lastDraw: null,
      };
      render();
      break;
    }
    case 'back-to-verify': {
      state = { ...state, phase: 'verify' };
      render();
      break;
    }
    case 'reroll-deploy': {
      state = { ...state, units: deployRandomly(state.units) };
      render();
      break;
    }
    case 'start-game': {
      undoStack = [];
      infoAlert = '';
      state = {
        ...state,
        phase: 'play',
        round: 1,
        lastDraw: null,
        lastCasterRoll: null,
        objectives: createInitialObjectives(),
        missions: startMissionDeck(state.missions),
        currentDoctrine: state.doctrinesEnabled ? drawRoundDoctrine() : null,
      };
      render();
      break;
    }
    case 'cycle-objective': {
      const objNum = Number.parseInt(button.getAttribute('data-obj-number') ?? '0', 10);
      if (!Number.isFinite(objNum) || objNum < 1 || objNum > 6) return;
      pushUndoSnapshot();
      state = { ...state, objectives: cycleObjectiveOwner(state.objectives, objNum) };
      render();
      break;
    }
    case 'undo': {
      const prev = undoStack.pop();
      if (!prev) return;
      state = { ...prev, lang: state.lang };
      infoAlert = '';
      render();
      break;
    }
    case 'move-left': {
      if (!unitId) return;
      if (state.phase === 'play') pushUndoSnapshot();
      state = { ...state, units: stepUnitZone(state.units, unitId, -1) };
      render();
      break;
    }
    case 'move-right': {
      if (!unitId) return;
      if (state.phase === 'play') pushUndoSnapshot();
      state = { ...state, units: stepUnitZone(state.units, unitId, 1) };
      render();
      break;
    }
    case 'draw-ai': {
      pushUndoSnapshot();
      const result = drawNextAiActivation(state);
      state = { ...result.state, lastCasterRoll: null };
      render();
      break;
    }
    case 'end-round': {
      if (!canEndRound(state.units)) return;
      pushUndoSnapshot();
      const ambushIdsBefore = new Set(
        state.units
          .filter((u) => u.inAmbushReserve && u.activity !== 'destroyed')
          .map((u) => u.id),
      );
      state = endRound(state);
      if (ambushIdsBefore.size > 0 && state.round >= 2) {
        const deployedList = state.units
          .filter((u) => ambushIdsBefore.has(u.id))
          .map((u) => `${u.name} (${getZoneLabel(u.zone, state.lang)})`)
          .join(', ');
        if (deployedList) {
          infoAlert = t().ambushDeployedBanner(deployedList);
        }
      }
      render();
      break;
    }
    case 'deploy-ambush-now': {
      if (!unitId) return;
      pushUndoSnapshot();
      state = { ...state, units: deployAmbushUnit(state.units, unitId) };
      render();
      break;
    }
    case 'reroll-doctrine': {
      pushUndoSnapshot();
      state = { ...state, currentDoctrine: drawRoundDoctrine() };
      render();
      break;
    }
    case 'roll-caster-spell': {
      if (!unitId) return;
      const level = Number.parseInt(button.getAttribute('data-caster-level') ?? '1', 10);
      state = { ...state, lastCasterRoll: rollCasterSpell(unitId, level) };
      render();
      break;
    }
    case 'toggle-morale': {
      if (!unitId) return;
      const unit = state.units.find((u) => u.id === unitId);
      if (!unit) return;
      pushUndoSnapshot();
      const nextMorale = unit.morale === 'normal' ? 'shaken' : 'normal';
      state = { ...state, units: setUnitMorale(state.units, unitId, nextMorale) };
      render();
      break;
    }
    case 'toggle-destroyed': {
      if (!unitId) return;
      const unit = state.units.find((u) => u.id === unitId);
      if (!unit) return;
      pushUndoSnapshot();
      const nextActivity: ActivityState = unit.activity === 'destroyed' ? 'ready' : 'destroyed';
      if (nextActivity === 'destroyed') {
        const passengers = state.units.filter((u) => u.embarkedInId === unitId);
        if (passengers.length > 0) {
          infoAlert = t().transportDestroyedAlert(
            unit.name,
            passengers.map((p) => p.name).join(', '),
          );
        }
      }
      state = { ...state, units: setUnitActivity(state.units, unitId, nextActivity) };
      render();
      break;
    }
    case 'disembark-unit': {
      if (!unitId) return;
      pushUndoSnapshot();
      state = { ...state, units: disembarkUnit(state.units, unitId) };
      render();
      break;
    }
    case 'disembark-transport': {
      if (!unitId) return;
      pushUndoSnapshot();
      state = { ...state, units: disembarkAllFromTransport(state.units, unitId) };
      render();
      break;
    }
    case 'dismiss-alert': {
      infoAlert = '';
      render();
      break;
    }
    case 'score-mission': {
      const code = button.getAttribute('data-card-code');
      const winner = button.getAttribute('data-winner') as 'player' | 'ai' | null;
      const vp = Number.parseInt(button.getAttribute('data-vp') ?? '0', 10);
      if (!code || !winner || !Number.isFinite(vp)) return;
      pushUndoSnapshot();
      state = { ...state, missions: scoreMissionCard(state.missions, code, winner, vp) };
      render();
      break;
    }
    case 'discard-mission': {
      const code = button.getAttribute('data-card-code');
      if (!code) return;
      pushUndoSnapshot();
      state = { ...state, missions: discardMissionCard(state.missions, code, false) };
      render();
      break;
    }
    case 'mulligan-mission': {
      const code = button.getAttribute('data-card-code');
      if (!code) return;
      pushUndoSnapshot();
      state = { ...state, missions: discardMissionCard(state.missions, code, true) };
      render();
      break;
    }
    case 'refill-missions': {
      pushUndoSnapshot();
      state = { ...state, missions: drawUpToThree(state.missions) };
      render();
      break;
    }
    case 'vp-delta': {
      const side = button.getAttribute('data-side') as 'player' | 'ai' | null;
      const delta = Number.parseInt(button.getAttribute('data-delta') ?? '0', 10);
      if (!side || !Number.isFinite(delta)) return;
      pushUndoSnapshot();
      state = { ...state, missions: adjustVp(state.missions, side, delta) };
      render();
      break;
    }
    case 'reset-game': {
      const ok = window.confirm(t().confirmReset);
      if (!ok) return;
      state = createInitialGameState(state.lang);
      undoStack = [];
      rawRosterDraft = '';
      importError = '';
      infoAlert = '';
      render();
      break;
    }
    default:
      break;
  }
}

function attachEvents(): void {
  const root = document.getElementById('app');
  if (!root) return;

  root.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null;
    const button = target?.closest<HTMLElement>('[data-action]');
    if (button) handleAction(button);
  });

  root.addEventListener('input', (event) => {
    const target = event.target as HTMLInputElement | HTMLTextAreaElement | null;
    if (!target) return;

    if (target.id === 'roster-textarea') {
      rawRosterDraft = target.value;
      return;
    }

    const editNameId = target.getAttribute('data-edit-name');
    if (editNameId) {
      state = {
        ...state,
        units: state.units.map((u) => (u.id === editNameId ? { ...u, name: target.value } : u)),
      };
      return;
    }

    const editWeaponsId = target.getAttribute('data-edit-weapons');
    if (editWeaponsId) {
      state = {
        ...state,
        units: state.units.map((u) => {
          if (u.id !== editWeaponsId || u.profiles.length !== 1) return u;
          return { ...u, profiles: [{ ...u.profiles[0], weapons: target.value }] };
        }),
      };
    }
  });

  root.addEventListener('change', (event) => {
    const target = event.target as HTMLInputElement | HTMLSelectElement | null;
    if (!target) return;

    const limitedUnitId = target.getAttribute('data-toggle-limited-unit');
    const limitedKey = target.getAttribute('data-limited-key');
    if (limitedUnitId && limitedKey) {
      pushUndoSnapshot();
      state = {
        ...state,
        units: toggleLimitedWeapon(state.units, limitedUnitId, limitedKey),
      };
      render();
      return;
    }

    const activityUnitId = target.getAttribute('data-change-activity');
    if (activityUnitId) {
      pushUndoSnapshot();
      const nextActivity = target.value as ActivityState;
      if (nextActivity === 'destroyed') {
        const unit = state.units.find((u) => u.id === activityUnitId);
        const passengers = state.units.filter((u) => u.embarkedInId === activityUnitId);
        if (unit && passengers.length > 0) {
          infoAlert = t().transportDestroyedAlert(
            unit.name,
            passengers.map((p) => p.name).join(', '),
          );
        }
      }
      state = { ...state, units: setUnitActivity(state.units, activityUnitId, nextActivity) };
      render();
      return;
    }

    const assignTransportId = target.getAttribute('data-assign-passenger');
    if (assignTransportId) {
      const passengerId = target.value ? target.value : null;
      state = { ...state, units: setTransportPassenger(state.units, assignTransportId, passengerId) };
      render();
      return;
    }

    const roleUnitId = target.getAttribute('data-change-role');
    if (roleUnitId) {
      state = { ...state, units: setUnitRole(state.units, roleUnitId, target.value as TacticalRole) };
      return;
    }

    const toggleSetting = target.getAttribute('data-toggle-setting');
    if (toggleSetting && target instanceof HTMLInputElement) {
      if (toggleSetting === 'missions') {
        state = { ...state, missions: { ...state.missions, enabled: target.checked } };
      } else if (toggleSetting === 'challenge') {
        state = {
          ...state,
          missions: { ...state.missions, challengeBonusesEnabled: target.checked },
        };
      } else if (toggleSetting === 'doctrines') {
        state = { ...state, doctrinesEnabled: target.checked };
      }
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  attachEvents();
  attachTooltipEvents(() => state.lang);
  render();
});
