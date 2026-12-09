import type {
  ActiveMissionCard,
  MissionCardDefinition,
  MissionDeckState,
  Rng,
} from './types.ts';

function makeSeizeCard(code: string, objectiveNumber: number): MissionCardDefinition {
  return {
    code,
    title: `SEIZE ${objectiveNumber}`,
    condition: {
      pl: `Kontroluj znacznik nr ${objectiveNumber}.`,
      en: `Control objective ${objectiveNumber}.`,
    },
    options: [{ label: { pl: '1 VP', en: '1 VP' }, vp: 1 }],
    category: 'seize',
    objectiveNumber,
    aiDirective: {
      pl: `Priorytet misji: przejmij Znacznik #${objectiveNumber}.`,
      en: `Mission priority: seize Objective #${objectiveNumber}.`,
    },
  };
}

function makeHoldCard(code: string, objectiveNumber: number): MissionCardDefinition {
  return {
    code,
    title: `HOLD ${objectiveNumber}`,
    condition: {
      pl: `Kontroluj znacznik nr ${objectiveNumber} na początku i na końcu tej samej rundy.`,
      en: `Control objective ${objectiveNumber} at the beginning and end of the same round.`,
    },
    options: [{ label: { pl: '2 VP', en: '2 VP' }, vp: 2 }],
    category: 'hold',
    objectiveNumber,
    aiDirective: {
      pl: `Priorytet misji: utrzymaj / odbij Znacznik #${objectiveNumber} (2 VP).`,
      en: `Mission priority: hold or contest Objective #${objectiveNumber} (2 VP).`,
    },
  };
}

