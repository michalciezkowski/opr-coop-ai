import {
  ZONES,
  canEndRound,
  countLivingUnits,
  countRemainingReadyUnits,
} from './engine.ts';
import {
  UI_TEXT,
  getActivityLabel,
  getMoraleLabel,
  getRoleLabel,
  getZoneLabel,
} from './i18n.ts';
import { buildTacticalGuidance } from './tactics.ts';
import type { ActivityState, GameState, Unit, ZoneId } from './types.ts';
import {
  escapeHtml,
  formatProfileSummary,
  renderKeyTags,
  renderProfileBlocks,
  renderRulesListWithTips,
  renderTransportStatusBar,
  renderWeaponsWithTips,
} from './ui-helpers.ts';

function renderDoctrineBanner(state: GameState): string {
  if (!state.doctrinesEnabled || !state.currentDoctrine) {
    return '';
  }
  const text = UI_TEXT[state.lang];
  const doc = state.currentDoctrine;
  return `
    <div class="doctrine-banner">
      <div>
        <span class="doctrine-label">${escapeHtml(text.doctrineBannerLabel)}:</span>
        <strong>${escapeHtml(doc.title[state.lang])}</strong> —
        <span>${escapeHtml(doc.effect[state.lang])}</span>
      </div>
      <button type="button" class="btn btn-sm" data-action="reroll-doctrine">
        ${escapeHtml(text.rerollDoctrineBtn)}
      </button>
    </div>
  `;
}

function renderMissionsPanel(state: GameState): string {
  if (!state.missions.enabled) {
    return '';
  }

  const text = UI_TEXT[state.lang];
  const lang = state.lang;
  const { active, deck, playerVp, aiVp } = state.missions;
  const canRefill = active.length < 3;

  const cardsHtml =
    active.length === 0
      ? `<div class="zone-empty">${escapeHtml(text.noActiveMissions)}</div>`
      : active
          .map(({ card, rolledObjective }) => {
            const rolledLine =
              rolledObjective !== undefined
                ? `<div class="mission-rolled">${escapeHtml(text.rolledObjectiveLabel(rolledObjective))}</div>`
                : '';

            const scoreButtons = card.options
              .map(
                (opt) => `
                  <button
                    type="button"
                    class="btn btn-sm"
                    data-action="score-mission"
                    data-card-code="${card.code}"
                    data-winner="player"
                    data-vp="${opt.vp}"
                  >
                    ${escapeHtml(text.playerScoreBtn(opt.vp))}
                  </button>
                  <button
                    type="button"
                    class="btn btn-sm"
                    data-action="score-mission"
                    data-card-code="${card.code}"
                    data-winner="ai"
                    data-vp="${opt.vp}"
                  >
                    ${escapeHtml(text.aiScoreBtn(opt.vp))}
                  </button>
                `,
              )
              .join('');

            const mulliganBtn =
              state.round === 1
                ? `<button type="button" class="btn btn-sm" data-action="mulligan-mission" data-card-code="${card.code}">${escapeHtml(text.mulliganBtn)}</button>`
                : '';

            return `
              <article class="mission-card">
                <div>
                  <div class="mission-card-top">
                    <span class="mission-name">${escapeHtml(card.title)}</span>
                    <span class="mission-code">#${escapeHtml(card.code)}</span>
                  </div>
                  ${rolledLine}
                  <div class="mission-condition">${escapeHtml(card.condition[lang])}</div>
                </div>
                <div class="mission-actions">
                  ${scoreButtons}
                  ${mulliganBtn}
                  <button
                    type="button"
                    class="btn btn-danger btn-sm"
                    data-action="discard-mission"
                    data-card-code="${card.code}"
                  >
                    ${escapeHtml(text.discardBtn)}
                  </button>
                </div>
              </article>
            `;
          })
          .join('');

  return `
    <section class="missions-panel">
      <div class="missions-header">
        <div class="missions-title">
          <span>${escapeHtml(text.missionsPanelTitle)}</span>
          <span class="zone-count">${escapeHtml(text.deckCount(deck.length))}</span>
        </div>
        <div class="vp-tracker">
          <div class="vp-pill vp-player">
            <span>${escapeHtml(text.playersLabel)} <strong>${playerVp} VP</strong></span>
            <button type="button" class="vp-btn" data-action="vp-delta" data-side="player" data-delta="-1">-</button>
            <button type="button" class="vp-btn" data-action="vp-delta" data-side="player" data-delta="1">+</button>
          </div>
          <div class="vp-pill vp-ai">
            <span>${escapeHtml(text.aiLabel)} <strong>${aiVp} VP</strong></span>
            <button type="button" class="vp-btn" data-action="vp-delta" data-side="ai" data-delta="-1">-</button>
            <button type="button" class="vp-btn" data-action="vp-delta" data-side="ai" data-delta="1">+</button>
          </div>
          <button
            type="button"
            class="btn btn-sm"
            data-action="refill-missions"
            ${canRefill ? '' : 'disabled'}
          >
            ${escapeHtml(text.refillMissionsBtn)}
          </button>
        </div>
      </div>
      <div class="missions-grid">${cardsHtml}</div>
    </section>
  `;
}

