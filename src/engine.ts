import { createInitialMissionState, drawUpToThree } from './missions.ts';
import { drawRoundDoctrine, getTotalModelCount } from './tactics.ts';
import type {
  ActivityState,
  DrawResult,
  GameState,
  Language,
  MoraleState,
  ObjectiveMarker,
  ObjectiveOwner,
  Rng,
  TacticalRole,
  Unit,
  ZoneId,
} from './types.ts';

export const ZONES: readonly ZoneId[] = ['left', 'center', 'right'];

export const ZONE_LABELS: Record<ZoneId, string> = {
  left: 'Strefa Lewa',
  center: 'Strefa Środek',
  right: 'Strefa Prawa',
};

export const ACTIVITY_LABELS: Record<ActivityState, string> = {
  ready: 'Do aktywacji',
  active: 'Aktywny',
  activated: 'Aktywowany',
  destroyed: 'Zniszczony',
};

export const MORALE_LABELS: Record<MoraleState, string> = {
  normal: 'Normal',
  shaken: 'Shaken',
};

function pickRandomIndex(length: number, rng: Rng): number {
  const raw = rng();
  const clamped = Number.isFinite(raw) ? Math.min(Math.max(raw, 0), 0.999999999) : 0;
  return Math.floor(clamped * length);
}

export function createInitialObjectives(): ObjectiveMarker[] {
  return [
    { number: 1, zone: 'left', row: 'ai', owner: 'neutral' },
    { number: 2, zone: 'center', row: 'ai', owner: 'neutral' },
    { number: 3, zone: 'right', row: 'ai', owner: 'neutral' },
    { number: 4, zone: 'left', row: 'player', owner: 'neutral' },
    { number: 5, zone: 'center', row: 'player', owner: 'neutral' },
    { number: 6, zone: 'right', row: 'player', owner: 'neutral' },
  ];
}

export function cycleObjectiveOwner(
  objectives: ObjectiveMarker[],
  objectiveNumber: number,
): ObjectiveMarker[] {
  const order: ObjectiveOwner[] = ['neutral', 'ai', 'player'];
  return objectives.map((obj) => {
    if (obj.number !== objectiveNumber) {
      return obj;
    }
    const nextOwner = order[(order.indexOf(obj.owner) + 1) % order.length];
    return { ...obj, owner: nextOwner };
  });
}

export function createInitialGameState(lang: Language = 'pl'): GameState {
  return {
    lang,
    phase: 'import',
    rosterTitle: '',
    expectedUnitCount: null,
    parseWarnings: [],
    units: [],
    round: 1,
    lastDraw: null,
    missions: createInitialMissionState(true, false),
    doctrinesEnabled: false,
    currentDoctrine: null,
    objectives: createInitialObjectives(),
    lastCasterRoll: null,
  };
}

export function deployAmbushUnit(
  units: Unit[],
  unitId: string,
  rng: Rng = Math.random,
): Unit[] {
  return units.map((unit) =>
    unit.id === unitId
      ? { ...unit, inAmbushReserve: false, zone: ZONES[pickRandomIndex(ZONES.length, rng)] }
      : unit,
  );
}

export function deployRandomly(units: Unit[], rng: Rng = Math.random): Unit[] {
  const assignedZones = new Map<string, ZoneId>();

  for (const unit of units) {
    if (!unit.embarkedInId) {
      assignedZones.set(unit.id, ZONES[pickRandomIndex(ZONES.length, rng)]);
    }
  }

  return units.map((unit) => {
    const zone = unit.embarkedInId
      ? (assignedZones.get(unit.embarkedInId) ?? ZONES[pickRandomIndex(ZONES.length, rng)])
      : (assignedZones.get(unit.id) ?? 'center');
    return {
      ...unit,
      zone,
      inAmbushReserve: unit.hasAmbush,
      activity: 'ready',
      morale: 'normal',
      usedLimitedWeapons: [],
    };
  });
}

