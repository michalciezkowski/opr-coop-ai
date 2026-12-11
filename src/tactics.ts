import { getRoleLabel, getZoneLabel } from './i18n.ts';
import type {
  ActiveMissionCard,
  CasterRollResult,
  GameState,
  Language,
  Rng,
  RoundDoctrine,
  TacticalGuidance,
  TacticalRole,
  Unit,
  UnitProfile,
} from './types.ts';

export const ROUND_DOCTRINES: readonly RoundDoctrine[] = [
  {
    id: 'suppressive_fire',
    title: { pl: 'Ostrzał Zaporowy', en: 'Suppressive Fire' },
    effect: {
      pl: 'Jednostki z bronią dystansową preferują Hold/Advance + Shoot zamiast Rush; priorytetowo ostrzeliwują oddziały graczy zbliżające się do znaczników.',
      en: 'Ranged units prefer Hold/Advance + Shoot over Rush; prioritize shooting player units approaching objectives.',
    },
  },
  {
    id: 'all_out_assault',
    title: { pl: 'Szturm Totalny', en: 'All-Out Assault' },
    effect: {
      pl: 'Wszystkie oddziały (poza snajperami) prą agresywnie do przodu — jeśli szarża jest w zasięgu, wybieraj Charge ponad ostrożne strzelanie.',
      en: 'All units (except snipers) push aggressively forward — whenever a Charge is in reach, prefer Charge over cautious shooting.',
    },
  },
  {
    id: 'flanking_maneuver',
    title: { pl: 'Oskrzydlenie', en: 'Flanking Maneuver' },
    effect: {
      pl: 'Jednostki na skrzydłach (Lewa/Prawa) celowo omijają środek stołu, naciskając na boczne znaczniki i tyły linii graczy.',
      en: 'Units on the flanks (Left/Right) deliberately bypass the center, pressuring side objectives and player backlines.',
    },
  },
  {
    id: 'hold_the_line',
    title: { pl: 'Obrona Pozycji', en: 'Hold the Line' },
    effect: {
      pl: 'Priorytetem jest osłona (Cover) i utrzymanie już zdobytych znaczników — unikaj wystawiania się na otwarty ogień bez potrzeby.',
      en: 'Prioritize Cover and holding already seized objectives — avoid exposing units to open fire unnecessarily.',
    },
  },
  {
    id: 'headhunters',
    title: { pl: 'Polowanie na Liderów', en: 'Headhunters' },
    effect: {
      pl: 'Cała armia AI skupia ogień na najgroźniejszym widocznym celu (Bohater, Caster lub najdroższy/najtwardszy model graczy w zasięgu).',
      en: 'The entire AI army focuses fire on the highest-threat visible target (Hero, Caster, or toughest/most expensive player unit in range).',
    },
  },
  {
    id: 'tactical_reposition',
    title: { pl: 'Taktyczne Przegrupowanie', en: 'Tactical Reposition' },
    effect: {
      pl: 'Jednostki aktywnie szukają nieobsadzonych korytarzy i niebronionych znaczników, rozciągając front graczy na całą szerokość stołu.',
      en: 'Units actively seek open corridors and undefended objectives, stretching the players’ front across the entire table.',
    },
  },
];

export function drawRoundDoctrine(rng: Rng = Math.random): RoundDoctrine {
  const raw = rng();
  const clamped = Number.isFinite(raw) ? Math.min(Math.max(raw, 0), 0.999999999) : 0;
  return ROUND_DOCTRINES[Math.floor(clamped * ROUND_DOCTRINES.length)];
}

export function extractCasterLevel(profiles: UnitProfile[]): number | null {
  const combinedRules = profiles.map((p) => p.rules).join(', ');
  const match = combinedRules.match(/\bCaster\((\d+)\)/i);
  if (!match) return null;
  const level = Number.parseInt(match[1], 10);
  return Number.isFinite(level) && level > 0 ? level : null;
}

export function hasAmbushRule(profiles: UnitProfile[]): boolean {
  const combinedRules = profiles.map((p) => p.rules).join(', ');
  return /\bAmbush\b/i.test(combinedRules);
}

export function rollCasterSpell(
  unitId: string,
  casterLevel: number,
  rng: Rng = Math.random,
): CasterRollResult {
  const raw = rng();
  const clamped = Number.isFinite(raw) ? Math.min(Math.max(raw, 0), 0.999999999) : 0;
  const d3 = Math.floor(clamped * 3) + 1;
  return {
    unitId,
    casterLevel,
    d3,
    total: d3 + casterLevel,
  };
}

export const TACTICAL_ROLES: readonly TacticalRole[] = [
  'objective',
  'fire_support',
  'assault',
  'flanker',
  'heavy',
  'transport',
];

export const ROLE_LABELS: Record<TacticalRole, string> = {
  fire_support: 'Wsparcie / Snajper',
  assault: 'Szturmowiec (Melee)',
  flanker: 'Flankownik (Mobilny)',
  heavy: 'Ciężki / Taran',
  objective: 'Zdobywca (Piechota)',
  transport: 'Transport',
};

