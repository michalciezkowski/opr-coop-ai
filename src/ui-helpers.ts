import { UI_TEXT, getRoleLabel } from './i18n.ts';
import { lookupRuleDescription, splitTopLevelCommaList } from './rules-glossary.ts';
import { TACTICAL_ROLES, extractKeyTags } from './tactics.ts';
import type { AppPhase, GameState, Language, TacticalRole, Unit } from './types.ts';

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getPhaseOrder(phase: AppPhase): number {
  const order: Record<AppPhase, number> = {
    import: 0,
    verify: 1,
    deploy: 2,
    play: 3,
  };
  return order[phase];
}

export function renderLangButtons(lang: Language, compact = false): string {
  const plLabel = compact ? 'PL' : '🇵🇱 Polski';
  const enLabel = compact ? 'EN' : '🇬🇧 English';
  return `
    <div class="lang-switcher" role="group" aria-label="Language">
      <button type="button" class="lang-btn ${lang === 'pl' ? 'is-active' : ''}" data-action="set-lang" data-lang="pl">${plLabel}</button>
      <button type="button" class="lang-btn ${lang === 'en' ? 'is-active' : ''}" data-action="set-lang" data-lang="en">${enLabel}</button>
    </div>
  `;
}

export function renderHeader(state: GameState): string {
  const text = UI_TEXT[state.lang];
  const steps: Array<{ id: AppPhase; label: string }> = [
    { id: 'import', label: text.steps.import },
    { id: 'verify', label: text.steps.verify },
    { id: 'deploy', label: text.steps.deploy },
    { id: 'play', label: text.steps.play },
  ];
  const currentIdx = getPhaseOrder(state.phase);
  const subtitle = state.rosterTitle
    ? escapeHtml(state.rosterTitle)
    : escapeHtml(text.subtitleDefault);

  const pills = steps
    .map((step, idx) => {
      const cls =
        idx === currentIdx
          ? 'step-pill is-current'
          : idx < currentIdx
            ? 'step-pill is-done'
            : 'step-pill';
      return `<span class="${cls}">${escapeHtml(step.label)}</span>`;
    })
    .join('');

  return `
    <header class="app-header">
      <div class="app-brand">
        <h1>OPR Co-Op AI Controller</h1>
        <span class="subtitle">${subtitle}</span>
      </div>
      <div class="actions-group">
        <nav class="stepper" aria-label="Game steps">${pills}</nav>
        ${renderLangButtons(state.lang, true)}
      </div>
    </header>
  `;
}

export function formatProfileSummary(unit: Unit): string {
  return unit.profiles
    .map((p) => {
      const stats = [p.quality, p.defense].filter(Boolean).join(' ');
      const count = `[${p.modelCount}]`;
      return stats ? `${count} ${stats}` : count;
    })
    .join(' + ');
}

export function renderRuleToken(
  rawToken: string,
  lang: Language,
  extraClasses = '',
): string {
  const tip = lookupRuleDescription(rawToken, lang);
  const safeText = escapeHtml(rawToken);
  if (!tip) {
    return extraClasses ? `<span class="${extraClasses}">${safeText}</span>` : safeText;
  }
  const cls = extraClasses ? `${extraClasses} rule-tip-trigger` : 'rule-tip-trigger';
  return `<span class="${cls}" tabindex="0" data-rule-token="${escapeHtml(rawToken)}">${safeText}</span>`;
}

export function stripRuleCountPrefix(token: string): string {
  return token.replace(/^\d+\s*x\s+/i, '').trim();
}

export function renderRulesListWithTips(rulesText: string, lang: Language): string {
  return splitTopLevelCommaList(rulesText)
    .map((token) => stripRuleCountPrefix(token))
    .filter((token) => token.length > 0)
    .map((token) => renderRuleToken(token, lang))
    .join(', ');
}

export interface LimitedWeaponRenderContext {
  unitId: string;
  profileIndex: number;
  usedKeys: string[];
}

export function isLimitedWeapon(weaponText: string): boolean {
  return /\bLimited\b/i.test(weaponText);
}

