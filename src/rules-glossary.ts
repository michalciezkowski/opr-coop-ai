import type { Language, LocalizedText } from './types.ts';

export interface RuleGlossaryEntry {
  name: string;
  description: LocalizedText;
}

export interface ResolvedRuleTip {
  title: string;
  description: string;
}

export const RULES_GLOSSARY: Record<string, RuleGlossaryEntry> = {
  // --- CORE & SHARED SPECIAL RULES (GF / GFF v3.6) ---
  ambush: {
    name: 'Ambush',
    description: {
      pl: 'Jednostka może pozostać w rezerwie i wejść na początku dowolnej rundy po 1., w odległości powyżej 9" od wrogów (AI zawsze wystawia w 2. rundzie).',
      en: 'May be set aside in reserve and deployed at the start of any round after the first, over 9" away from enemies (AI always deploys in Round 2).',
    },
  },
  ap: {
    name: 'AP({X})',
    description: {
      pl: 'Cel otrzymuje modyfikator -{X} do rzutów obronnych (Defense) przeciwko trafieniom z tej broni.',
      en: 'Targets take -{X} to Defense rolls when blocking hits from this weapon.',
    },
  },
  armor: {
    name: 'Armor({X})',
    description: {
      pl: 'Model posiada poprawioną obronę (Defense {X}+) dzięki ciężkiemu pancerzowi lub tarczy.',
      en: 'This model improves its Defense to {X}+ via heavy armor or shield.',
    },
  },
  assault: {
    name: 'Assault',
    description: {
      pl: 'Broń szturmowa krótkiego zasięgu — zaprojektowana do strzelania w ruchu (Advance) i wsparcia szarży.',
      en: 'Short-range assault weapon designed for firing on the move (Advance) and supporting charges.',
    },
  },
  bane: {
    name: 'Bane',
    description: {
      pl: 'Trafienia z tej broni ignorują Regeneration, a cel musi przerzucić udane rzuty obronne (Defense).',
      en: 'Hits from this weapon ignore Regeneration, and targets must re-roll unmodified successful Defense rolls.',
    },
  },
  blast: {
    name: 'Blast({X})',
    description: {
      pl: 'Ignoruje osłonę (Cover) i mnoży każde trafienie razy {X} (maksymalnie do liczby modeli w atakowanym oddziale).',
      en: 'Ignores Cover and multiplies each hit by {X} (up to as many hits as models in the target unit).',
    },
  },
  bounding: {
    name: 'Bounding',
    description: {
      pl: 'Podczas aktywacji model może przeskoczyć o D3+1" w dowolnym kierunku, ignorując teren i inne modele.',
      en: 'When activated, this model may jump D3+1" in any direction, ignoring terrain and other models.',
    },
  },
  caster: {
    name: 'Caster({X})',
    description: {
      pl: 'Otrzymuje {X} tokenów zaklęć na początku każdej rundy (maks. 6). Może rzucać czary przed atakiem (rzut 4+ na kości, można dopalać tokenami).',
      en: 'Gets {X} spell tokens at the start of each round (max 6). May cast spells before attacking (4+ to cast, may spend tokens to modify).',
    },
  },
  counter: {
    name: 'Counter',
    description: {
      pl: 'Gdy oddział zostanie zaszarżowany, atakuje przed szarżującym (Impact nadal wchodzi pierwszy) i redukuje trafienia z Impact o 1 na model.',
      en: 'Strikes first when charged (after Impact), and reduces incoming Impact hits by 1 per model with this rule.',
    },
  },
  deadly: {
    name: 'Deadly({X})',
    description: {
      pl: 'Każda nieobroniona rana zadaje {X} obrażeń zamiast 1 (przypisywane najpierw do jednego modelu, nadmiarowe rany nie przechodzą dalej).',
      en: 'Assign each wound to one model and multiply it by {X} (excess wounds do not carry over to other models).',
    },
  },
  evasive: {
    name: 'Evasive',
    description: {
      pl: 'Przeciwnicy otrzymują -1 do rzutów na trafienie przeciwko tej jednostce.',
      en: 'Enemies get -1 to hit rolls when attacking this unit.',
    },
  },
  fast: {
    name: 'Fast',
    description: {
      pl: 'Porusza się szybciej: +2" przy akcji Advance (8") oraz +4" przy akcjach Rush i Charge (16").',
      en: 'Moves +2" when using Advance (8") and +4" when using Rush/Charge (16").',
    },
  },
  fear: {
    name: 'Fear({X})',
    description: {
      pl: 'W walce wręcz liczy się tak, jakby zadał +{X} dodatkowych ran przy ustalaniu zwycięzcy starcia.',
      en: 'Counts as having dealt +{X} extra wounds when determining who won a melee.',
    },
  },
  fearless: {
    name: 'Fearless',
    description: {
      pl: 'Gdy nie zda testu morale, rzuca dodatkową kością — na 4+ test zostaje jednak zdany.',
      en: 'Whenever this unit fails a morale test, roll one die: on a 4+ it counts as passed instead.',
    },
  },
  flying: {
    name: 'Flying',
    description: {
      pl: 'Może przelatywać nad modelami i terenem oraz ignoruje efekty trudnego terenu (Difficult Terrain).',
      en: 'May move through units and terrain, and ignores terrain effects when moving.',
    },
  },
  fortified: {
    name: 'Fortified',
    description: {
      pl: 'Gdy większość modeli w oddziale ma tę zasadę, przyjmowane trafienia mają AP obniżone o 1 (do minimum AP(0)).',
      en: 'When units where most models have this rule take hits, those hits count as having AP(-1), to a min. of AP(0).',
    },
  },
  furious: {
    name: 'Furious',
    description: {
      pl: 'Podczas szarży (Charge) niemodyfikowane wyniki 6 na trafienie w walce wręcz zadają 1 dodatkowe trafienie.',
      en: 'When charging, unmodified hit rolls of 6 in melee deal 1 extra hit.',
    },
  },
  guarded: {
    name: 'Guarded',
    description: {
      pl: 'Dopóki oddział nie aktywował się i nie ruszył w tej rundzie, otrzymuje +1 do rzutów obronnych (Defense).',
      en: 'As long as the unit has not activated and moved this round, it gets +1 to Defense rolls.',
    },
  },
  hero: {
    name: 'Hero',
    description: {
      pl: 'Bohater może dołączyć do jednego oddziału (bez innego Bohatera) podczas rozstawienia; używa obrony oddziału, dopóki żyją inni członkowie.',
      en: 'May be deployed as part of one multi-model unit without another Hero, using the unit’s Defense until all other models are killed.',
    },
  },
  'ignores cover': {
    name: 'Ignores Cover',
    description: {
      pl: 'Cel nie otrzymuje premii +1 do obrony z tytułu osłony (Cover Terrain).',
      en: 'Targets do not benefit from +1 to Defense rolls from Cover terrain.',
    },
  },
  impact: {
    name: 'Impact({X})',
    description: {
      pl: 'Po szarży (Charge) zadaje automatycznie {X} trafień w walce wręcz przed zwykłymi atakami.',
      en: 'Deals {X} automatic hits in melee when charging, before regular attacks.',
    },
  },
  indirect: {
    name: 'Indirect',
    description: {
      pl: 'Może strzelać do celów bez linii widzenia (i ignoruje Cover po drodze), ale przy ruchu (Advance) ma -1 do trafienia.',
      en: 'May target enemies out of line of sight and ignores Cover from sight blockers, but gets -1 to hit after moving.',
    },
  },
  limited: {
    name: 'Limited',
    description: {
      pl: 'Tej broni można użyć tylko jeden raz w trakcie całej bitwy.',
      en: 'This weapon may only be used once per game.',
    },
  },
  'lock-on': {
    name: 'Lock-On',
    description: {
      pl: 'Ignoruje wszystkie ujemne modyfikatory do trafienia oraz premię z osłony (Cover).',
      en: 'Ignores Cover and all negative modifiers to hit rolls.',
    },
  },
  poison: {
    name: 'Poison',
    description: {
      pl: 'Trafienia ignorują Regeneration, a cel musi przerzucić niemodyfikowane wyniki 6 w rzutach obronnych.',
      en: 'Ignores Regeneration, and targets must re-roll unmodified Defense rolls of 6.',
    },
  },
  protected: {
    name: 'Protected',
    description: {
      pl: 'Przy otrzymywaniu trafień rzuć kością za każde — na 6+ trafienie zostaje zignorowane.',
      en: 'Whenever this model takes a hit, roll one die: on a 6+ that hit is ignored.',
    },
  },
  regeneration: {
    name: 'Regeneration',
    description: {
      pl: 'Przy otrzymywaniu rany rzuć kością — na 5+ rana zostaje zignorowana.',
      en: 'When taking a wound, roll one die: on a 5+ it is ignored.',
    },
  },
  reliable: {
    name: 'Reliable',
    description: {
      pl: 'Atakuje z Quality 2+ (zamiast własnego Quality modelu).',
      en: 'Attacks with Quality 2+ (instead of the model’s own Quality).',
    },
  },
  relentless: {
    name: 'Relentless',
    description: {
      pl: 'Gdy wykonuje akcję Hold i strzela, niemodyfikowane wyniki 6 na trafienie zadają 1 dodatkowe trafienie.',
      en: 'When using Hold actions and shooting, unmodified hit rolls of 6 deal 1 extra hit.',
    },
  },
  rending: {
    name: 'Rending',
    description: {
      pl: 'Ignoruje Regeneration, a niemodyfikowane wyniki 6 na trafienie otrzymują AP(4).',
      en: 'Ignores Regeneration, and unmodified hit rolls of 6 count as having AP(4).',
    },
  },
  scout: {
    name: 'Scout',
    description: {
      pl: 'Rozstawiany po wszystkich innych jednostkach; może zostać ustawiony do 12" przed strefą rozstawienia.',
      en: 'Deployed after all other units; may be placed up to 12" outside the deployment zone.',
    },
  },
  shred: {
    name: 'Shred',
    description: {
      pl: 'Niemodyfikowane wyniki 1 w rzutach obronnych celu zadają 1 dodatkową ranę (łącznie 2 rany).',
      en: 'On unmodified Defense rolls of 1, the target takes 1 extra wound.',
    },
  },
  sniper: {
    name: 'Sniper',
    description: {
      pl: 'Strzela z Quality 2+ i pozwala wskazać konkretny model w atakowanym oddziale (ignoruje Cover).',
      en: 'Shoots at Quality 2+ and may pick any individual model in the target unit.',
    },
  },
  'spell amplifier': {
    name: 'Spell Amplifier',
    description: {
      pl: 'Wzmacnia rzucanie zaklęć przez Castera (dodatkowa premia do testów rzucania czarów).',
      en: 'Enhances spellcasting rolls for a Caster model.',
    },
  },
  'spell resistance': {
    name: 'Spell Resistance',
    description: {
      pl: 'Zapewnia odporność na wrogie zaklęcia (utrudnia lub redukuje efekty czarów wymierzonych w ten oddział).',
      en: 'Grants resistance against enemy spells targeting this unit.',
    },
  },
  stealth: {
    name: 'Stealth',
    description: {
      pl: 'Wrogowie strzelający z odległości powyżej 9" otrzymują -1 do rzutów na trafienie.',
      en: 'Enemies shooting from over 9" away get -1 to hit rolls.',
    },
  },
  strider: {
    name: 'Strider',
    description: {
      pl: 'Ignoruje efekty trudnego terenu (Difficult Terrain) podczas poruszania się.',
      en: 'May ignore the effects of Difficult Terrain when moving.',
    },
  },
  surge: {
    name: 'Surge',
    description: {
      pl: 'Niemodyfikowane wyniki 6 na trafienie zadają 1 dodatkowe trafienie.',
      en: 'Unmodified hit rolls of 6 deal 1 extra hit.',
    },
  },
  takedown: {
    name: 'Takedown',
    description: {
      pl: 'Pozwala wycelować w konkretny pojedynczy model w oddziale wroga (np. Bohatera lub broń specjalną), rozpatrywany jak unit [1].',
      en: 'May pick one specific model in the target unit as its target, resolved as if it were a unit of [1].',
    },
  },
  teleport: {
    name: 'Teleport',
    description: {
      pl: 'Raz na aktywację (przed atakiem) jednostka może przeteleportować się do 6" w dowolne miejsce (ignorując teren i modele).',
      en: 'Once per activation before attacking, place this unit anywhere within 6" (ignoring terrain and models).',
    },
  },
  thrust: {
    name: 'Thrust',
    description: {
      pl: 'Podczas szarży (Charge) otrzymuje +1 do rzutów na trafienie oraz AP(+1) w walce wręcz.',
      en: 'Gets +1 to hit rolls and AP(+1) in melee when charging.',
    },
  },
  tough: {
    name: 'Tough({X})',
    description: {
      pl: 'Model musi otrzymać {X} ran, zanim zostanie usunięty jako zniszczony.',
      en: 'This model must take {X} wounds before being killed.',
    },
  },
  transport: {
    name: 'Transport({X})',
    description: {
      pl: 'Może przewozić do {X} modeli sojuszniczych (pasażerowie mogą zacząć w środku i wysiadać w promieniu 6"). Jeśli zostanie zniszczony, pasażerowie wysiadają w 6", zdają test Dangerous Terrain i są Shaken.',
      en: 'May transport up to {X} friendly models (may start embarked and disembark within 6"). If destroyed, passengers deploy within 6", take Dangerous Terrain tests, and become Shaken.',
    },
  },
  'unique hero': {
    name: 'Unique Hero',
    description: {
      pl: 'Liczy się jako Hero i można wziąć maksymalnie 1 taki model w całej armii.',
      en: 'Counts as having Hero, and this model may only be taken once per army.',
    },
  },
  unstoppable: {
    name: 'Unstoppable',
    description: {
      pl: 'Broń ignoruje Regeneration oraz wszystkie ujemne modyfikatory niepochodzące z własnych zasad specjalnych modelu.',
      en: 'Ignores Regeneration, and ignores all negative modifiers which are not from this model’s special rules.',
    },
  },

  // --- BLESSED SISTERS v3.6.1 (z załączonego oficjalnego PDF-a, str. 3) ---
  devout: {
    name: 'Devout',
    description: {
      pl: 'Gdy strzela lub szarżuje w najbliższy legalny cel, niemodyfikowana 6 na trafienie zadaje 1 dodatkowe trafienie (tylko oryginalne trafienie liczy się jako 6 dla zasad specjalnych).',
      en: 'When shooting/charging the closest valid target, unmodified hit rolls of 6 deal 1 extra hit (only the original hit counts as a 6 for special rules).',
    },
  },
  'enhanced devout': {
    name: 'Enhanced Devout',
    description: {
      pl: 'Zasada Devout działa zawsze przy niemodyfikowanej 6 na trafienie (niezależnie od tego, czy cel jest najbliższy).',
      en: 'Devout triggers on all unmodified hit rolls of 6 (instead of only against the closest valid target).',
    },
  },
  'bravery buff': {
    name: 'Bravery Buff',
    description: {
      pl: 'Raz na aktywację (przed atakiem) wybierz sojuszniczy unit w 12" — dostaje +1 do następnego testu morale.',
      en: 'Once per activation before attacking, pick one friendly unit within 12" to get +1 to Morale Test rolls once.',
    },
  },
  brutal: {
    name: 'Brutal',
    description: {
      pl: 'Gdy strzela lub szarżuje w najbliższy legalny cel, niemodyfikowana 6 na trafienie zadaje 1 dodatkowe trafienie.',
      en: 'When shooting/charging the closest valid target, unmodified hit rolls of 6 deal 1 extra hit.',
    },
  },
  'enhanced brutal': {
    name: 'Enhanced Brutal',
    description: {
      pl: 'Zasada Brutal działa zawsze przy niemodyfikowanej 6 na trafienie (nie tylko przeciw najbliższemu celowi).',
      en: 'Brutal triggers on all unmodified hit rolls of 6 (instead of only against the closest valid target).',
    },
  },
  'guarded buff': {
    name: 'Guarded Buff',
    description: {
      pl: 'Raz na aktywację (przed atakiem) wybierz sojuszniczy unit w 12" — otrzymuje raz zasadę Guarded (+1 Defense dopóki się nie ruszy).',
      en: 'Once per activation before attacking, pick one friendly unit within 12" to gain Guarded once.',
    },
  },
  'increased shooting range': {
    name: 'Increased Shooting Range',
    description: {
      pl: 'Model otrzymuje +6" zasięgu dla swoich broni podczas strzelania.',
      en: 'This model gets +6" range on its weapons when shooting.',
    },
  },
  'piercing charge': {
    name: 'Piercing Charge',
    description: {
      pl: 'Podczas szarży (Charge) bronie tego modelu otrzymują AP(+1).',
      en: 'This model gets AP(+1) on its weapons when charging.',
    },
  },
  'piercing marksman': {
    name: 'Piercing Marksman',
    description: {
      pl: 'Podczas strzelania do wrogów oddalonych o ponad 9" bronie modelu otrzymują AP(+1).',
      en: 'When shooting at enemies over 9" away, this model’s weapons get AP(+1).',
    },
  },
  'precision fighter buff': {
    name: 'Precision Fighter Buff',
    description: {
      pl: 'Raz na aktywację (przed atakiem) wybierz sojuszniczy unit w 12" — otrzymuje +1 do trafienia w walce wręcz raz.',
      en: 'Once per activation before attacking, pick one friendly unit within 12" to get +1 to hit rolls in melee once.',
    },
  },
  'precision shooter buff': {
    name: 'Precision Shooter Buff',
    description: {
      pl: 'Raz na aktywację (przed atakiem) wybierz sojuszniczy unit w 12" — otrzymuje +1 do trafienia przy strzelaniu raz.',
      en: 'Once per activation before attacking, pick one friendly unit within 12" to get +1 to hit rolls when shooting once.',
    },
  },
  'precision target': {
    name: 'Precision Target({X})',
    description: {
      pl: 'Raz na grę (przed atakiem) oznacz {X} wrogich unitów w 18" i linii widzenia — sojusznicy mają +1 do trafienia przeciwko nim.',
      en: 'Once per game before attacking, mark {X} enemy units within 18" in LOS; friendly units get +1 to hit against them.',
    },
  },
  purge: {
    name: 'Purge',
    description: {
      pl: 'Podczas atakowania jednostek, które są Shaken lub Fatigued, ta broń otrzymuje AP(+2).',
      en: 'When attacking units that are Shaken or Fatigued, this weapon gets AP(+2).',
    },
  },
  'spell conduit': {
    name: 'Spell Conduit',
    description: {
      pl: 'Sojuszniczy Casterzy w 12" mogą rzucać czary z pozycji tego modelu z premią +1 do testu (jeśli unit nie jest Shaken).',
      en: 'Friendly Casters within 12" may cast spells from this model’s position with +1 to casting rolls (if not Shaken).',
    },
  },
  'spell drain': {
    name: 'Spell Drain',
    description: {
      pl: 'Raz na aktywację (przed atakiem) wybierz wrogi model w 18" i LOS — musi zdać test morale albo traci 2 tokeny zaklęć.',
      en: 'Once per activation before attacking, pick an enemy within 18" in LOS; it must take a Morale Test or lose 2 spell tokens.',
    },
  },
  'bravery aura': {
    name: 'Bravery Aura',
    description: {
      pl: 'Ten model i jego oddział otrzymują +1 do testów morale.',
      en: 'This model and its unit get +1 to Morale Test rolls.',
    },
  },
  'enhanced devout aura': {
    name: 'Enhanced Devout Aura',
    description: {
      pl: 'Ten model i jego oddział otrzymują zasadę Enhanced Devout.',
      en: 'This model and its unit get Enhanced Devout.',
    },
  },
  'fast aura': {
    name: 'Fast Aura',
    description: {
      pl: 'Ten model i jego oddział poruszają się o +2" przy Advance oraz +4" przy Rush/Charge.',
      en: 'This model and its unit move +2" when using Advance and +4" when using Rush/Charge.',
    },
  },
  'fortified aura': {
    name: 'Fortified Aura',
    description: {
      pl: 'Ten model i jego oddział otrzymują zasadę Fortified (przyjmowane AP niższe o 1).',
      en: 'This model and its unit get Fortified (incoming AP reduced by 1).',
    },
  },
  'increased shooting range aura': {
    name: 'Increased Shooting Range Aura',
    description: {
      pl: 'Ten model i jego oddział otrzymują +6" zasięgu przy strzelaniu.',
      en: 'This model and its unit get +6" range on weapons when shooting.',
    },
  },
  'piercing marksman aura': {
    name: 'Piercing Marksman Aura',
    description: {
      pl: 'Ten model i jego oddział otrzymują zasadę Piercing Marksman (+1 AP przy strzale ponad 9").',
      en: 'This model and its unit get Piercing Marksman (+1 AP when shooting over 9").',
    },
  },
  'regeneration aura': {
    name: 'Regeneration Aura',
    description: {
      pl: 'Ten model i jego oddział otrzymują zasadę Regeneration (ignorowanie rany na 5+).',
      en: 'This model and its unit get Regeneration (ignore wounds on 5+).',
    },
  },
  'shred in melee aura': {
    name: 'Shred in Melee Aura',
    description: {
      pl: 'Ten model i jego oddział otrzymują zasadę Shred na broniach w walce wręcz.',
      en: 'This model and its unit get Shred on their weapons in melee.',
    },
  },

  // --- HUMAN INQUISITION (zweryfikowana zasada z zapytania użytkownika) ---
  'inquisitorial agent': {
    name: 'Inquisitorial Agent',
    description: {
      pl: 'Raz na grę (jeśli wszystkie modele w oddziale mają tę zasadę) unit może aktywować się ponownie w tej samej rundzie (zdejmuje Fatigued). Maks. 1/3 takich unitów armii (w górę) na rundę.',
      en: 'Once per game, if all models in this unit have this rule, it may activate again in the same round (stops being Fatigued). Max 1/3 of starting units with this rule (rounded up) per round.',
    },
  },
};