function renderObjectivesControlPanel(state: GameState): string {
  const text = UI_TEXT[state.lang];
  const missionObjNums = new Set<number>();
  if (state.missions.enabled) {
    for (const item of state.missions.active) {
      if (item.card.objectiveNumber !== undefined) {
        missionObjNums.add(item.card.objectiveNumber);
      }
      if (item.card.code === '44' && item.rolledObjective !== undefined) {
        missionObjNums.add(item.rolledObjective);
      }
    }
  }

  const aiCount = state.objectives.filter((o) => o.owner === 'ai').length;
  const playerCount = state.objectives.filter((o) => o.owner === 'player').length;

  const buttonsHtml = state.objectives
    .map((obj) => {
      const isMission = missionObjNums.has(obj.number);
      const star = isMission ? '<span class="obj-star" title="Mission Card">★</span>' : '';
      return `
        <button
          type="button"
          class="obj-btn owner-${obj.owner} ${isMission ? 'is-mission-obj' : ''}"
          data-action="cycle-objective"
          data-obj-number="${obj.number}"
        >
          <span class="obj-btn-left">
            <span class="obj-marker">#${obj.number}</span>
            ${star}
            <span class="obj-zone-mini">${escapeHtml(getZoneLabel(obj.zone, state.lang))}</span>
          </span>
          <span class="obj-owner-pill">${escapeHtml(text.objectiveOwners[obj.owner])}</span>
        </button>
      `;
    })
    .join('');

  return `
    <section class="objectives-panel">
      <div class="missions-header">
        <div class="missions-title">
          <span>${escapeHtml(text.objectivesPlayTitle)}</span>
          <span class="zone-count">AI: ${aiCount} · ${escapeHtml(text.playersLabel)} ${playerCount}</span>
        </div>
        <span class="verify-meta">${escapeHtml(text.objectivesPlayHint)}</span>
      </div>
      <div class="objectives-grid">${buttonsHtml}</div>
    </section>
  `;
}

function renderAmbushReserveBar(state: GameState): string {
  const reserveUnits = state.units.filter(
    (u) => u.inAmbushReserve && u.activity !== 'destroyed',
  );
  if (reserveUnits.length === 0) {
    return '';
  }
  const text = UI_TEXT[state.lang];
  const chips = reserveUnits
    .map(
      (u) => `
        <div class="ambush-chip">
          <span><strong>${escapeHtml(u.name)}</strong> ${escapeHtml(formatProfileSummary(u))}</span>
          <button type="button" class="btn btn-sm" data-action="deploy-ambush-now" data-unit-id="${u.id}">
            ${escapeHtml(text.deployAmbushBtn)}
          </button>
        </div>
      `,
    )
    .join('');

  return `
    <section class="ambush-panel">
      <div class="missions-header">
        <span class="missions-title">🪂 ${escapeHtml(text.ambushReserveTitle)} (${reserveUnits.length})</span>
      </div>
      <div class="ambush-list">${chips}</div>
    </section>
  `;
}