export function renderWeaponsWithTips(
  weaponsText: string,
  lang: Language,
  limitedCtx?: LimitedWeaponRenderContext,
): string {
  const text = UI_TEXT[lang];
  const weapons = splitTopLevelCommaList(weaponsText);
  return weapons
    .map((weapon, weaponIdx) => {
      const openIdx = weapon.indexOf('(');
      const closeIdx = weapon.lastIndexOf(')');
      let renderedWeapon: string;
      if (openIdx === -1 || closeIdx <= openIdx) {
        renderedWeapon = escapeHtml(weapon);
      } else {
        const prefix = weapon.slice(0, openIdx + 1);
        const inner = weapon.slice(openIdx + 1, closeIdx);
        const suffix = weapon.slice(closeIdx);
        const renderedInner = splitTopLevelCommaList(inner)
          .map((part) => renderRuleToken(part, lang))
          .join(', ');
        renderedWeapon = `${escapeHtml(prefix)}${renderedInner}${escapeHtml(suffix)}`;
      }

      if (!limitedCtx || !isLimitedWeapon(weapon)) {
        return renderedWeapon;
      }

      const key = `${limitedCtx.profileIndex}:${weaponIdx}`;
      const isUsed = limitedCtx.usedKeys.includes(key);
      const usedBadge = isUsed
        ? `<span class="limited-used-badge">${escapeHtml(text.limitedUsedLabel)}</span>`
        : '';

      return `<label class="limited-weapon-toggle ${isUsed ? 'is-used' : ''}" title="${escapeHtml(text.limitedCheckboxTitle)}"><input type="checkbox" data-toggle-limited-unit="${escapeHtml(limitedCtx.unitId)}" data-limited-key="${escapeHtml(key)}" ${isUsed ? 'checked' : ''} /><span class="limited-weapon-text">${renderedWeapon}</span>${usedBadge}</label>`;
    })
    .join(', ');
}

export function renderKeyTags(unit: Unit, lang: Language): string {
  const tags = extractKeyTags(unit.profiles);
  if (tags.length === 0) {
    return '';
  }
  const pills = tags
    .map((tag) => {
      const isHighlight = /^(Transport|Ambush|Scout|Caster)/i.test(tag);
      const baseCls = isHighlight ? 'tag-pill tag-highlight' : 'tag-pill';
      return renderRuleToken(tag, lang, baseCls);
    })
    .join('');
  return `<div class="key-tags">${pills}</div>`;
}

export function renderRoleOptions(selected: TacticalRole, lang: Language): string {
  return TACTICAL_ROLES.map(
    (role) =>
      `<option value="${role}" ${selected === role ? 'selected' : ''}>${escapeHtml(getRoleLabel(role, lang))}</option>`,
  ).join('');
}

export function renderProfileBlocks(
  unit: Unit,
  lang: Language,
  showRulesExpander: boolean,
  interactiveLimited = false,
): string {
  const text = UI_TEXT[lang];
  const isJoined = unit.profiles.length > 1;
  const usedKeys = unit.usedLimitedWeapons ?? [];
  const blocks = unit.profiles
    .map((profile, profileIndex) => {
      const statsParts: string[] = [];
      if (isJoined) {
        statsParts.push(profile.name);
      }
      statsParts.push(`[${profile.modelCount}]`);
      if (profile.quality || profile.defense) {
        statsParts.push(`${profile.quality} ${profile.defense}`.trim());
      }
      const statsLine = `<div class="profile-stats">${escapeHtml(statsParts.join(' '))}</div>`;
      const limitedCtx = interactiveLimited
        ? { unitId: unit.id, profileIndex, usedKeys }
        : undefined;
      const weaponsLine = profile.weapons
        ? `<div class="profile-weapons">${renderWeaponsWithTips(profile.weapons, lang, limitedCtx)}</div>`
        : '';
      return `<div class="profile-block">${statsLine}${weaponsLine}</div>`;
    })
    .join('');

  if (!showRulesExpander) {
    return blocks;
  }

  const rulesEntries = unit.profiles
    .filter((p) => p.rules.trim().length > 0)
    .map((p) =>
      isJoined
        ? `<strong>${escapeHtml(p.name)}:</strong> ${renderRulesListWithTips(p.rules, lang)}`
        : renderRulesListWithTips(p.rules, lang),
    );

  if (rulesEntries.length === 0) {
    return blocks;
  }

  return `
    ${blocks}
    <div class="rules-inline">${rulesEntries.join(' | ')}</div>
  `;
}

