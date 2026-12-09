export type Language = 'pl' | 'en';

export type ZoneId = 'left' | 'center' | 'right';

export type ActivityState = 'ready' | 'active' | 'activated' | 'destroyed';

export type MoraleState = 'normal' | 'shaken';

export type AppPhase = 'import' | 'verify' | 'deploy' | 'play';

export type TacticalRole =
  | 'fire_support'
  | 'assault'
  | 'flanker'
  | 'heavy'
  | 'objective'
  | 'transport';

export type MissionCardCategory = 'seize' | 'hold' | 'position' | 'combat' | 'assassinate';

export interface LocalizedText {
  pl: string;
  en: string;
}

export interface MissionScoringOption {
  label: LocalizedText;
  vp: number;
}

export interface MissionCardDefinition {
  code: string;
  title: string;
  condition: LocalizedText;
  options: MissionScoringOption[];
  category: MissionCardCategory;
  objectiveNumber?: number;
  aiDirective: LocalizedText;
  aiTargetOverride?: LocalizedText;
}

export interface ActiveMissionCard {
  card: MissionCardDefinition;
  rolledObjective?: number;
}

export interface MissionDeckState {
  enabled: boolean;
  challengeBonusesEnabled: boolean;
  deck: MissionCardDefinition[];
  active: ActiveMissionCard[];
  discard: MissionCardDefinition[];
  playerVp: number;
  aiVp: number;
}

export interface UnitProfile {
  name: string;
  modelCount: number;
  quality: string;
  defense: string;
  points: number | null;
  rules: string;
  weapons: string;
}

export interface Unit {
  id: string;
  name: string;
  role: TacticalRole;
  transportCapacity: number | null;
  embarkedInId: string | null;
  hasAmbush: boolean;
  inAmbushReserve: boolean;
  profiles: UnitProfile[];
  zone: ZoneId;
  activity: ActivityState;
  morale: MoraleState;
  usedLimitedWeapons: string[];
}

export interface ParsedRoster {
  title: string;
  expectedUnitCount: number | null;
  units: Unit[];
  warnings: string[];
}

export interface DrawResult {
  unitId: string;
  unitName: string;
  zone: ZoneId;
  pool: 'normal' | 'shaken';
}

export interface RoundDoctrine {
  id: string;
  title: LocalizedText;
  effect: LocalizedText;
}

export type ObjectiveOwner = 'neutral' | 'ai' | 'player';

export interface ObjectiveMarker {
  number: number;
  zone: ZoneId;
  row: 'ai' | 'player';
  owner: ObjectiveOwner;
}

export interface CasterRollResult {
  unitId: string;
  casterLevel: number;
  d3: number;
  total: number;
}

export interface TacticalGuidance {
  role: TacticalRole;
  roleLabel: string;
  isEndgame: boolean;
  corridorRule: string;
  antiBottleneckRule: string;
  actionSteps: string[];
  targetPriorities: string[];
  specialReminders: string[];
  missionDirectives: string[];
  challengeBonus: string | null;
  doctrineNote: string | null;
  casterLevel: number | null;
}

export interface GameState {
  lang: Language;
  phase: AppPhase;
  rosterTitle: string;
  expectedUnitCount: number | null;
  parseWarnings: string[];
  units: Unit[];
  round: number;
  lastDraw: DrawResult | null;
  missions: MissionDeckState;
  doctrinesEnabled: boolean;
  currentDoctrine: RoundDoctrine | null;
  objectives: ObjectiveMarker[];
  lastCasterRoll: CasterRollResult | null;
}

export type Rng = () => number;