export function isSkirmishRosterTitle(title: string): boolean {
  return /\[(?:GFF|AOFS)\b/i.test(title);
}

export function getMaxWeaponRange(weaponsText: string): number {
  const matches = weaponsText.matchAll(/(\d+)"/g);
  let maxRange = 0;
  for (const m of matches) {
    const val = Number.parseInt(m[1], 10);
    if (Number.isFinite(val) && val > maxRange) {
      maxRange = val;
    }
  }
  return maxRange;
}

function getMaxToughValue(rulesText: string): number {
  const matches = rulesText.matchAll(/Tough\((\d+)\)/gi);
  let maxTough = 0;
  for (const m of matches) {
    const val = Number.parseInt(m[1], 10);
    if (Number.isFinite(val) && val > maxTough) {
      maxTough = val;
    }
  }
  return maxTough;
}

export function extractTransportCapacity(profiles: UnitProfile[]): number | null {
  const combinedRules = profiles.map((p) => p.rules).join(', ');
  const match = combinedRules.match(/\bTransport\((\d+)\)/i);
  if (!match) {
    return null;
  }
  const capacity = Number.parseInt(match[1], 10);
  return Number.isFinite(capacity) && capacity > 0 ? capacity : null;
}

export function getTotalModelCount(unit: Pick<Unit, 'profiles'>): number {
  return unit.profiles.reduce((sum, p) => sum + p.modelCount, 0);
}

export function extractKeyTags(profiles: UnitProfile[]): string[] {
  const combinedRules = profiles.map((p) => p.rules).join(', ');
  const combinedWeapons = profiles.map((p) => p.weapons).join(', ');
  const tags: string[] = [];

  const transportMatch = combinedRules.match(/\bTransport\((\d+)\)/i);
  if (transportMatch) {
    tags.push(`Transport(${transportMatch[1]})`);
  }

  const casterMatch = combinedRules.match(/\bCaster\((\d+)\)/i);
  if (casterMatch) {
    tags.push(`Caster(${casterMatch[1]})`);
  }

  const ruleChecks: Array<{ regex: RegExp; label: string }> = [
    { regex: /\bAmbush\b/i, label: 'Ambush' },
    { regex: /\bScout\b/i, label: 'Scout' },
    { regex: /\bHero\b/i, label: 'Hero' },
    { regex: /\bFlying\b/i, label: 'Flying' },
    { regex: /\bFast\b/i, label: 'Fast' },
    { regex: /\bTeleport\b/i, label: 'Teleport' },
    { regex: /\bRelentless\b/i, label: 'Relentless' },
    { regex: /\bStealth\b/i, label: 'Stealth' },
  ];

  for (const check of ruleChecks) {
    if (check.regex.test(combinedRules)) {
      tags.push(check.label);
    }
  }

  if (/\bIndirect\b/i.test(combinedRules) || /\bIndirect\b/i.test(combinedWeapons)) {
    tags.push('Indirect');
  }

  const maxTough = getMaxToughValue(combinedRules);
  if (maxTough >= 6) {
    tags.push(`Tough(${maxTough})`);
  }

  return tags;
}

export function classifyUnitRole(
  profiles: UnitProfile[],
  isSkirmish = false,
): TacticalRole {
  const combinedRules = profiles.map((p) => p.rules).join(', ');
  const combinedWeapons = profiles.map((p) => p.weapons).join(', ');
  const maxRange = getMaxWeaponRange(combinedWeapons);
  const maxTough = getMaxToughValue(combinedRules);

  const hasTransport = extractTransportCapacity(profiles) !== null;
  const hasIndirect = /\bIndirect\b/i.test(combinedRules) || /\bIndirect\b/i.test(combinedWeapons);
  const hasRelentless = /\bRelentless\b/i.test(combinedRules);
  const hasTakedown = /\bTakedown\b/i.test(combinedWeapons) || /\bSniper\b/i.test(combinedWeapons);
  const hasFear = /\bFear\(/i.test(combinedRules);
  const hasMobility = /\b(Fast|Flying|Scout|Teleport|Ambush|Infiltrate|Rapid Ambush)\b/i.test(
    combinedRules,
  );
  const hasMeleeRule = /\b(Furious|Piercing Charge|Impact\(|Bounding|Rapid Charge)\b/i.test(
    combinedRules,
  );
  const isHeavyTough = isSkirmish ? maxTough > 9 : maxTough >= 6;

  if (hasTransport) {
    return 'transport';
  }
  if (hasFear || isHeavyTough) {
    return 'heavy';
  }
  if (hasIndirect || hasTakedown || (hasRelentless && maxRange >= 18) || maxRange >= 30) {
    return 'fire_support';
  }
  if (hasMobility) {
    return 'flanker';
  }
  if (maxRange === 0 || (hasMeleeRule && maxRange <= 18)) {
    return 'assault';
  }
  return 'objective';
}

export function rebalanceMeleeRosterRoles(units: Unit[]): Unit[] {
  if (units.length === 0) return units;
  const pureMeleeCount = units.filter((u) => {
    const weapons = u.profiles.map((p) => p.weapons).join(', ');
    return getMaxWeaponRange(weapons) === 0;
  }).length;

  // If at least half of the roster is pure melee, any assault unit with a ranged weapon (even 6"-9") becomes objective (Infantry)
  if (pureMeleeCount * 2 < units.length) {
    return units;
  }

  return units.map((u) => {
    if (u.role !== 'assault') return u;
    const weapons = u.profiles.map((p) => p.weapons).join(', ');
    return getMaxWeaponRange(weapons) > 0 ? { ...u, role: 'objective' } : u;
  });
}

function formatMissionDirective(item: ActiveMissionCard, lang: Language): string {
  if (item.card.code === '44' && item.rolledObjective) {
    return lang === 'en'
      ? `[44 CHANGING PRIORITY] Priority: Objective #${item.rolledObjective} (1 VP / 2 VP if stolen).`
      : `[44 CHANGING PRIORITY] Priorytet: Znacznik #${item.rolledObjective} (1 VP / 2 VP za odbicie).`;
  }
  return `[${item.card.code} ${item.card.title}] ${item.card.aiDirective[lang]}`;
}

function buildWeaponAndRuleInsights(
  unit: Unit,
  lang: Language,
): {
  targetPriorities: string[];
  specialReminders: string[];
} {
  const combinedRules = unit.profiles.map((p) => p.rules).join(', ');
  const combinedWeapons = unit.profiles.map((p) => p.weapons).join(', ');

  const targetPriorities: string[] = [];
  const specialReminders: string[] = [];

  if (/\bTakedown\b/i.test(combinedWeapons)) {
    targetPriorities.push(
      lang === 'en'
        ? 'Takedown: target an enemy Hero, Caster, or highest-value model in the unit.'
        : 'Takedown: celuj w Bohatera (Hero), Castera lub najcenniejszy model w oddziale.',
    );
  }
  if (/\bDeadly\(/i.test(combinedWeapons) || /\bAP\([2-9]\)/i.test(combinedWeapons)) {
    targetPriorities.push(
      lang === 'en'
        ? 'Deadly / high AP: target Tough models or units with the best Defense (D2+/D3+).'
        : 'Deadly / wysokie AP: celuj w modele z Tough lub najlepszym Defense (D2+/D3+).',
    );
  }
  if (/\bBlast\(/i.test(combinedWeapons)) {
    targetPriorities.push(
      lang === 'en'
        ? 'Blast: prioritize the largest multi-model unit in range.'
        : 'Blast: priorytetowo wybieraj najliczniejszy oddział w zasięgu.',
    );
  }
  if (targetPriorities.length === 0) {
    targetPriorities.push(
      lang === 'en'
        ? 'Standard: closest unactivated target in the open (if closest is in Cover and another valid target is in the open, target the open one).'
        : 'Standard: najbliższy nieaktywowany cel poza osłoną (jeśli najbliższy jest w Cover, a inny na otwartym — wybierz ten na otwartym).',
    );
  }

  if (/\bIndirect\b/i.test(combinedRules) || /\bIndirect\b/i.test(combinedWeapons)) {
    specialReminders.push(
      lang === 'en'
        ? 'Indirect: if an enemy is in range, always Hold and shoot (ignores cover/LOS).'
        : 'Indirect: jeśli wróg jest w zasięgu, wykonaj Hold i strzelaj (ignorujesz zasłony).',
    );
  }
  if (/\bRelentless\b/i.test(combinedRules)) {
    specialReminders.push(
      lang === 'en'
        ? 'Relentless: if an enemy is in range, Hold and shoot (extra hits on 6s).'
        : 'Relentless: jeśli masz cel w zasięgu, wykonaj Hold i strzelaj (bonusowe trafienia na 6).',
    );
  }
  if (/\bCaster\(/i.test(combinedRules)) {
    specialReminders.push(
      lang === 'en'
        ? 'Caster: cast a spell after moving (roll D3+X for a random spell; if no valid target/tokens, cycle to the next).'
        : 'Caster: po ruchu rzuć zaklęcie (rzuć D3+X dla losowego czaru z listy; jeśli brak celu/tokenów, przejdź do kolejnego).',
    );
  }
  if (/\bAmbush\b/i.test(combinedRules)) {
    specialReminders.push(
      lang === 'en'
        ? 'Ambush: if kept in reserve, deploy at the start of Round 2 onto a flank or behind player lines.'
        : 'Ambush: jeśli unit był w rezerwie, wystaw go na początku 2. rundy na flankę lub za linią graczy.',
    );
  }
  if (/\bScout\b/i.test(combinedRules)) {
    specialReminders.push(
      lang === 'en'
        ? 'Scout: deploys after all other units, following AI deployment rules.'
        : 'Scout: rozstawia się po wszystkich innych unitach (zgodnie z zasadami AI).',
    );
  }

  return { targetPriorities, specialReminders };
}

function getPriorityObjectiveNumbers(state: GameState): number[] {
  if (!state.missions.enabled) {
    return [];
  }
  const nums = new Set<number>();
  for (const item of state.missions.active) {
    if (item.card.objectiveNumber !== undefined) {
      nums.add(item.card.objectiveNumber);
    }
    if (item.card.code === '44' && item.rolledObjective !== undefined) {
      nums.add(item.rolledObjective);
    }
  }
  return Array.from(nums).sort((a, b) => a - b);
}

interface ObjectiveAnalysis {
  objectiveHint: string;
  corridorRule: string;
}

function getAdjacentZones(zone: Unit['zone']): Unit['zone'][] {
  if (zone === 'left') return ['center', 'right'];
  if (zone === 'right') return ['center', 'left'];
  return ['left', 'right'];
}

function analyzeObjectivesForUnit(
  unit: Unit,
  state: GameState,
  lang: Language,
): ObjectiveAnalysis {
  const zoneLabel = getZoneLabel(unit.zone, lang);
  const objectives = state.objectives ?? [];
  const missionObjNums = new Set(getPriorityObjectiveNumbers(state));
  const holdObjNums = new Set(
    state.missions.enabled
      ? state.missions.active
          .filter((item) => item.card.category === 'hold' && item.card.objectiveNumber !== undefined)
          .map((item) => item.card.objectiveNumber as number)
      : [],
  );

  const inZoneAll = objectives.filter((o) => o.zone === unit.zone);
  const inZoneUncontrolled = inZoneAll.filter((o) => o.owner !== 'ai');
  const missionUncontrolled = objectives.filter(
    (o) => missionObjNums.has(o.number) && o.owner !== 'ai',
  );
  const holdOwnedInZone = inZoneAll.filter(
    (o) => holdObjNums.has(o.number) && o.owner === 'ai',
  );

  const adjacentOrder = getAdjacentZones(unit.zone);
  const otherUncontrolled = adjacentOrder.flatMap((z) =>
    objectives.filter((o) => o.zone === z && o.owner !== 'ai'),
  );

  const allControlledByAi = objectives.length > 0 && objectives.every((o) => o.owner === 'ai');

  const fmtList = (list: typeof objectives) => list.map((o) => `#${o.number}`).join(', ');

  // 1. Build objectiveHint for movement steps
  let objectiveHint = '';
  if (allControlledByAi) {
    objectiveHint =
      lang === 'en'
        ? ' (AI controls all 6 objectives — hold Cover & eliminate threats!)'
        : ' (AI kontroluje wszystkie 6 znaczników — broń pozycji w Cover i eliminuj wrogów!)';
  } else if (missionUncontrolled.length > 0) {
    const inZoneMission = missionUncontrolled.filter((o) => o.zone === unit.zone);
    const targetList = inZoneMission.length > 0 ? inZoneMission : missionUncontrolled;
    objectiveHint =
      lang === 'en'
        ? ` (Mission priority — uncontrolled: ${fmtList(targetList)}!)`
        : ` (Priorytet z kart — niekontrolowane: ${fmtList(targetList)}!)`;
  } else if (inZoneUncontrolled.length > 0) {
    objectiveHint =
      lang === 'en'
        ? ` (Uncontrolled in your zone: ${fmtList(inZoneUncontrolled)})`
        : ` (Wolne/wrogie w Twojej strefie: ${fmtList(inZoneUncontrolled)})`;
  } else if (otherUncontrolled.length > 0) {
    const nextZone = otherUncontrolled[0].zone;
    const nextZoneObjs = otherUncontrolled.filter((o) => o.zone === nextZone);
    objectiveHint =
      lang === 'en'
        ? ` (Your zone is secured — support ${getZoneLabel(nextZone, lang)}: ${fmtList(nextZoneObjs)}!)`
        : ` (Twoja strefa opanowana — wesprzyj ${getZoneLabel(nextZone, lang)}: ${fmtList(nextZoneObjs)}!)`;
  }

  // 2. Build smart corridorRule reflecting live control
  let corridorRule: string;
  if (allControlledByAi) {
    corridorRule =
      lang === 'en'
        ? `Lane Discipline (${zoneLabel}): All 6 objectives belong to AI! Stay in Cover, defend held markers (${fmtList(inZoneAll)}), and deny player advances.`
        : `Korytarz (${zoneLabel}): Wszystkie 6 znaczników należy do AI! Trzymaj osłony, broń swoich znaczników (${fmtList(inZoneAll)}) i blokuj natarcie graczy.`;
  } else if (inZoneUncontrolled.length === 0 && inZoneAll.length > 0) {
    const nextZone = otherUncontrolled[0]?.zone;
    const nextZoneLabel = nextZone ? getZoneLabel(nextZone, lang) : '';
    const nextList = nextZone
      ? fmtList(otherUncontrolled.filter((o) => o.zone === nextZone))
      : '';
    const holdNote =
      holdOwnedInZone.length > 0
        ? lang === 'en'
          ? ` (Note: keep guarding HOLD ${fmtList(holdOwnedInZone)}!)`
          : ` (Uwaga: nadal pilnuj karty HOLD ${fmtList(holdOwnedInZone)}!)`
        : '';
    corridorRule =
      lang === 'en'
        ? `Lane Discipline (${zoneLabel}): Your zone (${fmtList(inZoneAll)}) is ALREADY controlled by AI! Support ${nextZoneLabel} (${nextList})${holdNote}.`
        : `Korytarz (${zoneLabel}): Twoja strefa (${fmtList(inZoneAll)}) jest JUŻ opanowana przez AI! Wesprzyj ${nextZoneLabel} (${nextList})${holdNote}.`;
  } else {
    const holdNote =
      holdOwnedInZone.length > 0
        ? lang === 'en'
          ? ` Also defend HOLD ${fmtList(holdOwnedInZone)}.`
          : ` Dodatkowo broń HOLD ${fmtList(holdOwnedInZone)}.`
        : '';
    corridorRule =
      lang === 'en'
        ? `Lane Discipline (${zoneLabel}): Focus on uncontrolled objective(s) ${fmtList(inZoneUncontrolled)} in your zone first.${holdNote}`
        : `Korytarz (${zoneLabel}): Najpierw zajmij niekontrolowane znaczniki ${fmtList(inZoneUncontrolled)} w swojej strefie.${holdNote}`;
  }

  return { objectiveHint, corridorRule };
}

function getMissionMovementModifiers(
  unit: Unit,
  state: GameState,
  lang: Language,
): string[] {
  if (!state.missions.enabled || state.missions.active.length === 0) {
    return [];
  }

  const codes = new Set(state.missions.active.map((item) => item.card.code));
  const combinedRules = unit.profiles.map((p) => p.rules).join(', ');
  const isMobile =
    unit.role === 'flanker' || /\b(Fast|Flying|Scout|Teleport)\b/i.test(combinedRules);
  const isCaster = /\bCaster\(/i.test(combinedRules);
  const modifiers: string[] = [];

  if (codes.has('41')) {
    modifiers.push(
      lang === 'en'
        ? '[MOVE OUT] If this unit is still inside the AI deployment zone, prioritize moving out of it.'
        : '[MOVE OUT] Jeśli unit nadal stoi w strefie rozstawienia AI — priorytetowo z niej wyjdź (Advance/Rush do przodu).',
    );
  }

  if (codes.has('42') && isMobile) {
    modifiers.push(
      lang === 'en'
        ? '[INFILTRATE] Movement priority: push along the flank directly into the players’ deployment zone (1–2 VP).'
        : '[INFILTRATE] Priorytet ruchu: przejdź flanką prosto w stronę strefy rozstawienia graczy (1–2 VP).',
    );
  }

  if (codes.has('43') && state.round >= 2 && (unit.role === 'fire_support' || unit.role === 'objective')) {
    modifiers.push(
      lang === 'en'
        ? '[KEEP AT BAY] If players are approaching the AI deployment zone, prioritize pushing them back/destroying them.'
        : '[KEEP AT BAY] Jeśli gracze zbliżają się do strefy rozstawienia AI, priorytetowo ich wypchnij/zniszcz.',
    );
  }

  if (codes.has('51') && (unit.role === 'fire_support' || unit.role === 'objective' || unit.role === 'heavy')) {
    modifiers.push(
      lang === 'en'
        ? '[FIRE AT WILL] Prefer shooting actions (Advance/Hold + Shoot) and focus on finishing off weakened units.'
        : '[FIRE AT WILL] Preferuj akcję ze strzelaniem (Advance/Hold + Shoot) i dobijaj osłabione oddziały.',
    );
  }

  if ((codes.has('52') || codes.has('66')) && (unit.role === 'assault' || unit.role === 'heavy' || unit.role === 'flanker')) {
    modifiers.push(
      lang === 'en'
        ? '[MELEE MISSION] When a Charge is within reach, prioritize Charge over shooting.'
        : '[MISJA MELEE] Jeśli szarża jest w zasięgu — priorytetowo wykonaj Charge zamiast strzelania.',
    );
  }

  if (codes.has('56') && isCaster) {
    modifiers.push(
      lang === 'en'
        ? '[ATTUNEMENT] Priority: end movement within spell range (18"/24") to cast a valid spell.'
        : '[ATTUNEMENT] Priorytet: zakończ ruch w zasięgu zaklęcia (18"/24"), aby rzucić czar.',
    );
  }

  return modifiers;
}

function getVpPostureModifier(state: GameState, lang: Language): string | null {
  if (!state.missions.enabled || state.round < 2) {
    return null;
  }
  const { aiVp, playerVp } = state.missions;
  if (aiVp < playerVp) {
    return lang === 'en'
      ? `VP CHASE (AI trailing ${aiVp}:${playerVp}): Play aggressively! Prefer pushing onto objectives or scoring cards over playing safe in Cover.`
      : `POGOŃ ZA VP (AI przegrywa ${aiVp}:${playerVp}): Graj agresywnie! Zamiast pasywnego Hold w osłonie wybieraj ruch po znaczniki i aktywne karty misji.`;
  }
  if (aiVp > playerVp) {
    return lang === 'en'
      ? `PROTECT VP LEAD (AI leading ${aiVp}:${playerVp}): Play cautiously — do not abandon held objectives unnecessarily, prioritize Cover and deny player missions.`
      : `OBRONA PRZEWAGI VP (AI prowadzi ${aiVp}:${playerVp}): Graj ostrożnie — nie schodź bez potrzeby z zajętych znaczników, kończ w osłonie (Cover) i blokuj cele graczy.`;
  }
  return null;
}

function getTransportActionSteps(
  passengers: Unit[],
  isEndgame: boolean,
  objectiveHint: string,
  lang: Language,
): string[] {
  if (passengers.length > 0) {
    const names = passengers.map((p) => p.name).join(', ');
    const hasAssaultPassenger = passengers.some((p) => p.role === 'assault');
    if (hasAssaultPassenger) {
      return lang === 'en'
        ? [
            `LOADED TRANSPORT (${names}): Top priority is delivering assault passengers — do NOT stop in the back for weak shooting!`,
            `Rush (or Advance + opportunistic shot if you still reach) as close as possible to enemies or a contested objective in your lane${objectiveHint}, ideally ending in Cover.`,
            'Position so passengers can Disembark (within 6") and immediately Charge on their activation.',
          ]
        : [
            `TRANSPORT ZAŁADOWANY (${names}): Priorytet absolutny to dowóz szturmowców — NIE zatrzymuj się z tyłu dla słabego strzału!`,
            `Wykonaj Rush (lub Advance + okazjonalny strzał, jeśli i tak dojedziesz) jak najbliżej wroga / kontestowanego znacznika w swojej strefie${objectiveHint}, najlepiej za osłoną.`,
            'Ustaw pojazd tak, aby pasażerowie mogli w swojej aktywacji wysiąść (do 6") i natychmiast zaszarżować.',
          ];
    }
    return lang === 'en'
      ? [
          `LOADED TRANSPORT (${names}): Priority is fast passenger delivery to an objective!`,
          `Rush (or Advance + Shoot if close) directly toward the nearest uncrowded objective in your lane${objectiveHint}.`,
          'End in Cover if possible so passengers can safely Disembark (within 6") on their activation.',
        ]
      : [
          `TRANSPORT ZAŁADOWANY (${names}): Priorytet to szybki dowóz pasażerów na cel!`,
          `Wykonaj Rush (lub Advance + strzał, jeśli cel jest blisko) prosto pod najbliższy niezatłoczony znacznik w swojej strefie${objectiveHint}.`,
          'Zakończ ruch w osłonie (Cover), aby pasażerowie mogli bezpiecznie wysiąść (do 6") w swojej aktywacji.',
        ];
  }

  if (isEndgame) {
    return lang === 'en'
      ? [
          `EMPTY TRANSPORT — ENDGAME (Round 4+): Use Fast mobility to Rush onto the nearest uncontrolled or undefended objective${objectiveHint}.`,
          'If already within 3" of an objective — defend it (Advance + Shoot or Overrun/Charge enemies on the objective).',
        ]
      : [
          `PUSTY TRANSPORT — FINAŁ (Runda 4+): Wykorzystaj mobilność (Fast) i zrób Rush na najbliższy niekontrolowany lub niebroniony znacznik${objectiveHint}.`,
          'Jeśli jesteś już w 3" od znacznika — broń go (Advance + Shoot lub Overrun/Charge w wroga na znaczniku).',
        ];
  }

  return lang === 'en'
    ? [
        'EMPTY TRANSPORT (after disembark): Switch to fire support and screening mode.',
        'Advance to a flank or firing lane to shoot soft targets or screen friendly infantry with the hull.',
        `If no good targets are in range — use Fast to grab an undefended side objective${objectiveHint} or block an enemy corridor.`,
      ]
    : [
        'PUSTY TRANSPORT (po wyładunku): Przejdź na tryb wsparcia ogniowego i blokowania.',
        'Advance na flankę lub linię strzału i prowadź ogień w miękkie cele / zasłaniaj kadłubem własną piechotę.',
        `Jeśli w zasięgu brak dobrych celów — wykorzystaj Fast na rajd po niebroniony boczny znacznik${objectiveHint} lub blokuj przejście wrogowi.`,
      ];
}

function getEmbarkedPassengerSteps(
  unit: Unit,
  transport: Unit | undefined,
  isEndgame: boolean,
  lang: Language,
): string[] {
  const transportName = transport ? transport.name : 'Transport';
  const transportAlreadyMoved = transport?.activity === 'activated';
  const roleLabel = getRoleLabel(unit.role, lang);

  if (isEndgame || transportAlreadyMoved) {
    return lang === 'en'
      ? [
          `EMBARKED PASSENGER (${transportName}): Transport has moved (or Endgame) — DISEMBARK within 6" of the vehicle! (Click "Disembark" on the card.)`,
          `After disembarking, perform a full activation as ${roleLabel} (Advance + Shoot or Charge into the nearest priority target / objective).`,
        ]
      : [
          `PASAŻER W TRANSPORCIE (${transportName}): Transport już podjechał (lub trwa finał) — WYŁADUJ (Disembark) w promieniu 6" od pojazdu! (Kliknij „Wyładuj” na karcie.)`,
          `Po wyładunku wykonaj pełną aktywację zgodnie z rolą ${roleLabel} (Advance + Shoot lub Charge w najbliższy priorytetowy cel / znacznik).`,
        ];
  }

  return lang === 'en'
    ? [
        `EMBARKED PASSENGER (${transportName}): If disembarking (6") puts you in range of an objective, charge, or good shot — DISEMBARK and act! (Click "Disembark" on the card.)`,
        `If ${transportName} has not moved yet and is far from the action — STAY INSIDE (skip movement this activation and wait for the transport to advance).`,
      ]
    : [
        `PASAŻER W TRANSPORCIE (${transportName}): Jeśli po wyładunku (6") sięgasz znacznika, szarży lub dobrego strzału — WYŁADUJ (Disembark) i działaj! (Kliknij „Wyładuj” na karcie.)`,
        `Jeśli ${transportName} jeszcze się nie ruszył i jest daleko od akcji — ZOSTAŃ W ŚRODKU (pomiń ruch w tej aktywacji i poczekaj na podjazd transportu).`,
      ];
}

function getRoleActionSteps(
  role: TacticalRole,
  isEndgame: boolean,
  isShaken: boolean,
  objectiveHint: string,
  lang: Language,
): string[] {
  if (isShaken) {
    return lang === 'en'
      ? [
          'Unit is SHAKEN — spends this activation rallying (no movement or attacks).',
          'After the activation finishes, manually toggle morale back to Normal (per OPR rules).',
        ]
      : [
          'Unit jest SHAKEN — poświęca tę aktywację na dojście do siebie (Rally, nie wykonuje ruchu ani ataku).',
          'Po zakończeniu aktywacji przełącz ręcznie morale na Normal (zgodnie z OPR).',
        ];
  }

  if (isEndgame && role !== 'fire_support') {
    return lang === 'en'
      ? [
          `ENDGAME (Round 4+): Victory points are top priority! Push onto the nearest uncontrolled objective${objectiveHint}.`,
          'If already within 3" of a contested/uncontrolled objective — fight for it (Hold/Advance + Shoot or Charge enemies on the objective).',
          'If you cannot reach an objective with Advance, Rush straight onto it.',
        ]
      : [
          `FINAŁ (Runda 4+): Priorytet absolutny to punkty! Rzuć unit na najbliższy niekontrolowany znacznik${objectiveHint}.`,
          'Jeśli jesteś już w 3" od kontestowanego/niezajętego znacznika — broń go (Hold/Advance + Shoot lub Charge w wroga na znaczniku).',
          'Jeśli nie sięgasz znacznika w Advance, wykonaj Rush prosto na cel.',
        ];
  }

  switch (role) {
    case 'fire_support':
      return lang === 'en'
        ? [
            'Stay in Cover with a clean firing lane in your zone — do NOT Rush onto objectives in Rounds 1–3 if you have targets in range.',
            'If an enemy is in range: Hold (for Relentless/Indirect) or short Advance to better Cover/angle and shoot.',
            'Only if no valid targets are in range, reposition to a better firing lane (avoiding the central traffic jam).',
          ]
        : [
            'Pozostań w osłonie (Cover) z czystą linią strzału w swojej strefie — NIE rób Rush na znacznik w rundach 1–3, jeśli masz cel w zasięgu.',
            'Jeśli wróg jest w zasięgu: Hold (dla Relentless/Indirect) lub krótki Advance do lepszego kąta/osłony i strzelaj.',
            'Dopiero gdy brak jakichkolwiek celów w zasięgu, przesuń się na lepszą pozycję ogniową (z pominięciem korka na środku).',
          ];
    case 'assault':
      return lang === 'en'
        ? [
            `Instead of running to an empty objective, hunt player units (or clear a player-held objective${objectiveHint}) in your zone.`,
            'If an enemy is in charge range (12") — Charge (avoiding Difficult/Dangerous unless Strider/Flying or target is inside).',
            'If farther away — Rush from Cover to Cover along the shortest open path without getting stuck behind friendly infantry.',
          ]
        : [
            `Zamiast biec do pustego znacznika, poluj na oddziały gracza (lub czyść znacznik zajęty przez gracza${objectiveHint}) w swojej strefie.`,
            'Jeśli wróg jest w zasięgu szarży (12") — wykonaj Charge (omijając Difficult/Dangerous, chyba że masz Strider/Flying lub cel jest w środku).',
            'Jeśli wróg jest dalej — Rush od osłony do osłony najkrótszą wolną drogą, nie blokując się za własną piechotą.',
          ];
    case 'flanker':
      return lang === 'en'
        ? [
            'Deliberately avoid the central bottleneck — advance along the table edge / wide flank.',
            `Target the least-defended objective${objectiveHint}, isolated player support units, or the players’ deployment zone.`,
            'Leverage mobility: Advance + Shoot from the flank or Charge exposed rear lines.',
          ]
        : [
            'Celowo omijaj główny korek na środku — poruszaj się krawędzią stołu / szeroką flanką.',
            `Wybierz najsłabiej broniony znacznik${objectiveHint}, izolowany oddział wsparcia graczy albo kierunek na strefę rozstawienia graczy.`,
            'Wykorzystaj mobilność: Advance + Shoot z flanki lub Charge w odsłonięty tył linii graczy.',
          ];
    case 'heavy':
      return lang === 'en'
        ? [
            'Act as a spearhead — take a wide, open corridor (do not hide behind infantry; draw enemy fire).',
            `Advance toward the center or priority objective${objectiveHint} and fire at the toughest player target (or Charge if melee deals more damage).`,
            'If no enemies are in range, Rush toward the main objective to open a path for other AI units.',
          ]
        : [
            'Działaj jako „taran” — idź szerokim, otwartym korytarzem (nie chowaj się za piechotą, ściągaj ogień na siebie).',
            `Advance w stronę środka lub priorytetowego znacznika${objectiveHint} i prowadź ogień w najtwardszy cel gracza (albo Charge, jeśli zadasz więcej obrażeń wręcz).`,
            'Jeśli w zasięgu brak wrogów, Rush w stronę głównego celu tak, by otworzyć drogę innym jednostkom AI.',
          ];
    case 'transport':
      return getTransportActionSteps([], isEndgame, objectiveHint, lang);
    case 'objective':
    default:
      return lang === 'en'
        ? [
            'If within 3" of an objective not controlled by AI: Advance (staying within 3") + Shoot or Charge; if no enemies in range — Hold in Cover.',
            `Otherwise: pick the nearest uncontrolled, uncrowded objective in your zone${objectiveHint}.`,
            'Moving toward the objective: if an enemy comes into range — Advance + Shoot (or Charge if melee deals more damage); otherwise Rush.',
          ]
        : [
            'Jeśli stoisz w 3" od znacznika niekontrolowanego przez AI: Advance (zostając w 3") + Shoot lub Charge; jeśli brak wrogów w zasięgu — Hold w osłonie.',
            `W przeciwnym razie: wybierz najbliższy niekontrolowany i niezatłoczony znacznik w swojej strefie${objectiveHint}.`,
            'Idąc w stronę znacznika: jeśli wejdziesz w zasięg wroga — Advance + Shoot (lub Charge, jeśli zadasz więcej obrażeń); w przeciwnym razie Rush.',
          ];
  }
}

export function buildTacticalGuidance(unit: Unit, state: GameState): TacticalGuidance {
  const lang: Language = state.lang ?? 'pl';
  const isEndgame = state.round >= 4;
  const isShaken = unit.morale === 'shaken';

  const { objectiveHint, corridorRule } = analyzeObjectivesForUnit(unit, state, lang);

  const antiBottleneckRule =
    lang === 'en'
      ? 'Anti-Bottleneck: if ≥2 other non-Shaken AI units are already within 6" of the chosen objective (or the path is jammed), pick another objective or flank wider.'
      : 'Anty-Korek: jeśli w 6" od wybranego znacznika stoją już ≥2 inne nie-Shaken unity AI (albo przejście jest zablokowane), wybierz inny znacznik lub obejdź przeszkodę szerszą flanką.';

  const { targetPriorities, specialReminders } = buildWeaponAndRuleInsights(unit, lang);

  const embarkedPassengers = state.units.filter(
    (other) => other.embarkedInId === unit.id && other.activity !== 'destroyed',
  );

  let actionSteps: string[];
  if (isShaken) {
    actionSteps = getRoleActionSteps(unit.role, isEndgame, true, objectiveHint, lang);
  } else if (unit.embarkedInId) {
    const carrier = state.units.find((other) => other.id === unit.embarkedInId);
    actionSteps = getEmbarkedPassengerSteps(unit, carrier, isEndgame, lang);
  } else if (unit.role === 'transport' || embarkedPassengers.length > 0) {
    actionSteps = getTransportActionSteps(embarkedPassengers, isEndgame, objectiveHint, lang);
  } else {
    actionSteps = getRoleActionSteps(unit.role, isEndgame, false, objectiveHint, lang);
  }

  if (!isShaken && !unit.embarkedInId) {
    const dynamicModifiers: string[] = [];
    const vpPosture = getVpPostureModifier(state, lang);
    if (vpPosture) {
      dynamicModifiers.push(vpPosture);
    }
    dynamicModifiers.push(...getMissionMovementModifiers(unit, state, lang));
    if (dynamicModifiers.length > 0) {
      actionSteps = [...dynamicModifiers, ...actionSteps];
    }
  }

  if (unit.transportCapacity !== null) {
    const insideText =
      embarkedPassengers.length > 0
        ? lang === 'en'
          ? `Carrying: ${embarkedPassengers.map((p) => p.name).join(', ')} (capacity: ${unit.transportCapacity}).`
          : `W środku: ${embarkedPassengers.map((p) => p.name).join(', ')} (limit: ${unit.transportCapacity}).`
        : lang === 'en'
          ? `Transport(${unit.transportCapacity}) is currently empty.`
          : `Transport(${unit.transportCapacity}) jest obecnie pusty.`;
    specialReminders.unshift(insideText);
  }

  const missionDirectives: string[] = [];
  if (state.missions.enabled && state.missions.active.length > 0) {
    for (const activeCard of state.missions.active) {
      missionDirectives.push(formatMissionDirective(activeCard, lang));
      if (activeCard.card.aiTargetOverride) {
        const prefix = lang === 'en' ? 'MISSION TARGET' : 'CEL MISJI';
        targetPriorities.unshift(
          `${prefix} (${activeCard.card.title}): ${activeCard.card.aiTargetOverride[lang]}`,
        );
      }
    }
  }

  let challengeBonus: string | null = null;
  if (state.missions.challengeBonusesEnabled) {
    if (state.missions.aiVp < state.missions.playerVp) {
      challengeBonus =
        lang === 'en'
          ? 'Challenge Bonus (AI is losing on VP): +1 to Hit rolls AND +1 to Defense rolls!'
          : 'Challenge Bonus (AI przegrywa na VP): +1 do rzutów na trafienie (Hit) ORAZ +1 do obrony (Defense)!';
    } else if (state.missions.aiVp === state.missions.playerVp && state.round > 1) {
      challengeBonus =
        lang === 'en'
          ? 'Challenge Bonus (tied on VP): +1 to Hit rolls!'
          : 'Challenge Bonus (remis VP): +1 do rzutów na trafienie (Hit)!';
    }
  }

  const doctrineNote =
    state.doctrinesEnabled && state.currentDoctrine
      ? `[${state.currentDoctrine.title[lang]}] ${state.currentDoctrine.effect[lang]}`
      : null;

  if (doctrineNote && !isShaken && !unit.embarkedInId) {
    actionSteps = [doctrineNote, ...actionSteps];
  }

  return {
    role: unit.role,
    roleLabel: getRoleLabel(unit.role, lang),
    isEndgame,
    corridorRule,
    antiBottleneckRule,
    actionSteps,
    targetPriorities,
    specialReminders,
    missionDirectives,
    challengeBonus,
    doctrineNote,
    casterLevel: extractCasterLevel(unit.profiles),
  };
}
