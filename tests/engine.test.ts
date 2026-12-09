import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  canEndRound,
  createInitialGameState,
  createInitialObjectives,
  cycleObjectiveOwner,
  deployRandomly,
  drawNextAiActivation,
  endRound,
  setUnitActivity,
  setUnitMorale,
  stepUnitZone,
  toggleLimitedWeapon,
} from '../src/engine.ts';
import type { GameState, Rng, Unit } from '../src/types.ts';
import { isLimitedWeapon, renderWeaponsWithTips } from '../src/ui-helpers.ts';

function sequenceRng(values: number[]): Rng {
  let index = 0;
  return () => {
    const value = values[index % values.length];
    index += 1;
    return value;
  };
}

function makeUnit(
  id: string,
  name: string,
  zone: Unit['zone'],
  activity: Unit['activity'] = 'ready',
  morale: Unit['morale'] = 'normal',
): Unit {
  return {
    id,
    name,
    role: 'objective',
    transportCapacity: null,
    embarkedInId: null,
    hasAmbush: false,
    inAmbushReserve: false,
    profiles: [
      {
        name,
        modelCount: 1,
        quality: 'Q4+',
        defense: 'D4+',
        points: 50,
        rules: '',
        weapons: 'Rifle',
      },
    ],
    zone,
    activity,
    morale,
    usedLimitedWeapons: [],
  };
}

function makePlayState(units: Unit[], round = 1): GameState {
  return {
    ...createInitialGameState(),
    phase: 'play',
    units,
    round,
  };
}

