import {
  classifyUnitRole,
  extractTransportCapacity,
  getTotalModelCount,
  hasAmbushRule,
  isSkirmishRosterTitle,
  rebalanceMeleeRosterRoles,
} from './tactics.ts';
import type { Language, ParsedRoster, TacticalRole, Unit, UnitProfile } from './types.ts';

const HEADER_REGEX = /^\+\+\s*(.+?)\s*\+\+$/;
const EXPECTED_UNITS_REGEX = /\[(\d+)\s+Units?\]/i;
const JOINED_SEPARATOR_REGEX = /^\|\s*Joined\s+to:\s*$/i;
const PROFILE_HEADER_REGEX =
  /^(?:(\d+)x\s+)?(.+?)\s+\[(\d+)\]\s+(Q\d+\+)\s+(D\d+\+)(?:\s*\|\s*(\d+)pts)?(?:\s*\|\s*(.*))?$/i;
const FALLBACK_MULTIPLIER_REGEX = /^(\d+)x\s+(.+)$/i;

let unitIdCounter = 0;

export function createUnitId(): string {
  unitIdCounter += 1;
  return `unit-${unitIdCounter}`;
}

export function resetUnitIdCounter(): void {
  unitIdCounter = 0;
}

export function createManualUnit(
  name: string,
  weapons = '',
  rules = '',
  role?: TacticalRole,
): Unit {
  const cleanName = name.trim() || 'Nowy Unit';
  const profile: UnitProfile = {
    name: cleanName,
    modelCount: 1,
    quality: '',
    defense: '',
    points: null,
    rules: rules.trim(),
    weapons: weapons.trim(),
  };
  const ambush = hasAmbushRule([profile]);
  return {
    id: createUnitId(),
    name: cleanName,
    role: role ?? classifyUnitRole([profile]),
    transportCapacity: extractTransportCapacity([profile]),
    embarkedInId: null,
    hasAmbush: ambush,
    inAmbushReserve: ambush,
    profiles: [profile],
    zone: 'center',
    activity: 'ready',
    morale: 'normal',
    usedLimitedWeapons: [],
  };
}

interface ParsedSubBlock {
  multiplier: number;
  profile: UnitProfile;
}

function parseSubBlock(
  lines: string[],
  warnings: string[],
  lang: Language,
): ParsedSubBlock | null {
  const cleanLines = lines.map((line) => line.trim()).filter(Boolean);
  if (cleanLines.length === 0) {
    return null;
  }

  const [firstLine, ...restLines] = cleanLines;
  const weapons = restLines.join(', ');
  const match = firstLine.match(PROFILE_HEADER_REGEX);

  if (match) {
    const multiplier = match[1] ? Number.parseInt(match[1], 10) : 1;
    const name = match[2].trim();
    const modelCount = Number.parseInt(match[3], 10);
    const quality = match[4].toUpperCase();
    const defense = match[5].toUpperCase();
    const points = match[6] ? Number.parseInt(match[6], 10) : null;
    const rules = (match[7] ?? '').trim();

    return {
      multiplier: Number.isFinite(multiplier) && multiplier > 0 ? multiplier : 1,
      profile: {
        name,
        modelCount: Number.isFinite(modelCount) && modelCount > 0 ? modelCount : 1,
        quality,
        defense,
        points,
        rules,
        weapons,
      },
    };
  }

  const fallbackMatch = firstLine.match(FALLBACK_MULTIPLIER_REGEX);
  const multiplier = fallbackMatch ? Number.parseInt(fallbackMatch[1], 10) : 1;
  const fallbackName = fallbackMatch ? fallbackMatch[2].trim() : firstLine;

  warnings.push(
    lang === 'en'
      ? `Non-standard line format (imported as simple unit): "${firstLine}"`
      : `Niestandardowy format linii (wczytano uproszczony unit): "${firstLine}"`,
  );

  return {
    multiplier: Number.isFinite(multiplier) && multiplier > 0 ? multiplier : 1,
    profile: {
      name: fallbackName,
      modelCount: 1,
      quality: '',
      defense: '',
      points: null,
      rules: '',
      weapons,
    },
  };
}

function cloneProfile(profile: UnitProfile): UnitProfile {
  return { ...profile };
}