export function renderTransportStatusBar(
  unit: Unit,
  state: GameState,
  allowDisembark: boolean,
): string {
  const text = UI_TEXT[state.lang];
  const passengers = state.units.filter((u) => u.embarkedInId === unit.id);
  if (unit.transportCapacity !== null) {
    if (passengers.length > 0) {
      const names = passengers.map((p) => escapeHtml(p.name)).join(', ');
      const btn = allowDisembark
        ? `<button type="button" class="btn btn-sm" data-action="disembark-transport" data-unit-id="${unit.id}">${escapeHtml(text.disembarkBtn)}</button>`
        : '';
      return `<div class="transport-bar"><span>${text.insideTransport(names)}</span>${btn}</div>`;
    }
    return `<div class="transport-bar"><span>${escapeHtml(text.emptyTransportStatus(unit.transportCapacity))}</span></div>`;
  }

  if (unit.embarkedInId) {
    const carrier = state.units.find((u) => u.id === unit.embarkedInId);
    const carrierName = carrier ? escapeHtml(carrier.name) : 'Transport';
    const btn = allowDisembark
      ? `<button type="button" class="btn btn-sm" data-action="disembark-unit" data-unit-id="${unit.id}">${escapeHtml(text.disembarkBtn)}</button>`
      : '';
    return `<div class="transport-bar"><span>${text.embarkedInStatus(carrierName)}</span>${btn}</div>`;
  }

  return '';
}

let tooltipEl: HTMLDivElement | null = null;

function ensureTooltipEl(): HTMLDivElement {
  if (!tooltipEl) {
    tooltipEl = document.createElement('div');
    tooltipEl.id = 'rule-tooltip';
    tooltipEl.className = 'rule-tooltip';
    tooltipEl.hidden = true;
    document.body.appendChild(tooltipEl);
  }
  return tooltipEl;
}

export function showRuleTooltip(trigger: HTMLElement, lang: Language): void {
  const token = trigger.getAttribute('data-rule-token');
  if (!token) return;
  const resolved = lookupRuleDescription(token, lang);
  if (!resolved) return;

  const el = ensureTooltipEl();
  el.innerHTML = `
    <div class="rule-tooltip-title">${escapeHtml(resolved.title)}</div>
    <div class="rule-tooltip-desc">${escapeHtml(resolved.description)}</div>
  `;
  el.hidden = false;

  const rect = trigger.getBoundingClientRect();
  const tipRect = el.getBoundingClientRect();
  const margin = 10;

  let left = rect.left + rect.width / 2 - tipRect.width / 2;
  left = Math.max(margin, Math.min(left, window.innerWidth - tipRect.width - margin));

  let top = rect.top - tipRect.height - 8;
  if (top < margin) {
    top = rect.bottom + 8;
  }

  el.style.left = `${Math.round(left)}px`;
  el.style.top = `${Math.round(top)}px`;
}

export function hideRuleTooltip(): void {
  if (tooltipEl) {
    tooltipEl.hidden = true;
  }
}

export function attachTooltipEvents(getLang: () => Language): void {
  document.addEventListener('mouseover', (event) => {
    const target = event.target as HTMLElement | null;
    const trigger = target?.closest<HTMLElement>('[data-rule-token]');
    if (trigger) {
      showRuleTooltip(trigger, getLang());
    }
  });

  document.addEventListener('mouseout', (event) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest<HTMLElement>('[data-rule-token]')) {
      hideRuleTooltip();
    }
  });

  document.addEventListener('focusin', (event) => {
    const target = event.target as HTMLElement | null;
    const trigger = target?.closest<HTMLElement>('[data-rule-token]');
    if (trigger) {
      showRuleTooltip(trigger, getLang());
    }
  });

  document.addEventListener('focusout', (event) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest<HTMLElement>('[data-rule-token]')) {
      hideRuleTooltip();
    }
  });

  window.addEventListener('scroll', hideRuleTooltip, true);
}