export function moveUnitToZone(units: Unit[], unitId: string, targetZone: ZoneId): Unit[] {
  return units.map((unit) =>
    unit.id === unitId || unit.embarkedInId === unitId ? { ...unit, zone: targetZone } : unit,
  );
}

export function stepUnitZone(units: Unit[], unitId: string, direction: -1 | 1): Unit[] {
  const target = units.find((u) => u.id === unitId);
  if (!target || target.embarkedInId) {
    return units;
  }
  const currentIndex = ZONES.indexOf(target.zone);
  const nextIndex = currentIndex + direction;
  if (nextIndex < 0 || nextIndex >= ZONES.length) {
    return units;
  }
  const nextZone = ZONES[nextIndex];
  return moveUnitToZone(units, unitId, nextZone);
}

export function setUnitActivity(
  units: Unit[],
  unitId: string,
  activity: ActivityState,
): Unit[] {
  const isDestroyingTransport =
    activity === 'destroyed' && units.some((u) => u.embarkedInId === unitId);

  return units.map((unit) => {
    if (unit.id === unitId) {
      return { ...unit, activity };
    }
    if (isDestroyingTransport && unit.embarkedInId === unitId) {
      return { ...unit, embarkedInId: null };
    }
    return unit;
  });
}

export function setTransportPassenger(
  units: Unit[],
  transportId: string,
  passengerId: string | null,
): Unit[] {
  const transport = units.find((u) => u.id === transportId);
  if (!transport || transport.transportCapacity === null) {
    return units;
  }

  if (passengerId !== null) {
    const passenger = units.find((u) => u.id === passengerId);
    if (
      !passenger ||
      passenger.id === transportId ||
      passenger.transportCapacity !== null ||
      getTotalModelCount(passenger) > transport.transportCapacity
    ) {
      return units;
    }
  }

  return units.map((unit) => {
    if (unit.embarkedInId === transportId && unit.id !== passengerId) {
      return { ...unit, embarkedInId: null };
    }
    if (passengerId !== null && unit.id === passengerId) {
      return { ...unit, embarkedInId: transportId, zone: transport.zone };
    }
    return unit;
  });
}

export function disembarkUnit(units: Unit[], passengerId: string): Unit[] {
  return units.map((unit) => (unit.id === passengerId ? { ...unit, embarkedInId: null } : unit));
}

export function disembarkAllFromTransport(units: Unit[], transportId: string): Unit[] {
  return units.map((unit) =>
    unit.embarkedInId === transportId ? { ...unit, embarkedInId: null } : unit,
  );
}

export function setUnitMorale(units: Unit[], unitId: string, morale: MoraleState): Unit[] {
  return units.map((unit) => (unit.id === unitId ? { ...unit, morale } : unit));
}

export function setUnitRole(units: Unit[], unitId: string, role: TacticalRole): Unit[] {
  return units.map((unit) => (unit.id === unitId ? { ...unit, role } : unit));
}

export function toggleLimitedWeapon(
  units: Unit[],
  unitId: string,
  weaponKey: string,
): Unit[] {
  return units.map((unit) => {
    if (unit.id !== unitId) {
      return unit;
    }
    const current = unit.usedLimitedWeapons ?? [];
    const exists = current.includes(weaponKey);
    const next = exists
      ? current.filter((key) => key !== weaponKey)
      : [...current, weaponKey];
    return { ...unit, usedLimitedWeapons: next };
  });
}

export interface EligiblePool {
  pool: 'normal' | 'shaken';
  zones: ZoneId[];
  byZone: Record<ZoneId, Unit[]>;
}

function isWaitingForTransport(unit: Unit, allUnits: Unit[]): boolean {
  if (!unit.embarkedInId) {
    return false;
  }
  const carrier = allUnits.find((other) => other.id === unit.embarkedInId);
  if (!carrier) {
    return false;
  }
  return carrier.activity === 'ready' && carrier.morale === 'normal';
}