function renderPlayBanner(state: GameState): string {
  const text = UI_TEXT[state.lang];
  const living = countLivingUnits(state.units);
  const ready = countRemainingReadyUnits(state.units);

  if (living === 0) {
    return `<div class="alert alert-danger">${text.allAiDestroyed}</div>`;
  }

  const activeUnit = state.units.find((u) => u.activity === 'active');
  if (activeUnit) {
    const zoneLabel = getZoneLabel(activeUnit.zone, state.lang);
    const guidance = buildTacticalGuidance(activeUnit, state);
    const poolInfo =
      state.lastDraw && state.lastDraw.unitId === activeUnit.id && state.lastDraw.pool === 'shaken'
        ? `<span class="badge badge-shaken">${escapeHtml(text.poolShaken)}</span>`
        : '';
    const endgameBadge = guidance.isEndgame
      ? `<span class="badge badge-destroyed">${escapeHtml(text.endgameBadge)}</span>`
      : '';
    const usedKeys = activeUnit.usedLimitedWeapons ?? [];
    const weaponsHtml = activeUnit.profiles
      .map((p, profileIndex) =>
        p.weapons
          ? renderWeaponsWithTips(p.weapons, state.lang, {
              unitId: activeUnit.id,
              profileIndex,
              usedKeys,
            })
          : '',
      )
      .filter(Boolean)
      .join(' | ');
    const rulesHtml = activeUnit.profiles
      .filter((p) => p.rules.trim().length > 0)
      .map((p) => renderRulesListWithTips(p.rules, state.lang))
      .join(' | ');

    const challengeHtml = guidance.challengeBonus
      ? `<div class="challenge-callout">⚡ ${escapeHtml(guidance.challengeBonus)}</div>`
      : '';

    let casterHtml = '';
    if (guidance.casterLevel !== null) {
      const roll =
        state.lastCasterRoll && state.lastCasterRoll.unitId === activeUnit.id
          ? `<span class="caster-roll-result">${escapeHtml(text.casterRollResultText(state.lastCasterRoll.d3, state.lastCasterRoll.casterLevel, state.lastCasterRoll.total))}</span>`
          : '';
      casterHtml = `
        <div class="caster-roll-box">
          <button
            type="button"
            class="btn btn-sm"
            data-action="roll-caster-spell"
            data-unit-id="${activeUnit.id}"
            data-caster-level="${guidance.casterLevel}"
          >
            ${escapeHtml(text.rollCasterSpellBtn(guidance.casterLevel))}
          </button>
          ${roll}
        </div>
      `;
    }

    const stepsHtml = guidance.actionSteps
      .map((step) => `<li>${escapeHtml(step)}</li>`)
      .join('');
    const targetsHtml = guidance.targetPriorities
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');
    const remindersHtml =
      guidance.specialReminders.length > 0
        ? `<div class="tactical-note"><strong>${escapeHtml(text.unitRulesPrefix)}</strong> ${guidance.specialReminders.map((r) => escapeHtml(r)).join(' • ')}</div>`
        : '';
    const missionsHtml =
      guidance.missionDirectives.length > 0
        ? `<div class="tactical-note"><strong>${escapeHtml(text.activeMissionsPrefix)}</strong><ul class="tactical-list">${guidance.missionDirectives.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}</ul></div>`
        : '';

    return `
      <div class="active-banner">
        <div class="active-banner-header">
          <div class="active-banner-main">
            <span class="active-banner-label">${escapeHtml(text.activeAiUnitHeader(zoneLabel))}</span>
            <div class="active-banner-inline">
              <span class="active-banner-title">${escapeHtml(activeUnit.name)} ${escapeHtml(formatProfileSummary(activeUnit))}</span>
              ${weaponsHtml ? `<span class="active-banner-sep">•</span><span class="active-banner-weapons">${weaponsHtml}</span>` : ''}
              ${rulesHtml ? `<span class="active-banner-sep">•</span><span class="active-banner-rules">${rulesHtml}</span>` : ''}
            </div>
          </div>
          <div class="actions-group">
            <span class="badge badge-role">${escapeHtml(text.roleBadgePrefix)} ${escapeHtml(guidance.roleLabel)}</span>
            ${poolInfo}
            ${endgameBadge}
            ${ready === 0 ? `<span class="badge badge-activated">${escapeHtml(text.lastUnitInRound)}</span>` : ''}
          </div>
        </div>

        ${challengeHtml}
        ${casterHtml}

        <div class="tactical-grid">
          <div class="tactical-box">
            <h4>${escapeHtml(text.moveAndActionTitle(guidance.roleLabel))}</h4>
            <ol class="tactical-list">${stepsHtml}</ol>
            <div class="tactical-note">
              <div>${escapeHtml(guidance.corridorRule)}</div>
              <div style="margin-top:4px">${escapeHtml(guidance.antiBottleneckRule)}</div>
            </div>
          </div>

          <div class="tactical-box">
            <h4>${escapeHtml(text.targetAndMissionsTitle)}</h4>
            <ul class="tactical-list">${targetsHtml}</ul>
            ${remindersHtml}
            ${missionsHtml}
          </div>
        </div>
      </div>
    `;
  }

  if (ready === 0) {
    return `<div class="alert alert-success">${text.roundDoneBanner(state.round)}</div>`;
  }

  return `<div class="alert alert-info">${text.roundReadyBanner(state.round)}</div>`;
}