export function parseArmyForgeRoster(rawText: string, lang: Language = 'pl'): ParsedRoster {
  const warnings: string[] = [];
  const normalized = rawText.replace(/\r\n/g, '\n').trim();

  if (!normalized) {
    return {
      title: lang === 'en' ? 'New Roster' : 'Nowa rozpiska',
      expectedUnitCount: null,
      units: [],
      warnings: [
        lang === 'en'
          ? 'Paste an ArmyForge text roster before parsing.'
          : 'Wklej tekst rozpiski z ArmyForge przed parsowaniem.',
      ],
    };
  }

  const rawBlocks = normalized
    .split(/\n\s*\n/)
    .map((block) =>
      block
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
    )
    .filter((lines) => lines.length > 0);

  let title = lang === 'en' ? 'ArmyForge Roster' : 'Rozpiska ArmyForge';
  let expectedUnitCount: number | null = null;
  const unitBlocks: string[][] = [];

  for (let i = 0; i < rawBlocks.length; i += 1) {
    const block = rawBlocks[i];
    const headerMatch = block[0].match(HEADER_REGEX);
    if (i === 0 && headerMatch) {
      title = headerMatch[1].trim();
      const countMatch = title.match(EXPECTED_UNITS_REGEX);
      if (countMatch) {
        expectedUnitCount = Number.parseInt(countMatch[1], 10);
      }
      if (block.length > 1) {
        unitBlocks.push(block.slice(1));
      }
      continue;
    }

    unitBlocks.push(block);
  }

  const isSkirmish = isSkirmishRosterTitle(title);
  const units: Unit[] = [];

  for (const block of unitBlocks) {
    const subBlocks: string[][] = [[]];
    for (const line of block) {
      if (JOINED_SEPARATOR_REGEX.test(line)) {
        subBlocks.push([]);
      } else {
        subBlocks[subBlocks.length - 1].push(line);
      }
    }

    const parsedParts = subBlocks
      .map((part) => parseSubBlock(part, warnings, lang))
      .filter((part): part is ParsedSubBlock => part !== null);

    if (parsedParts.length === 0) {
      continue;
    }

    if (parsedParts.length > 1) {
      const profiles = parsedParts.map((part) => part.profile);
      const combinedName = profiles.map((profile) => profile.name).join(' + ');
      const ambush = hasAmbushRule(profiles);
      units.push({
        id: createUnitId(),
        name: combinedName,
        role: classifyUnitRole(profiles, isSkirmish),
        transportCapacity: extractTransportCapacity(profiles),
        embarkedInId: null,
        hasAmbush: ambush,
        inAmbushReserve: ambush,
        profiles,
        zone: 'center',
        activity: 'ready',
        morale: 'normal',
        usedLimitedWeapons: [],
      });
      continue;
    }

    const { multiplier, profile } = parsedParts[0];
    for (let copyIndex = 0; copyIndex < multiplier; copyIndex += 1) {
      const displayName =
        multiplier > 1 ? `${profile.name} #${copyIndex + 1}` : profile.name;
      const cloned = cloneProfile(profile);
      const ambush = hasAmbushRule([cloned]);
      units.push({
        id: createUnitId(),
        name: displayName,
        role: classifyUnitRole([cloned], isSkirmish),
        transportCapacity: extractTransportCapacity([cloned]),
        embarkedInId: null,
        hasAmbush: ambush,
        inAmbushReserve: ambush,
        profiles: [cloned],
        zone: 'center',
        activity: 'ready',
        morale: 'normal',
        usedLimitedWeapons: [],
      });
    }
  }

  if (expectedUnitCount !== null && units.length !== expectedUnitCount) {
    warnings.push(
      lang === 'en'
        ? `Header lists ${expectedUnitCount} units, but ${units.length} were parsed. Please verify the list before deployment.`
        : `Nagłówek wskazuje ${expectedUnitCount} unitów, a rozpoznano ${units.length}. Zweryfikuj listę przed rozstawieniem.`,
    );
  }

  const rebalancedUnits = rebalanceMeleeRosterRoles(units);
  const assignedUnits = autoAssignTransports(rebalancedUnits);

  return {
    title,
    expectedUnitCount,
    units: assignedUnits,
    warnings,
  };
}

export function autoAssignTransports(units: Unit[]): Unit[] {
  const result = units.map((u) => ({ ...u }));
  const takenPassengerIds = new Set<string>();

  for (const transport of result) {
    if (transport.transportCapacity === null) {
      continue;
    }

    const capacity = transport.transportCapacity;
    const candidates = result.filter((candidate) => {
      if (candidate.id === transport.id) return false;
      if (candidate.transportCapacity !== null) return false;
      if (takenPassengerIds.has(candidate.id)) return false;
      if (getTotalModelCount(candidate) > capacity) return false;
      const rules = candidate.profiles.map((p) => p.rules).join(', ');
      if (/\b(Flying|Scout|Ambush|Teleport|Fast)\b/i.test(rules)) return false;
      if (candidate.role === 'heavy') return false;
      return true;
    });

    if (candidates.length === 0) {
      continue;
    }

    const rolePriority: Record<TacticalRole, number> = {
      assault: 4,
      objective: 3,
      fire_support: 2,
      flanker: 1,
      heavy: 0,
      transport: 0,
    };

    candidates.sort((a, b) => {
      const roleDiff = rolePriority[b.role] - rolePriority[a.role];
      if (roleDiff !== 0) return roleDiff;
      return getTotalModelCount(b) - getTotalModelCount(a);
    });

    const chosen = candidates[0];
    chosen.embarkedInId = transport.id;
    takenPassengerIds.add(chosen.id);
  }

  return result;
}
