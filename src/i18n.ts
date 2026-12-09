import type {
  ActivityState,
  Language,
  MoraleState,
  TacticalRole,
  ZoneId,
} from './types.ts';

export const ZONE_LABELS_I18N: Record<Language, Record<ZoneId, string>> = {
  pl: {
    left: 'Strefa Lewa',
    center: 'Strefa Środek',
    right: 'Strefa Prawa',
  },
  en: {
    left: 'Left Zone',
    center: 'Center Zone',
    right: 'Right Zone',
  },
};

export const ACTIVITY_LABELS_I18N: Record<Language, Record<ActivityState, string>> = {
  pl: {
    ready: 'Do aktywacji',
    active: 'Aktywny',
    activated: 'Aktywowany',
    destroyed: 'Zniszczony',
  },
  en: {
    ready: 'Ready',
    active: 'Active',
    activated: 'Activated',
    destroyed: 'Destroyed',
  },
};

export const MORALE_LABELS_I18N: Record<Language, Record<MoraleState, string>> = {
  pl: {
    normal: 'Normal',
    shaken: 'Shaken',
  },
  en: {
    normal: 'Normal',
    shaken: 'Shaken',
  },
};

export const ROLE_LABELS_I18N: Record<Language, Record<TacticalRole, string>> = {
  pl: {
    fire_support: 'Wsparcie / Snajper',
    assault: 'Szturmowiec (Melee)',
    flanker: 'Flankownik (Mobilny)',
    heavy: 'Ciężki / Taran',
    objective: 'Zdobywca (Piechota)',
    transport: 'Transport',
  },
  en: {
    fire_support: 'Fire Support / Sniper',
    assault: 'Assault (Melee)',
    flanker: 'Flanker (Mobile)',
    heavy: 'Heavy / Bruiser',
    objective: 'Objective Holder',
    transport: 'Transport',
  },
};

export function getZoneLabel(zone: ZoneId, lang: Language): string {
  return ZONE_LABELS_I18N[lang][zone];
}

export function getActivityLabel(activity: ActivityState, lang: Language): string {
  return ACTIVITY_LABELS_I18N[lang][activity];
}

export function getMoraleLabel(morale: MoraleState, lang: Language): string {
  return MORALE_LABELS_I18N[lang][morale];
}

export function getRoleLabel(role: TacticalRole, lang: Language): string {
  return ROLE_LABELS_I18N[lang][role];
}

export interface UiDictionary {
  subtitleDefault: string;
  steps: { import: string; verify: string; deploy: string; play: string };
  languageLabel: string;
  importTitle: string;
  importHelper: string;
  loadSample: string;
  clear: string;
  parseRoster: string;
  verifyTitle: string;
  verifyHelper: string;
  recognizedWithExpected: (found: number, expected: number) => string;
  recognizedOnly: (found: number) => string;
  emptyUnitList: string;
  unitNamePlaceholder: string;
  weaponsPlaceholder: string;
  joinedSquadTitle: (count: number) => string;
  roleAriaLabel: string;
  deleteBtn: string;
  emptyTransportOption: string;
  modelsShort: string;
  transportPassengerLabel: (capacity: number) => string;
  inTransportBadge: (carrier: string) => string;
  newUnitNamePlaceholder: string;
  newUnitWeaponsPlaceholder: string;
  addUnitBtn: string;
  backToImport: string;
  acceptAndDeploy: string;
  specialRulesSummary: string;
  insideTransport: (names: string) => string;
  emptyTransportStatus: (capacity: number) => string;
  embarkedInStatus: (carrier: string) => string;
  disembarkBtn: string;
  noUnitsInZone: string;
  movesWithTransport: string;
  moveZoneLabel: string;
  moveLeftTitle: string;
  moveRightTitle: string;
  unitsCount: (count: number) => string;
  backToVerify: string;
  rerollDeploy: string;
  totalUnits: string;
  startGame: string;
  missionsToggleLabel: string;
  challengeToggleLabel: string;
  missionsPanelTitle: string;
  deckCount: (count: number) => string;
  playersLabel: string;
  aiLabel: string;
  refillMissionsBtn: string;
  noActiveMissions: string;
  rolledObjectiveLabel: (num: number) => string;
  playerScoreBtn: (vp: number) => string;
  aiScoreBtn: (vp: number) => string;
  mulliganBtn: string;
  discardBtn: string;
  allAiDestroyed: string;
  activeAiUnitHeader: (zone: string) => string;
  poolShaken: string;
  endgameBadge: string;
  lastUnitInRound: string;
  roleBadgePrefix: string;
  moveAndActionTitle: (roleLabel: string) => string;
  targetAndMissionsTitle: string;
  unitRulesPrefix: string;
  activeMissionsPrefix: string;
  roundDoneBanner: (round: number) => string;
  roundReadyBanner: (round: number) => string;
  activityAriaLabel: string;
  moraleToggleTitle: string;
  restoreUnit: string;
  destroyUnit: string;
  restoreUnitTitle: string;
  destroyUnitTitle: string;
  zoneHeaderStats: (ready: number, alive: number) => string;
  roundLabel: (round: number) => string;
  readyCounter: string;
  aliveCounter: string;
  drawAiBtn: string;
  endRoundBtn: string;
  newGameBtn: string;
  confirmReset: string;
  transportDestroyedAlert: (transportName: string, passengerNames: string) => string;
  parseEmptyFallback: string;
  undoBtn: string;
  ambushReserveTitle: string;
  ambushReserveHelper: string;
  deployAmbushBtn: string;
  ambushDeployedBanner: (entries: string) => string;
  doctrineToggleLabel: string;
  doctrineBannerLabel: string;
  rerollDoctrineBtn: string;
  objectivesSetupTitle: string;
  objectivesFixedHelper: string;
  objectivesPlayTitle: string;
  objectivesPlayHint: string;
  objectiveOwners: Record<'neutral' | 'ai' | 'player', string>;
  rollCasterSpellBtn: (level: number) => string;
  casterRollResultText: (d3: number, level: number, total: number) => string;
  limitedUsedLabel: string;
  limitedCheckboxTitle: string;
}