function renderPlayUnitCard(unit: Unit, state: GameState): string {
  const text = UI_TEXT[state.lang];
  const activityBadgeClass = `badge-${unit.activity}`;
  const shakenBadge =
    unit.morale === 'shaken' ? '<span class="badge badge-shaken">⚠ Shaken</span>' : '';
  const isEmbarked = unit.embarkedInId !== null;
  const canLeft = !isEmbarked && unit.zone !== 'left';
  const canRight = !isEmbarked && unit.zone !== 'right';
  const isDestroyed = unit.activity === 'destroyed';

  const activityOptions: ActivityState[] = ['ready', 'active', 'activated', 'destroyed'];
  const optionsHtml = activityOptions
    .map(
      (opt) =>
        `<option value="${opt}" ${unit.activity === opt ? 'selected' : ''}>${escapeHtml(getActivityLabel(opt, state.lang))}</option>`,
    )
    .join('');

  return `
    <article class="unit-card state-${unit.activity}">
      <div class="unit-card-top">
        <span class="unit-name">${escapeHtml(unit.name)}</span>
        <div class="unit-badges">
          <span class="badge badge-role">${escapeHtml(getRoleLabel(unit.role, state.lang))}</span>
          ${shakenBadge}
          <span class="badge ${activityBadgeClass}">${escapeHtml(getActivityLabel(unit.activity, state.lang))}</span>
        </div>
      </div>

      ${renderKeyTags(unit, state.lang)}
      ${renderTransportStatusBar(unit, state, !isDestroyed)}
      ${renderProfileBlocks(unit, state.lang, true, true)}

      <div class="unit-controls">
        <div class="unit-controls-left">
          <select
            class="activity-select"
            aria-label="${escapeHtml(text.activityAriaLabel)}"
            data-change-activity="${unit.id}"
          >
            ${optionsHtml}
          </select>
          <button
            type="button"
            class="btn btn-sm ${unit.morale === 'shaken' ? 'btn-morale-shaken' : ''}"
            data-action="toggle-morale"
            data-unit-id="${unit.id}"
            title="${escapeHtml(text.moraleToggleTitle)}"
          >
            ${escapeHtml(getMoraleLabel(unit.morale, state.lang))}
          </button>
          <button
            type="button"
            class="btn btn-sm ${isDestroyed ? '' : 'btn-danger'}"
            data-action="toggle-destroyed"
            data-unit-id="${unit.id}"
            title="${escapeHtml(isDestroyed ? text.restoreUnitTitle : text.destroyUnitTitle)}"
          >
            ${escapeHtml(isDestroyed ? text.restoreUnit : text.destroyUnit)}
          </button>
        </div>
        <div class="unit-controls-right">
          <button type="button" class="btn btn-sm" data-action="move-left" data-unit-id="${unit.id}" ${canLeft ? '' : 'disabled'} title="${escapeHtml(text.moveLeftTitle)}">←</button>
          <button type="button" class="btn btn-sm" data-action="move-right" data-unit-id="${unit.id}" ${canRight ? '' : 'disabled'} title="${escapeHtml(text.moveRightTitle)}">→</button>
        </div>
      </div>
    </article>
  `;
}