export const MISSION_CARDS_DECK: readonly MissionCardDefinition[] = [
  // 11-16: Seize 1-6
  makeSeizeCard('11', 1),
  makeSeizeCard('12', 2),
  makeSeizeCard('13', 3),
  makeSeizeCard('14', 4),
  makeSeizeCard('15', 5),
  makeSeizeCard('16', 6),
  // 21-26: Seize 1-6 (second set in 36-card deck)
  makeSeizeCard('21', 1),
  makeSeizeCard('22', 2),
  makeSeizeCard('23', 3),
  makeSeizeCard('24', 4),
  makeSeizeCard('25', 5),
  makeSeizeCard('26', 6),
  // 31-36: Hold 1-6
  makeHoldCard('31', 1),
  makeHoldCard('32', 2),
  makeHoldCard('33', 3),
  makeHoldCard('34', 4),
  makeHoldCard('35', 5),
  makeHoldCard('36', 6),
  // 41-46: Positional & Objective
  {
    code: '41',
    title: 'MOVE OUT',
    condition: {
      pl: 'Brak własnych jednostek w swojej strefie rozstawienia.',
      en: 'Have no friendly units within your deployment zone.',
    },
    options: [{ label: { pl: '1 VP', en: '1 VP' }, vp: 1 }],
    category: 'position',
    aiDirective: {
      pl: 'Misja MOVE OUT: jednostki AI nadal w swojej strefie rozstawienia priorytetowo wychodzą do przodu.',
      en: 'MOVE OUT: AI units still inside their deployment zone prioritize advancing out of it.',
    },
  },
  {
    code: '42',
    title: 'INFILTRATE',
    condition: {
      pl: '≥1 własny unit w strefie rozstawienia wroga (1 VP) / ≥3 unity (2 VP).',
      en: '≥1 friendly unit in enemy deployment zone (1 VP) / ≥3 units (2 VP).',
    },
    options: [
      { label: { pl: '1 VP (≥1)', en: '1 VP (≥1)' }, vp: 1 },
      { label: { pl: '2 VP (≥3)', en: '2 VP (≥3)' }, vp: 2 },
    ],
    category: 'position',
    aiDirective: {
      pl: 'Misja INFILTRATE: Flankownicy i jednostki Fast/Flying prą w stronę strefy rozstawienia graczy.',
      en: 'INFILTRATE: Flankers and Fast/Flying units push toward the players’ deployment zone.',
    },
  },
  {
    code: '43',
    title: 'KEEP AT BAY',
    condition: {
      pl: '≥3 własne unity we własnej strefie rozstawienia i brak wrogów w tej strefie (nie punktowane w R1).',
      en: '≥3 friendly units in your deployment zone whilst no enemy units are inside (cannot be scored R1).',
    },
    options: [{ label: { pl: '1 VP', en: '1 VP' }, vp: 1 }],
    category: 'position',
    aiDirective: {
      pl: 'Misja KEEP AT BAY: jeśli gracz zbliża się do strefy rozstawienia AI, priorytetowo go wypchnij/zniszcz.',
      en: 'KEEP AT BAY: prioritize pushing back or destroying enemies approaching the AI deployment zone.',
    },
  },
  {
    code: '44',
    title: 'CHANGING PRIORITY',
    condition: {
      pl: 'Kontroluj wylosowany (D6) znacznik (1 VP) / po odebraniu go wrogowi w tej rundzie (2 VP).',
      en: 'Control the rolled (D6) objective (1 VP) / after it was controlled by the enemy at start of round (2 VP).',
    },
    options: [
      { label: { pl: '1 VP', en: '1 VP' }, vp: 1 },
      { label: { pl: '2 VP (odbity)', en: '2 VP (stolen)' }, vp: 2 },
    ],
    category: 'seize',
    aiDirective: {
      pl: 'Priorytet misji: przejmij wylosowany znacznik CHANGING PRIORITY.',
      en: 'Mission priority: seize the rolled CHANGING PRIORITY objective.',
    },
  },
  {
    code: '45',
    title: 'TACTICAL PRECISION',
    condition: {
      pl: 'Kontroluj dowolne 3 znaczniki.',
      en: 'Control any three objectives.',
    },
    options: [{ label: { pl: '2 VP', en: '2 VP' }, vp: 2 }],
    category: 'seize',
    aiDirective: {
      pl: 'Misja TACTICAL PRECISION: rozprosz siły po strefach, aby kontrolować 3 różne znaczniki.',
      en: 'TACTICAL PRECISION: spread forces across zones to control 3 different objectives.',
    },
  },
  {
    code: '46',
    title: 'TACTICAL PERFECTION',
    condition: {
      pl: 'Kontroluj wszystkie znaczniki.',
      en: 'Control all objectives.',
    },
    options: [{ label: { pl: '5 VP', en: '5 VP' }, vp: 5 }],
    category: 'seize',
    aiDirective: {
      pl: 'Misja TACTICAL PERFECTION: parcie na każdy niekontrolowany znacznik na stole.',
      en: 'TACTICAL PERFECTION: push onto every uncontrolled objective on the table.',
    },
  },
  // 51-56: Combat & Utility
  {
    code: '51',
    title: 'FIRE AT WILL',
    condition: {
      pl: 'Zniszcz 1 unit wroga strzelaniem (1 VP) / ≥3 unity strzelaniem (2 VP).',
      en: 'Destroy 1 enemy unit by shooting (1 VP) / ≥3 units by shooting (2 VP).',
    },
    options: [
      { label: { pl: '1 VP (1)', en: '1 VP (1)' }, vp: 1 },
      { label: { pl: '2 VP (≥3)', en: '2 VP (≥3)' }, vp: 2 },
    ],
    category: 'combat',
    aiDirective: {
      pl: 'Misja FIRE AT WILL: preferuj strzelanie (Advance/Hold + Shoot) i dobijaj osłabione oddziały.',
      en: 'FIRE AT WILL: prefer shooting (Advance/Hold + Shoot) and finish off weakened enemy units.',
    },
  },
  {
    code: '52',
    title: 'IN THE TRENCHES',
    condition: {
      pl: 'Zniszcz 1 unit wroga w walce wręcz (1 VP) / ≥3 unity w walce wręcz (2 VP).',
      en: 'Destroy 1 enemy unit in melee (1 VP) / ≥3 units in melee (2 VP).',
    },
    options: [
      { label: { pl: '1 VP (1)', en: '1 VP (1)' }, vp: 1 },
      { label: { pl: '2 VP (≥3)', en: '2 VP (≥3)' }, vp: 2 },
    ],
    category: 'combat',
    aiDirective: {
      pl: 'Misja IN THE TRENCHES: jeśli szarża jest możliwa, preferuj Charge nad strzelaniem.',
      en: 'IN THE TRENCHES: when a charge is possible, prefer Charge over shooting.',
    },
  },
  {
    code: '53',
    title: 'LAY THEM LOW',
    condition: {
      pl: 'Zniszcz 1 unit (1 VP) / ≥3 unity (2 VP) / ≥6 unitów (5 VP).',
      en: 'Destroy 1 enemy unit (1 VP) / ≥3 units (2 VP) / ≥6 units (5 VP).',
    },
    options: [
      { label: { pl: '1 VP (1)', en: '1 VP (1)' }, vp: 1 },
      { label: { pl: '2 VP (≥3)', en: '2 VP (≥3)' }, vp: 2 },
      { label: { pl: '5 VP (≥6)', en: '5 VP (≥6)' }, vp: 5 },
    ],
    category: 'combat',
    aiDirective: {
      pl: 'Misja LAY THEM LOW: skup ogień na osłabionych lub łatwych do wyeliminowania jednostkach.',
      en: 'LAY THEM LOW: focus fire on weakened or easily eliminated enemy units.',
    },
  },
  {
    code: '54',
    title: 'OUTMANEUVER',
    condition: {
      pl: 'Brak wrogich jednostek w promieniu 6" od środka stołu (1 VP) / w promieniu 12" (2 VP).',
      en: 'No enemy units within 6" of the table centre (1 VP) / within 12" (2 VP).',
    },
    options: [
      { label: { pl: '1 VP (6")', en: '1 VP (6")' }, vp: 1 },
      { label: { pl: '2 VP (12")', en: '2 VP (12")' }, vp: 2 },
    ],
    category: 'position',
    aiDirective: {
      pl: 'Misja OUTMANEUVER: priorytetowo eliminuj jednostki graczy znajdujące się w centrum stołu.',
      en: 'OUTMANEUVER: prioritize clearing player units near the center of the table.',
    },
    aiTargetOverride: {
      pl: 'Jednostka gracza najbliżej środka stołu (w promieniu 12").',
      en: 'Player unit closest to the table center (within 12").',
    },
  },
  {
    code: '55',
    title: 'INTIMIDATE',
    condition: {
      pl: '1 unit wroga nie zdaje testu morale (1 VP) / ≥3 unity (2 VP).',
      en: '1 enemy unit fails a morale test (1 VP) / ≥3 units fail morale (2 VP).',
    },
    options: [
      { label: { pl: '1 VP (1)', en: '1 VP (1)' }, vp: 1 },
      { label: { pl: '2 VP (≥3)', en: '2 VP (≥3)' }, vp: 2 },
    ],
    category: 'combat',
    aiDirective: {
      pl: 'Misja INTIMIDATE: atakuj oddziały bliskie połowy stanów osobowych, aby wymusić test morale.',
      en: 'INTIMIDATE: target units close to half-strength to force morale tests.',
    },
  },
  {
    code: '56',
    title: 'ATTUNEMENT',
    condition: {
      pl: 'Rzuć pomyślnie 1 zaklęcie (1 VP) / ≥3 zaklęcia (2 VP).',
      en: 'Successfully cast 1 spell (1 VP) / ≥3 spells (2 VP).',
    },
    options: [
      { label: { pl: '1 VP (1)', en: '1 VP (1)' }, vp: 1 },
      { label: { pl: '2 VP (≥3)', en: '2 VP (≥3)' }, vp: 2 },
    ],
    category: 'combat',
    aiDirective: {
      pl: 'Misja ATTUNEMENT: jednostki z Casterem zawsze szukają zasięgu do rzucenia zaklęcia.',
      en: 'ATTUNEMENT: Caster units always move into range to cast a valid spell.',
    },
  },
  // 61-66: Assassination & Priority Targets
  {
    code: '61',
    title: 'DECAPITATE',
    condition: {
      pl: 'W tej lub poprzedniej rundzie zniszcz najdroższego Bohatera (Hero) wroga.',
      en: 'In this or any previous round, destroy the enemy Hero with the highest cost.',
    },
    options: [{ label: { pl: '2 VP', en: '2 VP' }, vp: 2 }],
    category: 'assassinate',
    aiDirective: {
      pl: 'Misja DECAPITATE: priorytet celu — najdroższy Bohater (Hero) graczy!',
      en: 'DECAPITATE: priority target — highest-cost player Hero!',
    },
    aiTargetOverride: {
      pl: 'Najdroższy Bohater (Hero) graczy w zasięgu.',
      en: 'Highest-cost player Hero in range.',
    },
  },
  {
    code: '62',
    title: 'PURITY',
    condition: {
      pl: 'Zniszcz 1 wrogi model z zasadą Caster.',
      en: 'Destroy 1 enemy model with the Caster rule.',
    },
    options: [{ label: { pl: '1 VP', en: '1 VP' }, vp: 1 }],
    category: 'assassinate',
    aiDirective: {
      pl: 'Misja PURITY: priorytet celu — wrogi Caster!',
      en: 'PURITY: priority target — enemy Caster!',
    },
    aiTargetOverride: {
      pl: 'Model gracza z zasadą Caster w zasięgu.',
      en: 'Player model with Caster in range.',
    },
  },
  {
    code: '63',
    title: 'BRING THEM DOWN',
    condition: {
      pl: 'Zniszcz 1 wrogi unit z zasadą Flying.',
      en: 'Destroy 1 enemy unit with the Flying rule.',
    },
    options: [{ label: { pl: '1 VP', en: '1 VP' }, vp: 1 }],
    category: 'assassinate',
    aiDirective: {
      pl: 'Misja BRING THEM DOWN: priorytet celu — wroga jednostka z Flying!',
      en: 'BRING THEM DOWN: priority target — enemy Flying unit!',
    },
    aiTargetOverride: {
      pl: 'Jednostka gracza z zasadą Flying w zasięgu.',
      en: 'Player unit with Flying in range.',
    },
  },
  {
    code: '64',
    title: 'ASSASSINATE',
    condition: {
      pl: 'Zniszcz 1 wrogiego Bohatera (1 VP) / ≥2 Bohaterów (2 VP).',
      en: 'Destroy 1 enemy Hero (1 VP) / ≥2 enemy Heroes (2 VP).',
    },
    options: [
      { label: { pl: '1 VP (1 Hero)', en: '1 VP (1 Hero)' }, vp: 1 },
      { label: { pl: '2 VP (≥2)', en: '2 VP (≥2)' }, vp: 2 },
    ],
    category: 'assassinate',
    aiDirective: {
      pl: 'Misja ASSASSINATE: priorytet celu — wrogi Bohater (Hero)!',
      en: 'ASSASSINATE: priority target — enemy Hero!',
    },
    aiTargetOverride: {
      pl: 'Model gracza z zasadą Hero w zasięgu.',
      en: 'Player model with Hero in range.',
    },
  },
  {
    code: '65',
    title: 'GIANT SLAYER',
    condition: {
      pl: 'Zniszcz 1 model z Tough(9)+ (1 VP) / z Tough(18)+ (2 VP).',
      en: 'Destroy 1 enemy model with Tough(9)+ (1 VP) / Tough(18)+ (2 VP).',
    },
    options: [
      { label: { pl: '1 VP (Tough 9+)', en: '1 VP (Tough 9+)' }, vp: 1 },
      { label: { pl: '2 VP (Tough 18+)', en: '2 VP (Tough 18+)' }, vp: 2 },
    ],
    category: 'assassinate',
    aiDirective: {
      pl: 'Misja GIANT SLAYER: priorytet celu — model z Tough(9)+!',
      en: 'GIANT SLAYER: priority target — model with Tough(9)+!',
    },
    aiTargetOverride: {
      pl: 'Model gracza z Tough(9)+ w zasięgu.',
      en: 'Player model with Tough(9)+ in range.',
    },
  },
  {
    code: '66',
    title: 'SHOW NO MERCY',
    condition: {
      pl: 'Wygraj walkę wręcz różnicą ≥3 ran (1 VP) / różnicą ≥6 ran (2 VP).',
      en: 'Win a melee by 3+ wounds (1 VP) / by 6+ wounds (2 VP).',
    },
    options: [
      { label: { pl: '1 VP (3+ ran)', en: '1 VP (3+ wounds)' }, vp: 1 },
      { label: { pl: '2 VP (6+ ran)', en: '2 VP (6+ wounds)' }, vp: 2 },
    ],
    category: 'combat',
    aiDirective: {
      pl: 'Misja SHOW NO MERCY: jednostki melee szarżują w słabsze/mniejsze oddziały, by wygrać dużą przewagą ran.',
      en: 'SHOW NO MERCY: melee units charge weaker/smaller squads to win melee by a wide margin.',
    },
  },
];