describe('engine', () => {
  it('rozstawia unity niezaleznie do 3 stref (czysty los)', () => {
    const units = [
      makeUnit('u1', 'Unit 1', 'center'),
      makeUnit('u2', 'Unit 2', 'center'),
      makeUnit('u3', 'Unit 3', 'center'),
      makeUnit('u4', 'Unit 4', 'center'),
    ];
    // 0.0 -> left, 0.4 -> center, 0.8 -> right, 0.1 -> left
    const deployed = deployRandomly(units, sequenceRng([0.0, 0.4, 0.8, 0.1]));
    assert.deepEqual(
      deployed.map((u) => u.zone),
      ['left', 'center', 'right', 'left'],
    );
  });

  it('przesuwa unit miedzy strefami z zachowaniem granic planszy', () => {
    let units = [makeUnit('u1', 'Unit 1', 'left')];
    units = stepUnitZone(units, 'u1', -1);
    assert.equal(units[0].zone, 'left');
    units = stepUnitZone(units, 'u1', 1);
    assert.equal(units[0].zone, 'center');
    units = stepUnitZone(units, 'u1', 1);
    assert.equal(units[0].zone, 'right');
    units = stepUnitZone(units, 'u1', 1);
    assert.equal(units[0].zone, 'right');
  });

  it('stosuje globalny priorytet Normal > Shaken przy losowaniu strefy', () => {
    const state = makePlayState([
      makeUnit('u1', 'Shaken Left', 'left', 'ready', 'shaken'),
      makeUnit('u2', 'Shaken Center', 'center', 'ready', 'shaken'),
      makeUnit('u3', 'Normal Right', 'right', 'ready', 'normal'),
    ]);

    // Nawet gdy RNG zwraca 0.0 (pierwsza dostepna strefa), wybrana strefa musi byc 'right'
    const first = drawNextAiActivation(state, sequenceRng([0.0, 0.0]));
    assert.ok(first.draw);
    assert.equal(first.draw.zone, 'right');
    assert.equal(first.draw.unitId, 'u3');
    assert.equal(first.draw.pool, 'normal');

    const activeUnit = first.state.units.find((u) => u.id === 'u3');
    assert.equal(activeUnit?.activity, 'active');

    // Drugie losowanie: brak juz Normal -> zamyka u3 na 'activated' i losuje z puli Shaken
    const second = drawNextAiActivation(first.state, sequenceRng([0.0, 0.0]));
    assert.ok(second.draw);
    assert.equal(second.draw.zone, 'left');
    assert.equal(second.draw.unitId, 'u1');
    assert.equal(second.draw.pool, 'shaken');

    assert.equal(second.state.units.find((u) => u.id === 'u3')?.activity, 'activated');
    assert.equal(second.state.units.find((u) => u.id === 'u1')?.activity, 'active');
    // Morale Shaken NIE jest automatycznie zdejmowane
    assert.equal(second.state.units.find((u) => u.id === 'u1')?.morale, 'shaken');
  });

  it('pomija jednostki zniszczone i juz aktywowane', () => {
    const state = makePlayState([
      makeUnit('u1', 'Destroyed Left', 'left', 'destroyed', 'normal'),
      makeUnit('u2', 'Activated Left', 'left', 'activated', 'normal'),
      makeUnit('u3', 'Ready Center', 'center', 'ready', 'normal'),
    ]);

    const result = drawNextAiActivation(state, sequenceRng([0.0, 0.0]));
    assert.ok(result.draw);
    assert.equal(result.draw.unitId, 'u3');
    assert.equal(result.draw.zone, 'center');
  });

  it('pozwala zakonczyc runde po aktywacji wszystkich niezniszczonych i resetuje aktywnosc bez zmiany morale', () => {
    let state = makePlayState([
      makeUnit('u1', 'Normal Alive', 'left', 'ready', 'normal'),
      makeUnit('u2', 'Shaken Alive', 'right', 'ready', 'shaken'),
      makeUnit('u3', 'Destroyed', 'center', 'destroyed', 'shaken'),
    ]);

    assert.equal(canEndRound(state.units), false);

    // 1. losowanie -> u1 (Normal)
    state = drawNextAiActivation(state, sequenceRng([0.0, 0.0])).state;
    assert.equal(canEndRound(state.units), false);

    // 2. losowanie -> u2 (Shaken), u1 przechodzi na activated
    state = drawNextAiActivation(state, sequenceRng([0.0, 0.0])).state;
    assert.equal(canEndRound(state.units), true);

    // Koniec rundy -> runda 2, u1 i u2 wracaja na ready, u3 zostaje destroyed, morale bez zmian
    const nextRound = endRound(state);
    assert.equal(nextRound.round, 2);
    assert.equal(nextRound.lastDraw, null);

    const u1 = nextRound.units.find((u) => u.id === 'u1');
    const u2 = nextRound.units.find((u) => u.id === 'u2');
    const u3 = nextRound.units.find((u) => u.id === 'u3');

    assert.equal(u1?.activity, 'ready');
    assert.equal(u1?.morale, 'normal');
    assert.equal(u2?.activity, 'ready');
    assert.equal(u2?.morale, 'shaken');
    assert.equal(u3?.activity, 'destroyed');
    assert.equal(u3?.morale, 'shaken');
  });

  it('pozwala recznie zmieniac status i morale w dowolnym momencie', () => {
    let units = [makeUnit('u1', 'Unit 1', 'left', 'active', 'normal')];
    units = setUnitMorale(units, 'u1', 'shaken');
    units = setUnitActivity(units, 'u1', 'destroyed');
    assert.equal(units[0].morale, 'shaken');
    assert.equal(units[0].activity, 'destroyed');
  });

  it('synchronizuje strefe pasazera z transportem i automatycznie go wyladowuje po zniszczeniu transportu', () => {
    const apc: Unit = {
      ...makeUnit('apc', 'APC', 'left'),
      role: 'transport',
      transportCapacity: 11,
    };
    const squad: Unit = {
      ...makeUnit('squad', 'Fanatics', 'center'),
      role: 'assault',
      embarkedInId: 'apc',
    };

    // Rozstawienie: pasazer dostaje strefe transportu
    let units = deployRandomly([apc, squad], sequenceRng([0.8])); // right
    assert.equal(units[0].zone, 'right');
    assert.equal(units[1].zone, 'right');

    // Przesuniecie transportu przesuwa tez pasazera
    units = stepUnitZone(units, 'apc', -1);
    assert.equal(units[0].zone, 'center');
    assert.equal(units[1].zone, 'center');

    // Zniszczenie transportu automatycznie wyladowuje pasazera w tej samej strefie
    units = setUnitActivity(units, 'apc', 'destroyed');
    assert.equal(units[0].activity, 'destroyed');
    assert.equal(units[1].embarkedInId, null);
    assert.equal(units[1].zone, 'center');
  });

  it('wstrzymuje losowanie pasazera w transporcie dopoki Transport (Normal) sie nie aktywuje', () => {
    const squad: Unit = {
      ...makeUnit('squad', 'Fanatics', 'left', 'ready', 'normal'),
      role: 'assault',
      embarkedInId: 'apc',
    };
    const apc: Unit = {
      ...makeUnit('apc', 'APC', 'left', 'ready', 'normal'),
      role: 'transport',
      transportCapacity: 11,
    };

    // Nawet gdy pasazer jest pierwszy na liscie i RNG zwraca 0.0, wylosowany musi byc APC
    const first = drawNextAiActivation(makePlayState([squad, apc]), sequenceRng([0.0, 0.0]));
    assert.equal(first.draw?.unitId, 'apc');

    // W kolejnej aktywacji APC jest juz activated, wiec pasazer wchodzi do puli
    const second = drawNextAiActivation(first.state, sequenceRng([0.0, 0.0]));
    assert.equal(second.draw?.unitId, 'squad');

    // Jesli Transport jest Shaken, pasazer Normal NIE jest blokowany
    const shakenApc: Unit = { ...apc, morale: 'shaken' };
    const withShakenCarrier = drawNextAiActivation(
      makePlayState([squad, shakenApc]),
      sequenceRng([0.0, 0.0]),
    );
    assert.equal(withShakenCarrier.draw?.unitId, 'squad');
  });

  it('trzyma jednostki Ambush w rezerwie w Rundzie 1 i wystawia je automatycznie w Rundzie 2', () => {
    const normalUnit = makeUnit('u1', 'Infantry', 'left', 'ready', 'normal');
    const ambushUnit: Unit = {
      ...makeUnit('u2', 'Drop Squad', 'center', 'ready', 'normal'),
      hasAmbush: true,
      inAmbushReserve: true,
    };

    let state = makePlayState([normalUnit, ambushUnit], 1);
    const draw1 = drawNextAiActivation(state, sequenceRng([0.0, 0.0]));
    assert.equal(draw1.draw?.unitId, 'u1');

    // W Rundzie 1 nie ma juz innych unitow poza Ambush -> mozna zakonczyc runde!
    assert.equal(canEndRound(draw1.state.units), true);

    // Przejscie do Rundy 2 automatycznie wystawia Ambush do strefy i losuje Doktryne (jesli wlaczona)
    state = endRound({ ...draw1.state, doctrinesEnabled: true }, sequenceRng([0.8, 0.2]));
    assert.equal(state.round, 2);
    const deployedAmbush = state.units.find((u) => u.id === 'u2');
    assert.equal(deployedAmbush?.inAmbushReserve, false);
    assert.equal(deployedAmbush?.zone, 'right');
    assert.ok(state.currentDoctrine);
  });

  it('tworzy staly uklad 6 znacznikow (1,4 Lewa; 2,5 Srodek; 3,6 Prawa) i przelacza ich wlasciciela', () => {
    let objectives = createInitialObjectives();
    assert.equal(objectives.length, 6);
    assert.deepEqual(
      objectives.filter((o) => o.zone === 'left').map((o) => o.number),
      [1, 4],
    );
    assert.deepEqual(
      objectives.filter((o) => o.zone === 'center').map((o) => o.number),
      [2, 5],
    );
    assert.deepEqual(
      objectives.filter((o) => o.zone === 'right').map((o) => o.number),
      [3, 6],
    );

    objectives = cycleObjectiveOwner(objectives, 4);
    assert.equal(objectives.find((o) => o.number === 4)?.owner, 'ai');
    objectives = cycleObjectiveOwner(objectives, 4);
    assert.equal(objectives.find((o) => o.number === 4)?.owner, 'player');
    objectives = cycleObjectiveOwner(objectives, 4);
    assert.equal(objectives.find((o) => o.number === 4)?.owner, 'neutral');
  });

  it('przelacza i renderuje checkbox dla broni Limited oraz resetuje przy deployRandomly', () => {
    const weapons =
      'Carbine (18", A4), Heavy Flamer-Mod (12", A2, AP(1), Blast(3), Limited, Reliable), Hand Weapon (A2)';
    assert.equal(isLimitedWeapon('Carbine (18", A4)'), false);
    assert.equal(
      isLimitedWeapon('Heavy Flamer-Mod (12", A2, AP(1), Blast(3), Limited, Reliable)'),
      true,
    );

    let units = [makeUnit('u1', 'Veteran Leader', 'center')];
    units = toggleLimitedWeapon(units, 'u1', '0:1');
    assert.deepEqual(units[0].usedLimitedWeapons, ['0:1']);

    const renderedUsed = renderWeaponsWithTips(weapons, 'pl', {
      unitId: 'u1',
      profileIndex: 0,
      usedKeys: units[0].usedLimitedWeapons,
    });
    assert.match(renderedUsed, /data-toggle-limited-unit="u1"/);
    assert.match(renderedUsed, /data-limited-key="0:1"/);
    assert.match(renderedUsed, /is-used/);
    assert.match(renderedUsed, /Użyta/);

    units = toggleLimitedWeapon(units, 'u1', '0:1');
    assert.deepEqual(units[0].usedLimitedWeapons, []);

    units = toggleLimitedWeapon(units, 'u1', '0:1');
    const redeployed = deployRandomly(units, sequenceRng([0.1]));
    assert.deepEqual(redeployed[0].usedLimitedWeapons, []);
  });
});
