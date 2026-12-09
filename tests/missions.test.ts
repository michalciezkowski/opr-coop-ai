import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  MISSION_CARDS_DECK,
  adjustVp,
  createInitialMissionState,
  discardMissionCard,
  drawUpToThree,
  scoreMissionCard,
  startMissionDeck,
} from '../src/missions.ts';
import type { Rng } from '../src/types.ts';

function fixedRng(val: number): Rng {
  return () => val;
}

describe('missions (Total Domination 36-card deck)', () => {
  it('zawiera dokladnie 36 unikalnych kart (11-66)', () => {
    assert.equal(MISSION_CARDS_DECK.length, 36);
    const codes = new Set(MISSION_CARDS_DECK.map((c) => c.code));
    assert.equal(codes.size, 36);
  });

  it('startuje talie i dobiera 3 aktywne karty, a po punktowaniu uzupelnia do 3', () => {
    let missions = createInitialMissionState(true, false);
    missions = startMissionDeck(missions, fixedRng(0.2));
    assert.equal(missions.active.length, 3);
    assert.equal(missions.deck.length, 33);

    const firstCode = missions.active[0].card.code;
    missions = scoreMissionCard(missions, firstCode, 'ai', 2);
    assert.equal(missions.aiVp, 2);
    assert.equal(missions.active.length, 2);
    assert.equal(missions.discard.length, 1);

    missions = drawUpToThree(missions, fixedRng(0.5));
    assert.equal(missions.active.length, 3);
    assert.equal(missions.deck.length, 32);
  });

  it('odrzuca karte z opcjonalnym natychmiastowym dobraniem (mulligan R1)', () => {
    let missions = startMissionDeck(createInitialMissionState(true, false), fixedRng(0.1));
    const droppedCode = missions.active[0].card.code;
    missions = discardMissionCard(missions, droppedCode, true, fixedRng(0.3));
    assert.equal(missions.active.length, 3);
    assert.equal(missions.discard.length, 1);
    assert.equal(missions.discard[0].code, droppedCode);
  });

  it('losuje numer znacznika 1-6 dla karty 44 (Changing Priority)', () => {
    const card44 = MISSION_CARDS_DECK.find((c) => c.code === '44');
    assert.ok(card44);
    const state = drawUpToThree(
      {
        ...createInitialMissionState(true, false),
        deck: [card44],
      },
      fixedRng(0.5), // floor(0.5 * 6) + 1 = 4
    );
    assert.equal(state.active.length, 1);
    assert.equal(state.active[0].rolledObjective, 4);
  });

  it('pozwala recznie korygowac VP bez schodzenia ponizej 0', () => {
    let missions = createInitialMissionState(true, false);
    missions = adjustVp(missions, 'player', -5);
    assert.equal(missions.playerVp, 0);
    missions = adjustVp(missions, 'player', 3);
    assert.equal(missions.playerVp, 3);
  });
});