export const UI_TEXT: Record<Language, UiDictionary> = {
  pl: {
    subtitleDefault: 'One Page Rules — taktyczny kontroler AI (tryb Co-Op)',
    steps: {
      import: '1. Import',
      verify: '2. Weryfikacja',
      deploy: '3. Rozstawienie',
      play: '4. Rozgrywka',
    },
    languageLabel: 'Język aplikacji / Language:',
    importTitle: 'Import rozpiski z ArmyForge',
    importHelper:
      'Wklej tekstowy eksport rozpiski z ArmyForge (GF lub GFF). Obsługiwane są nagłówki [N Units], mnożniki (np. 3x), bohaterowie dołączeni przez | Joined to: oraz automatyczne przypisanie ról taktycznych i transportów.',
    loadSample: 'Wklej przykład',
    clear: 'Wyczyść',
    parseRoster: 'Wczytaj rozpiskę →',
    verifyTitle: 'Weryfikacja rozpiski i ról taktycznych AI',
    verifyHelper:
      'Sprawdź rozpoznane jednostki, popraw nazwy/uzbrojenie, zmień rolę taktyczną lub przypisz pasażera do Transportu.',
    recognizedWithExpected: (found, expected) =>
      `Rozpoznano <strong>${found}</strong> z <strong>${expected}</strong> unitów z nagłówka.`,
    recognizedOnly: (found) => `Rozpoznano <strong>${found}</strong> unitów.`,
    emptyUnitList: 'Lista unitów jest pusta. Dodaj przynajmniej jeden unit poniżej.',
    unitNamePlaceholder: 'Nazwa unitu',
    weaponsPlaceholder: 'Uzbrojenie (opcjonalnie)',
    joinedSquadTitle: (count) => `Połączony oddział (${count} profile)`,
    roleAriaLabel: 'Rola taktyczna',
    deleteBtn: 'Usuń',
    emptyTransportOption: '— Pusty transport —',
    modelsShort: 'mod.',
    transportPassengerLabel: (cap) => `🚛 Transport(${cap}) — Pasażer:`,
    inTransportBadge: (carrier) => `🚛 W transporcie: ${carrier}`,
    newUnitNamePlaceholder: 'Nazwa nowego unitu (np. Scout Squad)',
    newUnitWeaponsPlaceholder: 'Uzbrojenie / notatka (opcjonalnie)',
    addUnitBtn: '+ Dodaj unit',
    backToImport: '← Wróć do importu',
    acceptAndDeploy: 'Akceptuj i rozstaw losowo →',
    specialRulesSummary: 'Zasady specjalne',
    insideTransport: (names) => `🚛 W środku: <strong>${names}</strong>`,
    emptyTransportStatus: (cap) => `🚛 Transport(${cap}): pusty`,
    embarkedInStatus: (carrier) => `🚛 W transporcie: <strong>${carrier}</strong>`,
    disembarkBtn: '⬇ Wyładuj',
    noUnitsInZone: 'Brak jednostek w tej strefie',
    movesWithTransport: 'Porusza się z transportem',
    moveZoneLabel: 'Przenieś strefę:',
    moveLeftTitle: 'Przenieś w lewo',
    moveRightTitle: 'Przenieś w prawo',
    unitsCount: (count) => `${count} unitów`,
    backToVerify: '← Wróć do edycji',
    rerollDeploy: '🎲 Przelosuj rozstawienie',
    totalUnits: 'Łącznie unitów:',
    startGame: 'Start rozgrywki →',
    missionsToggleLabel: 'Mission Cards: Total Domination (wspólna talia 36 kart, 3 aktywne karty + VP)',
    challengeToggleLabel: 'Challenge Bonuses (przypomnienie +1 Hit / +1 Defense gdy AI remisuje lub przegrywa VP)',
    missionsPanelTitle: 'Mission Cards (Total Domination)',
    deckCount: (count) => `Talia: ${count}`,
    playersLabel: 'Gracze:',
    aiLabel: 'AI:',
    refillMissionsBtn: 'Dobierz do 3',
    noActiveMissions: 'Brak aktywnych kart — kliknij „Dobierz do 3” lub zakończ rundę.',
    rolledObjectiveLabel: (num) => `🎲 Wylosowany znacznik (D6): #${num}`,
    playerScoreBtn: (vp) => `Gracz +${vp}`,
    aiScoreBtn: (vp) => `AI +${vp}`,
    mulliganBtn: 'Wymień (R1)',
    discardBtn: 'Odrzuć',
    allAiDestroyed: '<strong>Koniec bitwy:</strong> Wszystkie jednostki AI zostały zniszczone.',
    activeAiUnitHeader: (zone) => `Aktywna jednostka AI • ${zone}`,
    poolShaken: 'Pula: Shaken',
    endgameBadge: 'FINAŁ (Runda 4+)',
    lastUnitInRound: 'Ostatni unit w tej rundzie',
    roleBadgePrefix: 'Rola:',
    moveAndActionTitle: (roleLabel) => `Ruch i Akcja (${roleLabel})`,
    targetAndMissionsTitle: 'Priorytet celu i Misje',
    unitRulesPrefix: 'Zasady unitu:',
    activeMissionsPrefix: 'Aktywne Mission Cards:',
    roundDoneBanner: (round) =>
      `Wszystkie niezniszczone jednostki AI zostały aktywowane w <strong>Rundzie ${round}</strong>. Podlicz karty misji i kliknij <strong>Zakończ rundę</strong>.`,
    roundReadyBanner: (round) =>
      `<strong>Runda ${round}:</strong> Gdy przyjdzie kolej AI, kliknij <strong>Losuj aktywację AI</strong> — aplikacja wskaże jednostkę i gotowy plan jej ruchu.`,
    activityAriaLabel: 'Stan aktywności',
    moraleToggleTitle: 'Przełącz stan morale (Normal / Shaken)',
    restoreUnit: '↺ Przywróć',
    destroyUnit: 'Zniszcz',
    restoreUnitTitle: 'Przywróć unit do gry',
    destroyUnitTitle: 'Oznacz jako zniszczony',
    zoneHeaderStats: (ready, alive) => `Do akt.: ${ready} / Żywe: ${alive}`,
    roundLabel: (round) => `Runda ${round}`,
    readyCounter: 'Do aktywacji:',
    aliveCounter: 'Żywe:',
    drawAiBtn: '🎲 Losuj aktywację AI',
    endRoundBtn: 'Zakończ rundę →',
    newGameBtn: 'Nowa gra',
    confirmReset: 'Rozpocząć nową grę? Bieżący stan rozgrywki zostanie utracony.',
    transportDestroyedAlert: (transportName, passengerNames) =>
      `Transport ${transportName} został zniszczony z pasażerem (${passengerNames}) w środku! Wyładuj modele w 6", wykonaj test Dangerous Terrain (OPR) i oznacz oddział jako Shaken.`,
    parseEmptyFallback: 'Nie udało się rozpoznać żadnych unitów.',
    undoBtn: '↶ Cofnij',
    ambushReserveTitle: 'Rezerwa (Ambush — wchodzi na starcie Rundy 2)',
    ambushReserveHelper:
      'Zgodnie z OPR AI jednostki z Ambush pomijają losowanie w 1. rundzie i wchodzą na planszę na początku 2. rundy (>9" od wrogów).',
    deployAmbushBtn: '⬇ Wystaw teraz',
    ambushDeployedBanner: (entries) =>
      `Runda 2 — Wejście rezerw Ambush (>9" od wrogów): ${entries}.`,
    doctrineToggleLabel: 'Doktryna Rundy (losowa postawa taktyczna AI na każdą rundę)',
    doctrineBannerLabel: 'Doktryna Rundy AI',
    rerollDoctrineBtn: '🎲 Przelosuj',
    objectivesSetupTitle: 'Stały układ znaczników (1–6) względem 3 stref AI',
    objectivesFixedHelper:
      'Górny rząd (bliżej AI): #1 Lewa, #2 Środek, #3 Prawa • Dolny rząd (bliżej Graczy): #4 Lewa, #5 Środek, #6 Prawa.',
    objectivesPlayTitle: 'Kontrola znaczników na stole (1–6)',
    objectivesPlayHint: 'Kliknij znacznik, aby zmienić właściciela (Neutralny → AI → Gracze) — AI dostosuje ruch!',
    objectiveOwners: { neutral: 'Neutralny', ai: 'AI', player: 'Gracze' },
    rollCasterSpellBtn: (level) => `🎲 Losuj czar (D3+${level})`,
    casterRollResultText: (d3, level, total) =>
      `Wylosowano czar #${total} (D3=${d3} + Caster ${level}). Jeśli brak celu/tokenów — przejdź do kolejnego czaru z listy.`,
    limitedUsedLabel: 'Użyta',
    limitedCheckboxTitle: 'Oznacz broń Limited jako zużytą w tej bitwie',
  },
  en: {
    subtitleDefault: 'One Page Rules — Tactical AI Controller (Co-Op Mode)',
    steps: {
      import: '1. Import',
      verify: '2. Verify',
      deploy: '3. Deployment',
      play: '4. Play',
    },
    languageLabel: 'Language / Język:',
    importTitle: 'Import ArmyForge Roster',
    importHelper:
      'Paste a text roster exported from ArmyForge (GF or GFF). Supports [N Units] headers, multipliers (e.g. 3x), heroes attached via | Joined to:, and automatic tactical role & transport assignment.',
    loadSample: 'Load Sample',
    clear: 'Clear',
    parseRoster: 'Parse Roster →',
    verifyTitle: 'Verify Roster & AI Tactical Roles',
    verifyHelper:
      'Review parsed units, edit names/weapons, adjust tactical roles, or assign passengers to Transports.',
    recognizedWithExpected: (found, expected) =>
      `Parsed <strong>${found}</strong> of <strong>${expected}</strong> units from header.`,
    recognizedOnly: (found) => `Parsed <strong>${found}</strong> units.`,
    emptyUnitList: 'Unit list is empty. Add at least one unit below.',
    unitNamePlaceholder: 'Unit name',
    weaponsPlaceholder: 'Weapons (optional)',
    joinedSquadTitle: (count) => `Joined unit (${count} profiles)`,
    roleAriaLabel: 'Tactical role',
    deleteBtn: 'Delete',
    emptyTransportOption: '— Empty transport —',
    modelsShort: 'mod.',
    transportPassengerLabel: (cap) => `🚛 Transport(${cap}) — Passenger:`,
    inTransportBadge: (carrier) => `🚛 Embarked in: ${carrier}`,
    newUnitNamePlaceholder: 'New unit name (e.g. Scout Squad)',
    newUnitWeaponsPlaceholder: 'Weapons / note (optional)',
    addUnitBtn: '+ Add Unit',
    backToImport: '← Back to Import',
    acceptAndDeploy: 'Accept & Deploy Randomly →',
    specialRulesSummary: 'Special Rules',
    insideTransport: (names) => `🚛 Carrying: <strong>${names}</strong>`,
    emptyTransportStatus: (cap) => `🚛 Transport(${cap}): empty`,
    embarkedInStatus: (carrier) => `🚛 Embarked in: <strong>${carrier}</strong>`,
    disembarkBtn: '⬇ Disembark',
    noUnitsInZone: 'No units in this zone',
    movesWithTransport: 'Moves with transport',
    moveZoneLabel: 'Move zone:',
    moveLeftTitle: 'Move left',
    moveRightTitle: 'Move right',
    unitsCount: (count) => `${count} ${count === 1 ? 'unit' : 'units'}`,
    backToVerify: '← Back to Verify',
    rerollDeploy: '🎲 Re-roll Deployment',
    totalUnits: 'Total units:',
    startGame: 'Start Game →',
    missionsToggleLabel: 'Mission Cards: Total Domination (shared 36-card deck, 3 active cards + VP)',
    challengeToggleLabel: 'Challenge Bonuses (+1 Hit / +1 Defense reminder when AI is tied or losing on VP)',
    missionsPanelTitle: 'Mission Cards (Total Domination)',
    deckCount: (count) => `Deck: ${count}`,
    playersLabel: 'Players:',
    aiLabel: 'AI:',
    refillMissionsBtn: 'Draw to 3',
    noActiveMissions: 'No active cards — click "Draw to 3" or end the round.',
    rolledObjectiveLabel: (num) => `🎲 Rolled Objective (D6): #${num}`,
    playerScoreBtn: (vp) => `Player +${vp}`,
    aiScoreBtn: (vp) => `AI +${vp}`,
    mulliganBtn: 'Swap (R1)',
    discardBtn: 'Discard',
    allAiDestroyed: '<strong>Battle Over:</strong> All AI units have been destroyed.',
    activeAiUnitHeader: (zone) => `Active AI Unit • ${zone}`,
    poolShaken: 'Pool: Shaken',
    endgameBadge: 'ENDGAME (Round 4+)',
    lastUnitInRound: 'Last unit this round',
    roleBadgePrefix: 'Role:',
    moveAndActionTitle: (roleLabel) => `Movement & Action (${roleLabel})`,
    targetAndMissionsTitle: 'Target Priority & Missions',
    unitRulesPrefix: 'Unit rules:',
    activeMissionsPrefix: 'Active Mission Cards:',
    roundDoneBanner: (round) =>
      `All living AI units have activated in <strong>Round ${round}</strong>. Score mission cards and click <strong>End Round</strong>.`,
    roundReadyBanner: (round) =>
      `<strong>Round ${round}:</strong> When it is the AI's turn, click <strong>Draw AI Activation</strong> to select a unit and view its tactical plan.`,
    activityAriaLabel: 'Activity state',
    moraleToggleTitle: 'Toggle morale state (Normal / Shaken)',
    restoreUnit: '↺ Restore',
    destroyUnit: 'Destroy',
    restoreUnitTitle: 'Restore unit to play',
    destroyUnitTitle: 'Mark as destroyed',
    zoneHeaderStats: (ready, alive) => `Ready: ${ready} / Alive: ${alive}`,
    roundLabel: (round) => `Round ${round}`,
    readyCounter: 'Ready:',
    aliveCounter: 'Alive:',
    drawAiBtn: '🎲 Draw AI Activation',
    endRoundBtn: 'End Round →',
    newGameBtn: 'New Game',
    confirmReset: 'Start a new game? Current game state will be lost.',
    transportDestroyedAlert: (transportName, passengerNames) =>
      `Transport ${transportName} was destroyed with passenger (${passengerNames}) inside! Place models within 6", roll Dangerous Terrain test (OPR), and mark the unit as Shaken.`,
    parseEmptyFallback: 'Could not recognize any units.',
    undoBtn: '↶ Undo',
    ambushReserveTitle: 'Ambush Reserve (deploys at start of Round 2)',
    ambushReserveHelper:
      'Per OPR AI rules, Ambush units stay in reserve during Round 1 and deploy at the start of Round 2 (>9" from enemies).',
    deployAmbushBtn: '⬇ Deploy Now',
    ambushDeployedBanner: (entries) =>
      `Round 2 — Ambush Reserves Deployed (>9" from enemies): ${entries}.`,
    doctrineToggleLabel: 'Round Doctrine (random AI tactical stance each round)',
    doctrineBannerLabel: 'AI Round Doctrine',
    rerollDoctrineBtn: '🎲 Re-roll',
    objectivesSetupTitle: 'Fixed Objectives Layout (1–6) aligned with 3 AI Zones',
    objectivesFixedHelper:
      'Top row (AI side): #1 Left, #2 Center, #3 Right • Bottom row (Players side): #4 Left, #5 Center, #6 Right.',
    objectivesPlayTitle: 'Table Objectives Control (1–6)',
    objectivesPlayHint: 'Click an objective to cycle owner (Neutral → AI → Players) — AI movement adapts live!',
    objectiveOwners: { neutral: 'Neutral', ai: 'AI', player: 'Players' },
    rollCasterSpellBtn: (level) => `🎲 Roll Spell (D3+${level})`,
    casterRollResultText: (d3, level, total) =>
      `Rolled Spell #${total} (D3=${d3} + Caster ${level}). If no valid target or tokens, cycle to the next spell.`,
    limitedUsedLabel: 'Used',
    limitedCheckboxTitle: 'Mark this Limited weapon as spent for this battle',
  },
};