export function lookupRuleDescription(
  rawToken: string,
  lang: Language = 'pl',
): ResolvedRuleTip | null {
  const withoutMultiplier = rawToken.trim().replace(/^\d+x\s+/i, '');
  if (!withoutMultiplier) {
    return null;
  }

  const paramMatch = withoutMultiplier.match(/^(.+?)\(([^)]+)\)$/);
  const baseName = (paramMatch ? paramMatch[1] : withoutMultiplier).trim().toLowerCase();
  const paramVal = paramMatch ? paramMatch[2].trim() : null;

  const entry = RULES_GLOSSARY[baseName];
  if (!entry) {
    return null;
  }

  const xValue = paramVal ?? 'X';
  const title = entry.name.replace(/\{X\}/g, xValue);
  const description = entry.description[lang].replace(/\{X\}/g, xValue);

  return { title, description };
}

export function splitTopLevelCommaList(text: string): string[] {
  const items: string[] = [];
  let current = '';
  let depth = 0;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === '(') {
      depth += 1;
      current += ch;
    } else if (ch === ')') {
      depth = Math.max(0, depth - 1);
      current += ch;
    } else if (ch === ',' && depth === 0) {
      if (current.trim()) {
        items.push(current.trim());
      }
      current = '';
    } else {
      current += ch;
    }
  }

  if (current.trim()) {
    items.push(current.trim());
  }

  return items;
}
