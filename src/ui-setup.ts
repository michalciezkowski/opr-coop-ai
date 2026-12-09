import { ZONES } from './engine.ts';
import { UI_TEXT, getRoleLabel, getZoneLabel } from './i18n.ts';
import { getTotalModelCount } from './tactics.ts';
import type { GameState } from './types.ts';
import {
  escapeHtml,
  formatProfileSummary,
  renderKeyTags,
  renderLangButtons,
  renderProfileBlocks,
  renderRoleOptions,
  renderTransportStatusBar,
} from './ui-helpers.ts';

export function renderImportPhase(
  state: GameState,
  rawRosterDraft: string,
  importError: string,
): string {
  const text = UI_TEXT[state.lang];
  const errorBanner = importError
    ? `<div class="alert alert-danger">${escapeHtml(importError)}</div>`
    : '';

  return `
    <section class="panel">
      <div class="lang-bar">
        <span class="lang-bar-label">${escapeHtml(text.languageLabel)}</span>
        ${renderLangButtons(state.lang, false)}
      </div>

      <h2>${escapeHtml(text.importTitle)}</h2>
      <p class="helper">${escapeHtml(text.importHelper)}</p>
      ${errorBanner}
      <textarea
        id="roster-textarea"
        class="roster-input"
        placeholder="++ Blessed Sisters (v3.6.1) [GF 2000pts] [10 Units] ++&#10;&#10;Celestial High Sister [1] Q3+ D4+ | 65pts | Hero, Tough(3)&#10;Hand Weapon (A3)"
      >${escapeHtml(rawRosterDraft)}</textarea>
      <div class="actions-row">
        <div class="actions-group">
          <button type="button" class="btn" data-action="load-sample">${escapeHtml(text.loadSample)}</button>
          <button type="button" class="btn" data-action="clear-import">${escapeHtml(text.clear)}</button>
        </div>
        <button type="button" class="btn btn-primary btn-lg" data-action="parse-roster">
          ${escapeHtml(text.parseRoster)}
        </button>
      </div>
    </section>
  `;
}