export function getEligibleDrawPool(units: Unit[]): EligiblePool | null {
  const readyNormal = units.filter(
    (unit) =>
      !unit.inAmbushReserve &&
      unit.activity === 'ready' &&
      unit.morale === 'normal' &&
      !isWaitingForTransport(unit, units),
  );
  const readyShaken = units.filter(
    (unit) =>
      !unit.inAmbushReserve &&
      unit.activity === 'ready' &&
      unit.morale === 'shaken' &&
      !isWaitingForTransport(unit, units),
  );

  const pool: 'normal' | 'shaken' | null =
    readyNormal.length > 0 ? 'normal' : readyShaken.length > 0 ? 'shaken' : null;

  if (!pool) {
    return null;
  }

  const candidates = pool === 'normal' ? readyNormal : readyShaken;
  const byZone: Record<ZoneId, Unit[]> = {
    left: [],
    center: [],
    right: [],
  };

  for (const unit of candidates) {
    byZone[unit.zone].push(unit);
  }

  const zones = ZONES.filter((zone) => byZone[zone].length > 0);
  return { pool, zones, byZone };
}

export function drawNextAiActivation(
  state: GameState,
  rng: Rng = Math.random,
): { state: GameState; draw: DrawResult | null } {
  const settledUnits: Unit[] = state.units.map((unit) =>
    unit.activity === 'active' ? { ...unit, activity: 'activated' } : unit,
  );

  const eligible = getEligibleDrawPool(settledUnits);
  if (!eligible) {
    return {
      state: {
        ...state,
        units: settledUnits,
        lastDraw: null,
      },
      draw: null,
    };
  }

  const chosenZone = eligible.zones[pickRandomIndex(eligible.zones.length, rng)];
  const zoneUnits = eligible.byZone[chosenZone];
  const chosenUnit = zoneUnits[pickRandomIndex(zoneUnits.length, rng)];

  const nextUnits: Unit[] = settledUnits.map((unit) =>
    unit.id === chosenUnit.id ? { ...unit, activity: 'active' } : unit,
  );

  const draw: DrawResult = {
    unitId: chosenUnit.id,
    unitName: chosenUnit.name,
    zone: chosenZone,
    pool: eligible.pool,
  };

  return {
    state: {
      ...state,
      units: nextUnits,
      lastDraw: draw,
    },
    draw,
  };
}

export function countRemainingReadyUnits(units: Unit[]): number {
  return units.filter((unit) => !unit.inAmbushReserve && unit.activity === 'ready').length;
}

export function countLivingUnits(units: Unit[]): number {
  return units.filter((unit) => unit.activity !== 'destroyed').length;
}

export function canEndRound(units: Unit[]): boolean {
  return countLivingUnits(units) > 0 && countRemainingReadyUnits(units) === 0;
}

export function endRound(state: GameState, rng: Rng = Math.random): GameState {
  const nextRound = state.round + 1;
  const resetUnits: Unit[] = state.units.map((unit) => {
    if (unit.activity === 'destroyed') {
      return unit;
    }
    if (nextRound >= 2 && unit.inAmbushReserve) {
      return {
        ...unit,
        inAmbushReserve: false,
        zone: ZONES[pickRandomIndex(ZONES.length, rng)],
        activity: 'ready',
      };
    }
    return { ...unit, activity: 'ready' };
  });

  const nextMissions = state.missions.enabled
    ? drawUpToThree(state.missions, rng)
    : state.missions;

  const nextDoctrine = state.doctrinesEnabled ? drawRoundDoctrine(rng) : null;

  return {
    ...state,
    round: nextRound,
    units: resetUnits,
    lastDraw: null,
    missions: nextMissions,
    currentDoctrine: nextDoctrine,
    lastCasterRoll: null,
  };
}