function shuffleCards(cards: readonly MissionCardDefinition[], rng: Rng): MissionCardDefinition[] {
  const copy = [...cards];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const raw = rng();
    const clamped = Number.isFinite(raw) ? Math.min(Math.max(raw, 0), 0.999999999) : 0;
    const j = Math.floor(clamped * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function rollD6(rng: Rng): number {
  const raw = rng();
  const clamped = Number.isFinite(raw) ? Math.min(Math.max(raw, 0), 0.999999999) : 0;
  return Math.floor(clamped * 6) + 1;
}

function activateCard(card: MissionCardDefinition, rng: Rng): ActiveMissionCard {
  if (card.code === '44') {
    return { card, rolledObjective: rollD6(rng) };
  }
  return { card };
}

export function createInitialMissionState(
  enabled = true,
  challengeBonusesEnabled = false,
): MissionDeckState {
  return {
    enabled,
    challengeBonusesEnabled,
    deck: [],
    active: [],
    discard: [],
    playerVp: 0,
    aiVp: 0,
  };
}

export function startMissionDeck(
  missionState: MissionDeckState,
  rng: Rng = Math.random,
): MissionDeckState {
  if (!missionState.enabled) {
    return {
      ...missionState,
      deck: [],
      active: [],
      discard: [],
      playerVp: 0,
      aiVp: 0,
    };
  }

  const shuffled = shuffleCards(MISSION_CARDS_DECK, rng);
  return drawUpToThree(
    {
      ...missionState,
      deck: shuffled,
      active: [],
      discard: [],
      playerVp: 0,
      aiVp: 0,
    },
    rng,
  );
}

export function drawUpToThree(
  missionState: MissionDeckState,
  rng: Rng = Math.random,
): MissionDeckState {
  if (!missionState.enabled) {
    return missionState;
  }

  let deck = [...missionState.deck];
  const active = [...missionState.active];
  let discard = [...missionState.discard];

  while (active.length < 3) {
    if (deck.length === 0) {
      if (discard.length === 0) {
        break;
      }
      deck = shuffleCards(discard, rng);
      discard = [];
    }
    const nextCard = deck.shift();
    if (!nextCard) {
      break;
    }
    active.push(activateCard(nextCard, rng));
  }

  return {
    ...missionState,
    deck,
    active,
    discard,
  };
}

export function scoreMissionCard(
  missionState: MissionDeckState,
  cardCode: string,
  winner: 'player' | 'ai',
  vp: number,
): MissionDeckState {
  const index = missionState.active.findIndex((item) => item.card.code === cardCode);
  if (index === -1) {
    return missionState;
  }

  const [scored] = missionState.active.slice(index, index + 1);
  const nextActive = missionState.active.filter((_, idx) => idx !== index);

  return {
    ...missionState,
    active: nextActive,
    discard: [...missionState.discard, scored.card],
    playerVp: winner === 'player' ? missionState.playerVp + vp : missionState.playerVp,
    aiVp: winner === 'ai' ? missionState.aiVp + vp : missionState.aiVp,
  };
}

export function discardMissionCard(
  missionState: MissionDeckState,
  cardCode: string,
  autoRefill = false,
  rng: Rng = Math.random,
): MissionDeckState {
  const index = missionState.active.findIndex((item) => item.card.code === cardCode);
  if (index === -1) {
    return missionState;
  }

  const [removed] = missionState.active.slice(index, index + 1);
  const nextState: MissionDeckState = {
    ...missionState,
    active: missionState.active.filter((_, idx) => idx !== index),
    discard: [...missionState.discard, removed.card],
  };

  return autoRefill ? drawUpToThree(nextState, rng) : nextState;
}

export function adjustVp(
  missionState: MissionDeckState,
  side: 'player' | 'ai',
  delta: number,
): MissionDeckState {
  return {
    ...missionState,
    playerVp: side === 'player' ? Math.max(0, missionState.playerVp + delta) : missionState.playerVp,
    aiVp: side === 'ai' ? Math.max(0, missionState.aiVp + delta) : missionState.aiVp,
  };
}