export function renderVerifyPhase(state: GameState): string {
  const text = UI_TEXT[state.lang];
  const expected = state.expectedUnitCount;
  const countMatches = expected === null || expected === state.units.length;
  const summaryClass = countMatches ? 'alert-success' : 'alert-warning';
  const summaryText =
    expected !== null
      ? text.recognizedWithExpected(state.units.length, expected)
      : text.recognizedOnly(state.units.length);

  const warningsHtml = state.parseWarnings
    .map((w) => `<div class="alert alert-warning">${escapeHtml(w)}</div>`)
    .join('');

  const rowsHtml =
    state.units.length === 0
      ? `<div class="alert alert-warning">${escapeHtml(text.emptyUnitList)}</div>`
      : state.units
          .map((unit, index) => {
            const weaponsVal = unit.profiles.map((p) => p.weapons).filter(Boolean).join(' | ');
            const isJoined = unit.profiles.length > 1;
            const weaponsInput = isJoined
              ? `<input type="text" value="${escapeHtml(weaponsVal)}" disabled title="${escapeHtml(text.joinedSquadTitle(unit.profiles.length))}" />`
              : `<input type="text" value="${escapeHtml(unit.profiles[0]?.weapons ?? '')}" placeholder="${escapeHtml(text.weaponsPlaceholder)}" data-edit-weapons="${unit.id}" />`;

            const keyTagsHtml = renderKeyTags(unit, state.lang);
            let transportControlHtml = '';

            if (unit.transportCapacity !== null) {
              const capacity = unit.transportCapacity;
              const currentPassenger =
                state.units.find((u) => u.embarkedInId === unit.id) ?? null;
              const eligiblePassengers = state.units.filter((candidate) => {
                if (candidate.id === unit.id) return false;
                if (candidate.transportCapacity !== null) return false;
                if (getTotalModelCount(candidate) > capacity) return false;
                if (candidate.embarkedInId && candidate.embarkedInId !== unit.id) return false;
                return true;
              });

              const passengerOptions = [
                `<option value="" ${!currentPassenger ? 'selected' : ''}>${escapeHtml(text.emptyTransportOption)}</option>`,
                ...eligiblePassengers.map((p) => {
                  const count = getTotalModelCount(p);
                  const sel = currentPassenger?.id === p.id ? 'selected' : '';
                  return `<option value="${p.id}" ${sel}>${escapeHtml(p.name)} [${count} ${text.modelsShort}] (${escapeHtml(getRoleLabel(p.role, state.lang))})</option>`;
                }),
              ].join('');

              transportControlHtml = `
                <label class="transport-assign">
                  <span>${escapeHtml(text.transportPassengerLabel(capacity))}</span>
                  <select data-assign-passenger="${unit.id}">${passengerOptions}</select>
                </label>
              `;
            } else if (unit.embarkedInId) {
              const carrier = state.units.find((u) => u.id === unit.embarkedInId);
              if (carrier) {
                transportControlHtml = `<span class="badge badge-transport">${escapeHtml(text.inTransportBadge(carrier.name))}</span>`;
              }
            }

            const subbarHtml =
              keyTagsHtml || transportControlHtml
                ? `<div class="verify-subbar">${keyTagsHtml}${transportControlHtml}</div>`
                : '';

            return `
              <div class="verify-item">
                <div class="verify-row">
                  <span class="verify-index">#${index + 1}</span>
                  <input
                    type="text"
                    value="${escapeHtml(unit.name)}"
                    placeholder="${escapeHtml(text.unitNamePlaceholder)}"
                    data-edit-name="${unit.id}"
                  />
                  ${weaponsInput}
                  <select aria-label="${escapeHtml(text.roleAriaLabel)}" data-change-role="${unit.id}">
                    ${renderRoleOptions(unit.role, state.lang)}
                  </select>
                  <span class="verify-meta">${escapeHtml(formatProfileSummary(unit))}</span>
                  <button type="button" class="btn btn-danger btn-sm" data-action="delete-unit" data-unit-id="${unit.id}">
                    ${escapeHtml(text.deleteBtn)}
                  </button>
                </div>
                ${subbarHtml}
              </div>
            `;
          })
          .join('');

  return `
    <section class="panel">
      <h2>${escapeHtml(text.verifyTitle)}</h2>
      <p class="helper">${escapeHtml(text.verifyHelper)}</p>
      <div class="alert ${summaryClass}">${summaryText}</div>
      ${warningsHtml}

      <div class="verify-list">${rowsHtml}</div>

      <div class="add-unit-form">
        <input id="new-unit-name" type="text" placeholder="${escapeHtml(text.newUnitNamePlaceholder)}" />
        <input id="new-unit-weapons" type="text" placeholder="${escapeHtml(text.newUnitWeaponsPlaceholder)}" />
        <button type="button" class="btn" data-action="add-unit">${escapeHtml(text.addUnitBtn)}</button>
      </div>

      <div class="actions-row">
        <button type="button" class="btn" data-action="back-to-import">${escapeHtml(text.backToImport)}</button>
        <button
          type="button"
          class="btn btn-primary btn-lg"
          data-action="accept-and-deploy"
          ${state.units.length === 0 ? 'disabled' : ''}
        >
          ${escapeHtml(text.acceptAndDeploy)}
        </button>
      </div>
    </section>
  `;
}

function renderObjectivesSetupPanel(state: GameState): string {
  const text = UI_TEXT[state.lang];
  const bySquare = new Map<number, number[]>();
  for (const p of state.objectivePlacements) {
    const existing = bySquare.get(p.square) ?? [];
    existing.push(p.objectiveNumber);
    bySquare.set(p.square, existing);
  }

  const cellsHtml = [1, 2, 3, 4, 5, 6]
    .map((sq) => {
      const objs = bySquare.get(sq) ?? [];
      const markers = objs.map((n) => `<span class="obj-marker">#${n}</span>`).join('');
      return `
        <div class="obj-cell">
          <span class="obj-square-label">${escapeHtml(text.objectiveSquareLabel(sq))}</span>
          <div class="obj-markers">${markers || '<span class="verify-meta">—</span>'}</div>
        </div>
      `;
    })
    .join('');

  return `
    <section class="objectives-panel">
      <div class="missions-header">
        <span class="missions-title">${escapeHtml(text.objectivesSetupTitle)}</span>
        <button type="button" class="btn btn-sm" data-action="roll-objectives">
          ${escapeHtml(text.rollObjectivesBtn)}
        </button>
      </div>
      <div class="objectives-grid">${cellsHtml}</div>
    </section>
  `;
}

