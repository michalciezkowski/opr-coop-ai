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
      pl: 'Przy otrzymywaniu ran rzuć kością za każdą: rana z zaklęcia jest ignorowana na 2+, a każda inna rana na 6+.',
      en: 'When taking wounds, roll one die for each: ignored on a 2+ if from a spell, or on a 6+ otherwise.',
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
      pl: 'Raz na aktywację (przed atakiem) możesz przestawić model całkowicie w promieniu 3" przy Advance/Charge lub w promieniu 6" przy Rush.',
      en: 'Once per activation before attacking, place this model anywhere fully within 3" when using Advance/Charge, or within 6" when using Rush.',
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

  // --- DWARF GUILDS / CLAN v3.6.1 ---
  'clan warrior': {
    name: 'Clan Warrior',
    description: {
      pl: 'Za każdą niemodyfikowaną 6 na trafienie przy ataku model wykonuje +1 dodatkowy atak tą bronią (nie generuje kolejnych ataków).',
      en: 'For each unmodified roll of 6 to hit when attacking, roll +1 extra attack with that weapon (does not apply to generated attacks).',
    },
  },
  'enhanced clan warrior': {
    name: 'Enhanced Clan Warrior',
    description: {
      pl: 'Zasada Clan Warrior generuje dodatkowe ataki przy udanych niemodyfikowanych wynikach 5–6 (zamiast tylko 6).',
      en: 'Clan Warrior generates extra attacks on successful unmodified hit rolls of 5–6 (instead of only 6).',
    },
  },
  'ambush beacon': {
    name: 'Ambush Beacon',
    description: {
      pl: 'Sojusznicze unity z Ambush mogą ignorować ograniczenia odległości od wrogów, jeśli wejdą w promieniu 6" od tego modelu.',
      en: 'Friendly units using Ambush may ignore distance restrictions from enemies if deployed within 6" of this model.',
    },
  },
  'casting buff': {
    name: 'Casting Buff',
    description: {
      pl: 'Raz na aktywację (przed atakiem) wybierz sojuszniczego Castera w 12" — dostaje +1 do następnego rzutu na zaklęcie.',
      en: 'Once per activation before attacking, pick a friendly Caster within 12" to get +1 to casting rolls once.',
    },
  },
  destructive: {
    name: 'Destructive',
    description: {
      pl: 'Gdy atakuje oddziały mające ponad połowę stanu osobowego lub ponad połowę Tough (dla pojedynczych modeli), trafienia zyskują AP(+1).',
      en: 'When attacking units with over half their total size or Tough value, hits get AP(+1).',
    },
  },
  imprecise: {
    name: 'Imprecise',
    description: {
      pl: 'Otrzymuje -1 do rzutów na trafienie podczas atakowania.',
      en: 'Gets -1 to hit rolls when attacking.',
    },
  },
  'precision fighter': {
    name: 'Precision Fighter',
    description: {
      pl: 'Model otrzymuje +1 do rzutów na trafienie w walce wręcz.',
      en: 'This model gets +1 to hit rolls in melee.',
    },
  },
  'rapid advance': {
    name: 'Rapid Advance',
    description: {
      pl: 'Model porusza się o +4" dalej przy akcji Advance.',
      en: 'This model moves +4" when using Advance actions.',
    },
  },
  'repel ambushers': {
    name: 'Repel Ambushers',
    description: {
      pl: 'Wrogie unity korzystające z Ambush muszą zostać wystawione ponad 12" od oddziału tego modelu.',
      en: 'Enemy units using Ambush must be set up over 12" away from this model’s unit.',
    },
  },
  'unpredictable fighter': {
    name: 'Unpredictable Fighter',
    description: {
      pl: 'W walce wręcz rzuć kością: 1–3 daje AP(+1) na broniach, a 4–6 daje +1 do rzutów na trafienie.',
      en: 'In melee, roll one die: on 1–3 models get AP(+1) on weapons; on 4–6 they get +1 to hit rolls instead.',
    },
  },
  vengeance: {
    name: 'Vengeance',
    description: {
      pl: 'Gdy unit zostanie całkowicie zniszczony, połóż na zabójcy tyle żetonów Vengeance, ile modeli z tą zasadą było w unicie na starcie gry. Sojusznicy mają +X do trafienia w ten cel.',
      en: 'When fully destroyed, place Vengeance tokens equal to starting models on the killer; friendly units get +X to hit against it.',
    },
  },
  'versatile expert': {
    name: 'Versatile Expert',
    description: {
      pl: 'Przy aktywacji wybierz jeden efekt do końca aktywacji: AP(+1) na broniach albo +1 do rzutów na trafienie.',
      en: 'When activated, pick one effect until end of activation: either AP(+1) on weapons or +1 to hit rolls.',
    },
  },

  // --- HUMAN DEFENSE FORCE v3.6.1 ---
  'hold the line': {
    name: 'Hold the Line',
    description: {
      pl: 'Dopóki oddział nie aktywował się i nie ruszył w tej rundzie, otrzymuje +1 do testów morale.',
      en: 'As long as the unit has not activated and moved this round, it gets +1 to Morale Test rolls.',
    },
  },
  'enhanced hold the line': {
    name: 'Enhanced Hold the Line',
    description: {
      pl: 'Oddział zawsze otrzymuje +1 do testów morale z Hold the Line (nawet po ruchu).',
      en: 'Always gets +1 to Morale Test rolls from Hold the Line (even after moving).',
    },
  },
  'bane in melee buff': {
    name: 'Bane in Melee Buff',
    description: {
      pl: 'Raz na aktywację (przed atakiem) wybierz do 3 sojuszniczych unitów w 12" — zyskują raz Bane na broniach w walce wręcz.',
      en: 'Once per activation before attacking, pick up to 3 friendly units within 12" to gain Bane in melee once.',
    },
  },
  coordinate: {
    name: 'Coordinate',
    description: {
      pl: 'Na końcu aktywacji tego unitu inny nieaktywowany sojuszniczy unit w 12" może aktywować się natychmiast (nie działa w łańcuchu).',
      en: 'At the end of activation, another unactivated friendly unit within 12" may activate immediately (cannot chain).',
    },
  },
  'entrenched buff': {
    name: 'Entrenched Buff',
    description: {
      pl: 'Raz na aktywację (przed atakiem) wybierz do 3 sojuszniczych unitów w 12" — otrzymują raz zasadę Entrenched.',
      en: 'Once per activation before attacking, pick up to 3 friendly units within 12" to gain Entrenched once.',
    },
  },
  'extended buff range': {
    name: 'Extended Buff Range',
    description: {
      pl: 'Jeśli ten unit jest w 24" od innego z tą zasadą będącego w 6" od sojuszniczego Bohatera, Bohater może używać na nim swoich buffów 12" (poza czarami).',
      en: 'If within 24" of another friendly unit with this rule within 6" of a Hero, that Hero may target this unit with 12" buff rules (non-spell).',
    },
  },
  fracture: {
    name: 'Fracture',
    description: {
      pl: 'Niemodyfikowane wyniki 6 na trafienie zyskują AP(+2).',
      en: 'Unmodified hit rolls of 6 get AP(+2).',
    },
  },
  'good shot': {
    name: 'Good Shot',
    description: {
      pl: 'Model otrzymuje +1 do rzutów na trafienie przy strzelaniu.',
      en: 'This model gets +1 to hit rolls when shooting.',
    },
  },
  'morale debuff': {
    name: 'Morale Debuff',
    description: {
      pl: 'Raz na aktywację (przed atakiem) wybierz do 3 wrogich unitów w 18" i LOS — otrzymują -1 do następnego testu morale.',
      en: 'Once per activation before attacking, pick up to 3 enemy units within 18" in LOS to take -1 to Morale Test rolls once.',
    },
  },
  'no retreat buff': {
    name: 'No Retreat Buff',
    description: {
      pl: 'Raz na aktywację (przed atakiem) wybierz do 3 sojuszniczych unitów w 12" — otrzymują raz zasadę No Retreat.',
      en: 'Once per activation before attacking, pick up to 3 friendly units within 12" to gain No Retreat once.',
    },
  },
  'rapid advance buff': {
    name: 'Rapid Advance Buff',
    description: {
      pl: 'Raz na aktywację (przed atakiem) wybierz do 3 sojuszniczych unitów w 12" — otrzymują raz Rapid Advance (+4" przy Advance).',
      en: 'Once per activation before attacking, pick up to 3 friendly units within 12" to gain Rapid Advance (+4" on Advance) once.',
    },
  },

  // --- DARK BROTHERS v3.6.1 ---
  darkborn: {
    name: 'Darkborn',
    description: {
      pl: 'Dopóki oddział nie aktywował się i nie ruszył w tej rundzie, wrogowie strzelający lub szarżujący w niego mają zasięg skrócony o -4" (strzał) / -2" (szarża), do min. 6".',
      en: 'While unactivated/unmoved this round, enemies shooting/charging this unit get -4"/-2" range (to a min. of 6").',
    },
  },
  'enhanced darkborn': {
    name: 'Enhanced Darkborn',
    description: {
      pl: 'Zasada Darkborn (-4" zasięgu strzału / -2" szarży, min. 6") działa zawsze, nawet po ruchu oddziału.',
      en: 'Darkborn (-4" shooting / -2" charge range, min. 6") applies always, even after moving.',
    },
  },
  mend: {
    name: 'Mend',
    description: {
      pl: 'Raz na aktywację (przed atakiem) wybierz sojuszniczy model z Tough w 3" i usuń z niego D3 rany.',
      en: 'Once per activation before attacking, pick a friendly model with Tough within 3" and remove D3 wounds from it.',
    },
  },
  'rapid ambush': {
    name: 'Rapid Ambush',
    description: {
      pl: 'Działa jak Ambush, ale jednostka może wejść na planszę na początku dowolnej rundy — łącznie z 1. rundą.',
      en: 'Counts as Ambush, but may deploy at the start of any round, including Round 1.',
    },
  },
  're-deployment': {
    name: 'Re-Deployment',
    description: {
      pl: 'Po rozstawieniu wszystkich jednostek (bez rezerw) możesz przestawić do 2 sojuszniczych unitów (gracze robią to naprzemiennie).',
      en: 'After all non-reserve units deploy, remove and re-deploy up to two friendly units (players alternate).',
    },
  },
  smash: {
    name: 'Smash',
    description: {
      pl: 'Gdy atakuje cele oddalone o ponad połowę zasięgu tej broni, cel musi przerzucić niemodyfikowane 6 w obronie (Defense).',
      en: 'When attacking targets over half this weapon’s range away, the target must re-roll unmodified Defense rolls of 6.',
    },
  },
  vanguard: {
    name: 'Vanguard',
    description: {
      pl: 'Po rozstawieniu model może zostać przestawiony w promieniu 9" od swojej pozycji, ponad 9" od wrogich jednostek bez Vanguard.',
      en: 'After deployment, may be placed anywhere fully within 9", over 9" away from non-Vanguard enemies.',
    },
  },
  'bane in melee aura': {
    name: 'Bane in Melee Aura',
    description: {
      pl: 'Oddział modelu (oraz wybrane jednostki) zyskują zasadę Bane na broniach w walce wręcz.',
      en: 'This model’s unit (and selected friendly units) gain Bane on weapons in melee.',
    },
  },
  'bane when shooting aura': {
    name: 'Bane when Shooting Aura',
    description: {
      pl: 'Oddział modelu (oraz wybrane jednostki) zyskują zasadę Bane na broniach podczas strzelania.',
      en: 'This model’s unit (and selected friendly units) gain Bane on weapons when shooting.',
    },
  },
  'enhanced darkborn aura': {
    name: 'Enhanced Darkborn Aura',
    description: {
      pl: 'Oddział modelu (oraz wybrane jednostki) zyskują zasadę Enhanced Darkborn.',
      en: 'This model’s unit (and selected friendly units) gain Enhanced Darkborn.',
    },
  },
  'melee shrouding aura': {
    name: 'Melee Shrouding Aura',
    description: {
      pl: 'Oddział modelu (oraz wybrane jednostki) zyskują zasadę Melee Shrouding.',
      en: 'This model’s unit (and selected friendly units) gain Melee Shrouding.',
    },
  },
  'rapid rush aura': {
    name: 'Rapid Rush Aura',
    description: {
      pl: 'Oddział modelu (oraz wybrane jednostki) zyskują zasadę Rapid Rush.',
      en: 'This model’s unit (and selected friendly units) gain Rapid Rush.',
    },
  },
  'versatile reach aura': {
    name: 'Versatile Reach Aura',
    description: {
      pl: 'Oddział modelu (oraz wybrane jednostki) zyskują zasadę Versatile Reach.',
      en: 'This model’s unit (and selected friendly units) gain Versatile Reach.',
    },
  },

  // --- INFECTED COLONIES v3.6.1 ---
  infected: {
    name: 'Infected',
    description: {
      pl: 'Gdy strzela lub szarżuje w najbliższy legalny cel, niemodyfikowane 1 w rzutach obronnych celu zadają 1 dodatkową ranę.',
      en: 'When shooting/charging the closest valid target, unmodified Defense rolls of 1 deal 1 extra wound.',
    },
  },
  'enhanced infected': {
    name: 'Enhanced Infected',
    description: {
      pl: 'Zasada Infected (dodatkowa rana na 1 w obronie celu) działa zawsze, nie tylko przeciw najbliższemu celowi.',
      en: 'Infected triggers against all targets (instead of only the closest valid target).',
    },
  },
  deathstrike: {
    name: 'Deathstrike({X})',
    description: {
      pl: 'Jeśli model zginie w walce wręcz, atakujący go oddział otrzymuje automatycznie {X} trafień.',
      en: 'If this model is killed in melee, the attacking unit takes {X} hits.',
    },
  },
  decimate: {
    name: 'Decimate',
    description: {
      pl: 'Gdy atakuje cele mające ponad połowę stanu osobowego lub Tough, cel musi przerzucić niemodyfikowane 6 w obronie (Defense).',
      en: 'When attacking units over half size or Tough value, targets must re-roll unmodified Defense rolls of 6.',
    },
  },
  'hit & run shooter': {
    name: 'Hit & Run Shooter',
    description: {
      pl: 'Raz na rundę model może przesunąć się o maksymalnie 3" po zakończeniu strzelania.',
      en: 'Once per round, this model may move by up to 3" after shooting.',
    },
  },
  'precision growth': {
    name: 'Precision Growth',
    description: {
      pl: 'Na starcie każdej rundy na stole (jeśli nie jest Shaken) dostaje 1 żeton (maks. 4). Za każde 2 żetony modele z tą zasadą mają +1 do trafienia.',
      en: 'Gains 1 token at the start of each round on table if not Shaken (max 4). Every 2 tokens grant +1 to hit rolls.',
    },
  },

  // --- ORC MARAUDERS v3.6.1 ---
  'bad shot': {
    name: 'Bad Shot',
    description: {
      pl: 'Model otrzymuje -1 do rzutów na trafienie podczas strzelania.',
      en: 'This model gets -1 to hit rolls when shooting.',
    },
  },
  ferocious: {
    name: 'Ferocious',
    description: {
      pl: 'Gdy strzela lub szarżuje w najbliższy legalny cel, niemodyfikowana 6 na trafienie zadaje 1 dodatkowe trafienie (tylko oryginalne trafienie liczy się jako 6 dla zasad specjalnych).',
      en: 'When shooting/charging the closest valid target, unmodified hit rolls of 6 deal 1 extra hit (only original counts as 6 for special rules).',
    },
  },
  'enhanced ferocious': {
    name: 'Enhanced Ferocious',
    description: {
      pl: 'Zasada Ferocious działa zawsze przy niemodyfikowanej 6 na trafienie (nie tylko przeciw najbliższemu celowi).',
      en: 'Ferocious triggers on all unmodified hit rolls of 6 (instead of only against the closest valid target).',
    },
  },
  'enhanced ferocious aura': {
    name: 'Enhanced Ferocious Aura',
    description: {
      pl: 'Ten model i jego oddział otrzymują zasadę Enhanced Ferocious.',
      en: 'This model and its unit get Enhanced Ferocious.',
    },
  },
  'crossing strike': {
    name: 'Crossing Strike',
    description: {
      pl: 'Raz na aktywację, gdy model przechodzi przez wrogie jednostki, wybierz jedną z nich i zaatakuj tą bronią jak przy strzelaniu (jedyny sposób użycia tej broni).',
      en: 'Once per activation when moving through enemies, pick one and attack it with this weapon as if shooting (only usable this way).',
    },
  },
  pierce: {
    name: 'Pierce',
    description: {
      pl: 'Ignoruje wszystkie dodatnie modyfikatory obrony celu, a przy ataku ponad połowę zasięgu broni zyskuje AP(+1).',
      en: 'Ignores all positive Defense modifiers on the target, and gets AP(+1) when attacking over half this weapon’s range away.',
    },
  },
  'precision charge': {
    name: 'Precision Charge',
    description: {
      pl: 'Model otrzymuje +1 do rzutów na trafienie podczas szarży (Charge).',
      en: 'This model gets +1 to hit rolls when charging.',
    },
  },

  // --- WARBOUND / ADDITIONAL v3.6.1 RULES ---
  warbound: {
    name: 'Warbound',
    description: {
      pl: 'Gdy strzela lub szarżuje w najbliższy legalny cel, niemodyfikowane 1 w rzutach obronnych (Defense) celu zadają 1 dodatkową ranę.',
      en: 'When shooting/charging the closest valid target, unmodified Defense rolls of 1 deal 1 extra wound.',
    },
  },
  'enhanced warbound': {
    name: 'Enhanced Warbound',
    description: {
      pl: 'Zasada Warbound (dodatkowa rana przy niemodyfikowanej 1 w obronie celu) działa zawsze, nie tylko przeciw najbliższemu celowi.',
      en: 'Warbound triggers against all targets (instead of only the closest valid target).',
    },
  },
  'defensive frenzy': {
    name: 'Defensive Frenzy',
    description: {
      pl: 'Gdy oddział całkowicie zniszczy wrogą jednostkę, dostaje 1 żeton (maks. 2). Każdy żeton daje +1 do rzutów Defense do końca gry.',
      en: 'Place 1 token on this unit when it fully destroys an enemy unit (max 2). Each token grants +1 to Defense rolls for the rest of the game.',
    },
  },
  'fatigue debuff': {
    name: 'Fatigue Debuff',
    description: {
      pl: 'Raz na aktywację (przed atakiem) wybierz wrogi unit w 18" i LoS — musi zdać test Morale, w przeciwnym razie staje się Fatigued.',
      en: 'Once per activation before attacking, pick an enemy unit within 18" in LOS to take a Morale Test; if failed, it becomes Fatigued.',
    },
  },
  'melee evasion': {
    name: 'Melee Evasion',
    description: {
      pl: 'Wrogowie otrzymują -1 do rzutów na trafienie w walce wręcz przeciwko temu oddziałowi.',
      en: 'Enemies get -1 to hit rolls in melee when attacking units where most models have this rule.',
    },
  },
  'rapid charge': {
    name: 'Rapid Charge',
    description: {
      pl: 'Model porusza się o +4" przy wykonywaniu akcji szarży (Charge).',
      en: 'This model moves +4" when using Charge actions.',
    },
  },
  ravage: {
    name: 'Ravage({X})',
    description: {
      pl: 'Raz na rundę, w turze ataku w walce wręcz (przed atakami, o ile nie jest Fatigued), rzuć {X} kośćmi — każde 6+ zadaje celowi 1 ranę.',
      en: 'Once per round when striking in melee (before attacking, unless Fatigued), roll {X} dice — each 6+ deals 1 wound.',
    },
  },
  shielded: {
    name: 'Shielded',
    description: {
      pl: 'Oddział otrzymuje +1 do rzutów obronnych Defense przeciwko wszystkim trafieniom niepochodzącym z zaklęć.',
      en: 'Units where most models have this rule get +1 to Defense rolls against non-spell hits.',
    },
  },
  'increased shooting range mark': {
    name: 'Increased Shooting Range Mark',
    description: {
      pl: 'Raz na aktywację (przed atakiem) wybierz wrogi unit w 18" i LoS — sojusznicze jednostki strzelające w niego zyskują raz +6" zasięgu na broniach.',
      en: 'Once per activation before attacking, pick an enemy unit within 18" in LOS; friendly units get +6" shooting range against it once.',
    },
  },
  'counter in melee aura': {
    name: 'Counter in Melee Aura',
    description: {
      pl: 'Ten model i jego oddział (lub wybrane jednostki w GFF) zyskują zasadę Counter na broniach w walce wręcz.',
      en: 'This model and its unit (or picked units in GFF) gain Counter on their weapons in melee.',
    },
  },
  'enhanced clan warrior aura': {
    name: 'Enhanced Clan Warrior Aura',
    description: {
      pl: 'Ten model i jego oddział zyskują zasadę Enhanced Clan Warrior (dodatkowe ataki na 5–6).',
      en: 'This model and its unit gain Enhanced Clan Warrior (extra attacks on 5–6).',
    },
  },
  'fearless aura': {
    name: 'Fearless Aura',
    description: {
      pl: 'Ten model i jego oddział zyskują zasadę Fearless (4+ na uratowanie oblanego testu Morale).',
      en: 'This model and its unit gain Fearless (4+ to pass failed Morale Tests).',
    },
  },
  'ignores cover aura': {
    name: 'Ignores Cover Aura',
    description: {
      pl: 'Ten model i jego oddział zyskują zasadę Ignores Cover na broniach podczas strzelania.',
      en: 'This model and its unit gain Ignores Cover on their weapons when shooting.',
    },
  },
  'precision fighter aura': {
    name: 'Precision Fighter Aura',
    description: {
      pl: 'Ten model i jego oddział otrzymują +1 do rzutów na trafienie w walce wręcz.',
      en: 'This model and its unit get +1 to hit rolls in melee.',
    },
  },
  'rapid advance aura': {
    name: 'Rapid Advance Aura',
    description: {
      pl: 'Ten model i jego oddział zyskują Rapid Advance (+4" ruchu przy akcji Advance).',
      en: 'This model and its unit gain Rapid Advance (+4" movement on Advance actions).',
    },
  },
  'rapid charge aura': {
    name: 'Rapid Charge Aura',
    description: {
      pl: 'Ten model i jego oddział poruszają się o +4" podczas wykonywania szarży (Charge).',
      en: 'This model and its unit move +4" when using Charge actions.',
    },
  },
  'stealth aura': {
    name: 'Stealth Aura',
    description: {
      pl: 'Ten model i jego oddział zyskują zasadę Stealth (-1 do trafienia dla wrogów strzelających z >9").',
      en: 'This model and its unit gain Stealth (-1 to hit when shot from over 9" away).',
    },
  },
  cumbersome: {
    name: 'Cumbersome',
    description: {
      pl: 'Jednostka może wykonywać wyłącznie akcje Hold lub Advance, ale nie może strzelać, gdy się porusza.',
      en: 'May only use Hold or Advance actions, and cannot shoot when moving.',
    },
  },
  'relentless mark': {
    name: 'Relentless Mark',
    description: {
      pl: 'Raz na aktywację (przed atakiem) wybierz wrogi unit w 18" i LoS — sojusznicze jednostki atakujące go zyskują raz zasadę Relentless.',
      en: 'Once per activation before attacking, pick an enemy unit within 18" in LOS; friendly units gain Relentless against it once.',
    },
  },
  'enhanced hold the line aura': {
    name: 'Enhanced Hold the Line Aura',
    description: {
      pl: 'Ten model i jego oddział zyskują Enhanced Hold the Line (+1 do Morale zawsze, nawet po ruchu).',
      en: 'This model and its unit gain Enhanced Hold the Line (+1 to Morale always, even after moving).',
    },
  },
  'caster group': {
    name: 'Caster Group',
    description: {
      pl: 'Wybierz 1 model w oddziale — zyskuje Caster(X), gdzie X to liczba modeli z tą zasadą. Jeśli zginie, przekaż żetony kolejnemu. Niewydane żetony znikają na końcu rundy.',
      en: 'Pick one model to gain Caster(X) where X is the number of models with this rule. Transfers on death; unspent tokens are lost at end of round.',
    },
  },
  'delayed action': {
    name: 'Delayed Action',
    description: {
      pl: 'Raz na rundę, jeśli wróg ma więcej jednostek do aktywacji niż Ty, ten oddział może spasować turę (wciąż może aktywować się później).',
      en: 'Once per round, if your opponent has more units left to activate, this unit may pass its turn (can still activate later).',
    },
  },
  'hit & run': {
    name: 'Hit & Run',
    description: {
      pl: 'Raz na rundę model może przesunąć się o maksymalnie 3" po strzelaniu lub po walce wręcz.',
      en: 'Once per round, this model may move by up to 3" after shooting or melee.',
    },
  },
  infiltrate: {
    name: 'Infiltrate',
    description: {
      pl: 'Działa jak Ambush, ale jednostka może rozstawić się dowolnie ponad 3" od wrogich jednostek.',
      en: 'Counts as Ambush, but may be deployed anywhere over 3" away from enemy units.',
    },
  },
  'piercing tag': {
    name: 'Piercing Tag({X})',
    description: {
      pl: 'Raz na grę (przed atakiem) połóż {X} żetonów na 1 wrogu (lub po 1 na {X} wrogach) w 24" i LoS. Sojusznik może zdjąć żeton przed obroną celu, aby zyskać AP(+1).',
      en: 'Once per game before attacking, place {X} tokens on enemies within 24" in LOS. Friendly units may remove a token before Defense rolls to gain AP(+1).',
    },
  },
  'quick throw': {
    name: 'Quick Throw',
    description: {
      pl: 'Model może zawsze strzelać bronią z Indirect bez linii widzenia (nie tylko podczas akcji Hold).',
      en: 'May always target enemies out of LOS when shooting Indirect weapons (not just on Hold).',
    },
  },
  'spell accumulator': {
    name: 'Spell Accumulator({X})',
    description: {
      pl: 'Dostaje {X} żetonów akumulatora na starcie rundy (maks. 6). Sojuszniczy Casterzy w 12" mogą je wydawać jak własne (o ile ten unit nie jest Shaken).',
      en: 'Gets {X} accumulator tokens at start of each round (max 6). Friendly Casters within 12" may spend them if this unit is not Shaken.',
    },
  },
  'surprise attack': {
    name: 'Surprise Attack({X})',
    description: {
      pl: 'Liczy się jako Ambush. Przy pierwszej aktywacji wybierz wroga w 6" i LoS oraz rzuć {X} kośćmi — każde 2+ to 1 trafienie z AP(1).',
      en: 'Counts as Ambush. On first activation, pick an enemy within 6" in LOS and roll {X} dice — each 2+ deals 1 hit with AP(1).',
    },
  },
  'takedown shot': {
    name: 'Takedown Shot({X})',
    description: {
      pl: 'Raz na grę podczas strzelania model może wykonać {X} dodatkowych ataków na Quality 2+ z AP(2), Deadly(3) i Takedown.',
      en: 'Once per game when shooting, may make {X} extra attacks at Quality 2+ with AP(2), Deadly(3), and Takedown.',
    },
  },
  'unpredictable shooter': {
    name: 'Unpredictable Shooter',
    description: {
      pl: 'Podczas strzelania rzuć D6: na 1–3 bronie zyskują AP(+1), na 4–6 model zyskuje +1 do trafienia.',
      en: 'When shooting, roll D6: on 1–3 gain AP(+1) on weapons, on 4–6 gain +1 to hit rolls instead.',
    },
  },
  'bounding aura': {
    name: 'Bounding Aura',
    description: {
      pl: 'Ten model i jego oddział zyskują Bounding (dodatkowy ruch D3+1" przy aktywacji).',
      en: 'This model and its unit gain Bounding (move up to D3+1" when activated).',
    },
  },
  'defensive growth aura': {
    name: 'Defensive Growth Aura',
    description: {
      pl: 'Ten model i jego oddział zyskują Defensive Growth (żetony co rundę dające premię do Defense).',
      en: 'This model and its unit gain Defensive Growth.',
    },
  },
  'furious aura': {
    name: 'Furious Aura',
    description: {
      pl: 'Ten model i jego oddział zyskują Furious (+1 trafienie na 6 podczas szarży).',
      en: 'This model and its unit gain Furious (+1 hit on unmodified 6 when charging).',
    },
  },
  'precision shooter aura': {
    name: 'Precision Shooter Aura',
    description: {
      pl: 'Ten model i jego oddział otrzymują +1 do rzutów na trafienie podczas strzelania.',
      en: 'This model and its unit get +1 to hit rolls when shooting.',
    },
  },
  'spell resistance aura': {
    name: 'Spell Resistance Aura',
    description: {
      pl: 'Ten model i jego oddział zyskują Spell Resistance (ignoruje rany od czarów na 2+, zwykłe na 6+).',
      en: 'This model and its unit gain Spell Resistance (ignore spell wounds on 2+, other wounds on 6+).',
    },
  },
  'precision debuff': {
    name: 'Precision Debuff',
    description: {
      pl: 'Raz na aktywację (przed atakiem) wybierz wrogi unit w 18" i LoS — otrzymuje raz -1 do trafienia podczas atakowania.',
      en: 'Once per activation before attacking, pick an enemy unit within 18" in LOS; it gets -1 to hit rolls once.',
    },
  },
  'regeneration buff': {
    name: 'Regeneration Buff',
    description: {
      pl: 'Raz na aktywację (przed atakiem) wybierz sojuszniczy unit w 12" — zyskuje raz zasadę Regeneration (5+ na zignorowanie rany).',
      en: 'Once per activation before attacking, pick a friendly unit within 12"; it gains Regeneration once.',
    },
  },
  spawn: {
    name: 'Spawn({X})',
    description: {
      pl: 'Raz na grę podczas aktywacji wystaw nowy oddział {X} w pełni w 6" od tego modelu (nie może przejmować ani kontestować celów w tej rundzie).',
      en: 'Once per game when activated, place a new unit of {X} fully within 6" (cannot seize or contest objectives that round).',
    },
  },
  'enhanced infected aura': {
    name: 'Enhanced Infected Aura',
    description: {
      pl: 'Ten model i jego oddział zyskują Enhanced Infected (dodatkowa rana na 1 w Defense celu zawsze).',
      en: 'This model and its unit gain Enhanced Infected.',
    },
  },
  'no retreat aura': {
    name: 'No Retreat Aura',
    description: {
      pl: 'Ten model i jego oddział zyskują zasadę No Retreat.',
      en: 'This model and its unit gain No Retreat.',
    },
  },
  'thrust in melee aura': {
    name: 'Thrust in Melee Aura',
    description: {
      pl: 'Ten model i jego oddział zyskują Thrust (+1 do trafienia i AP(+1) przy szarży) na broniach w walce wręcz.',
      en: 'This model and its unit gain Thrust (+1 to hit and AP(+1) when charging) on weapons in melee.',
    },
  },
  'unpredictable shooter aura': {
    name: 'Unpredictable Shooter Aura',
    description: {
      pl: 'Ten model i jego oddział zyskują Unpredictable Shooter (przy strzelaniu D6: 1–3 AP(+1), 4–6 +1 do trafienia).',
      en: 'This model and its unit gain Unpredictable Shooter (roll D6 when shooting: 1–3 AP(+1), 4–6 +1 to hit).',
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