export function renderPlayPhase(
  state: GameState,
  canUndo: boolean,
  infoAlert: string,
): string {
  const text = UI_TEXT[state.lang];
  const readyCount = countRemainingReadyUnits(state.units);
  const livingCount = countLivingUnits(state.units);
  const endRoundEnabled = canEndRound(state.units);
  const activeUnit = state.units.find((u) => u.activity === 'active');

  const columnsHtml = ZONES.map((zone: ZoneId) => {
    const zoneUnits = state.units.filter((u) => !u.inAmbushReserve && u.zone === zone);
    const zoneReady = zoneUnits.filter((u) => u.activity === 'ready').length;
    const zoneAlive = zoneUnits.filter((u) => u.activity !== 'destroyed').length;
    const isHighlighted = activeUnit?.zone === zone;

    const cardsHtml =
      zoneUnits.length === 0
        ? `<div class="zone-empty">${escapeHtml(text.noUnitsInZone)}</div>`
        : zoneUnits.map((unit) => renderPlayUnitCard(unit, state)).join('');

    return `
      <div class="zone-column ${isHighlighted ? 'is-highlighted-zone' : ''}">
        <div class="zone-header">
          <h3>${escapeHtml(getZoneLabel(zone, state.lang))}</h3>
          <span class="zone-count">${escapeHtml(text.zoneHeaderStats(zoneReady, zoneAlive))}</span>
        </div>
        <div class="unit-list">${cardsHtml}</div>
      </div>
    `;
  }).join('');

  return `
    ${renderMissionsPanel(state)}
    ${renderObjectivesControlPanel(state)}

    <div class="control-bar">
      <div class="actions-group">
        <span class="round-badge">${escapeHtml(text.roundLabel(state.round))}</span>
        <span class="stat-chip">${escapeHtml(text.readyCounter)} <strong>${readyCount}</strong></span>
        <span class="stat-chip">${escapeHtml(text.aliveCounter)} <strong>${livingCount} / ${state.units.length}</strong></span>
      </div>
      <div class="actions-group">
        <button
          type="button"
          class="btn btn-primary btn-lg"
          data-action="draw-ai"
          ${readyCount === 0 ? 'disabled' : ''}
        >
          ${escapeHtml(text.drawAiBtn)}
        </button>
        <button
          type="button"
          class="btn ${endRoundEnabled ? 'btn-success' : ''} btn-lg"
          data-action="end-round"
          ${endRoundEnabled ? '' : 'disabled'}
        >
          ${escapeHtml(text.endRoundBtn)}
        </button>
        <button
          type="button"
          class="btn btn-sm"
          data-action="undo"
          ${canUndo ? '' : 'disabled'}
        >
          ${escapeHtml(text.undoBtn)}
        </button>
        <button type="button" class="btn btn-danger btn-sm" data-action="reset-game">
          ${escapeHtml(text.newGameBtn)}
        </button>
      </div>
    </div>

    ${renderDoctrineBanner(state)}
    ${renderAmbushReserveBar(state)}

    ${
      infoAlert
        ? `<div class="alert alert-warning actions-row"><span>⚠️ ${escapeHtml(infoAlert)}</span><button type="button" class="btn btn-sm" data-action="dismiss-alert">OK</button></div>`
        : ''
    }

    ${renderPlayBanner(state)}

    <div class="zones-grid">${columnsHtml}</div>
  `;
}