export function renderDeployPhase(state: GameState): string {
  const text = UI_TEXT[state.lang];
  const reserveUnits = state.units.filter((u) => u.inAmbushReserve);
  const reserveHtml =
    reserveUnits.length > 0
      ? `
        <section class="ambush-panel">
          <div class="missions-header">
            <span class="missions-title">🪂 ${escapeHtml(text.ambushReserveTitle)} (${reserveUnits.length})</span>
          </div>
          <p class="helper" style="margin-bottom:8px">${escapeHtml(text.ambushReserveHelper)}</p>
          <div class="ambush-list">
            ${reserveUnits
              .map(
                (u) => `
                  <div class="ambush-chip">
                    <strong>${escapeHtml(u.name)}</strong> ${escapeHtml(formatProfileSummary(u))}
                    <span class="badge badge-role">${escapeHtml(getRoleLabel(u.role, state.lang))}</span>
                  </div>
                `,
              )
              .join('')}
          </div>
        </section>
      `
      : '';

  const columnsHtml = ZONES.map((zone) => {
    const zoneUnits = state.units.filter((u) => !u.inAmbushReserve && u.zone === zone);
    const cardsHtml =
      zoneUnits.length === 0
        ? `<div class="zone-empty">${escapeHtml(text.noUnitsInZone)}</div>`
        : zoneUnits
            .map((unit) => {
              const isEmbarked = unit.embarkedInId !== null;
              const canLeft = !isEmbarked && zone !== 'left';
              const canRight = !isEmbarked && zone !== 'right';
              return `
                <article class="unit-card">
                  <div class="unit-card-top">
                    <span class="unit-name">${escapeHtml(unit.name)}</span>
                    <span class="badge badge-role">${escapeHtml(getRoleLabel(unit.role, state.lang))}</span>
                  </div>
                  ${renderKeyTags(unit, state.lang)}
                  ${renderTransportStatusBar(unit, state, false)}
                  ${renderProfileBlocks(unit, state.lang, false)}
                  <div class="unit-controls">
                    <span class="verify-meta">${escapeHtml(isEmbarked ? text.movesWithTransport : text.moveZoneLabel)}</span>
                    <div class="unit-controls-right">
                      <button type="button" class="btn btn-sm" data-action="move-left" data-unit-id="${unit.id}" ${canLeft ? '' : 'disabled'} title="${escapeHtml(text.moveLeftTitle)}">←</button>
                      <button type="button" class="btn btn-sm" data-action="move-right" data-unit-id="${unit.id}" ${canRight ? '' : 'disabled'} title="${escapeHtml(text.moveRightTitle)}">→</button>
                    </div>
                  </div>
                </article>
              `;
            })
            .join('');

    return `
      <div class="zone-column">
        <div class="zone-header">
          <h3>${escapeHtml(getZoneLabel(zone, state.lang))}</h3>
          <span class="zone-count">${escapeHtml(text.unitsCount(zoneUnits.length))}</span>
        </div>
        <div class="unit-list">${cardsHtml}</div>
      </div>
    `;
  }).join('');

  return `
    <div class="control-bar">
      <div class="actions-group">
        <button type="button" class="btn" data-action="back-to-verify">${escapeHtml(text.backToVerify)}</button>
        <button type="button" class="btn" data-action="reroll-deploy">${escapeHtml(text.rerollDeploy)}</button>
      </div>
      <div class="actions-group">
        <span class="stat-chip">${escapeHtml(text.totalUnits)} <strong>${state.units.length}</strong></span>
        <button type="button" class="btn btn-primary btn-lg" data-action="start-game">
          ${escapeHtml(text.startGame)}
        </button>
      </div>
    </div>

    <div class="deploy-options">
      <label class="checkbox-label">
        <input
          type="checkbox"
          data-toggle-setting="missions"
          ${state.missions.enabled ? 'checked' : ''}
        />
        ${escapeHtml(text.missionsToggleLabel)}
      </label>
      <label class="checkbox-label">
        <input
          type="checkbox"
          data-toggle-setting="challenge"
          ${state.missions.challengeBonusesEnabled ? 'checked' : ''}
        />
        ${escapeHtml(text.challengeToggleLabel)}
      </label>
      <label class="checkbox-label">
        <input
          type="checkbox"
          data-toggle-setting="doctrines"
          ${state.doctrinesEnabled ? 'checked' : ''}
        />
        ${escapeHtml(text.doctrineToggleLabel)}
      </label>
    </div>

    ${renderObjectivesSetupPanel(state)}
    ${reserveHtml}

    <div class="zones-grid">${columnsHtml}</div>
  `;
}
