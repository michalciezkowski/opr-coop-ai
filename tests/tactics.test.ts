import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createInitialGameState } from '../src/engine.ts';
import { MISSION_CARDS_DECK } from '../src/missions.ts';
import { parseArmyForgeRoster } from '../src/parser.ts';
import {
  ROUND_DOCTRINES,
  buildTacticalGuidance,
  classifyUnitRole,
  extractKeyTags,
  rollCasterSpell,
} from '../src/tactics.ts';

describe('tactics (Role classification & AI guidance)', () => {
  it('poprawnie klasyfikuje role dla jednostek z rozpisek ArmyForge', () => {
    const sample = `++ Test [GF 1000pts] [5 Units] ++

Vanguard Snipers [3] Q4+ D4+ | 130pts | 3x Scout, 3x Strider, 3x Stealth
3x Strike (A1), 3x Sniper Rifle (30", A1, AP(1), Reliable, Takedown)

Berserkers [5] Q4+ D6+ | 100pts | 5x Protected, 5x Ferocious, 5x Strider
5x Dual Berserker Claws (A2)

Biker Fanatics [6] Q5+ D5+ | 300pts | 6x Fast, 6x Fearless, Tough(3)
6x Assault Bike-Rifle (12", A2, Assault), 6x Chain-Sword (A1, Shred)

Combat Walker [1] Q4+ D2+ | 365pts | Fear(2), Tough(12), Ferocious
Stomp (A4, AP(1)), Heavy Machinegun (30", A6, AP(1))

Warrior Sisters [10] Q4+ D4+ | 265pts | 10x Devout
8x Battle Rifle (24", A1), 10x Strike (A1)`;

    const parsed = parseArmyForgeRoster(sample);
    assert.equal(parsed.units.length, 5);
    assert.equal(parsed.units[0].role, 'fire_support'); // Vanguard Snipers
    assert.equal(parsed.units[1].role, 'assault'); // Berserkers
    assert.equal(parsed.units[2].role, 'flanker'); // Biker Fanatics
    assert.equal(parsed.units[3].role, 'heavy'); // Combat Walker
    assert.equal(parsed.units[4].role, 'objective'); // Warrior Sisters
  });

  it('w GFF i AOFS wymaga Tough > 9 dla roli heavy i wrzuca strzelajace modele (6"-9") w rozpisce melee do Piechoty (objective)', () => {
    const gffDaemons = `++ Daemons of War - Daemons of War (v3.6.1) [GFF 1200pts] [4 Units] ++

War Champion [1] Q3+ D4+ | 150pts | Hero, Tough(9), Warbound
Great Blade (A6, AP(2))

Greater War Daemon [1] Q3+ D3+ | 310pts | Hero, Tough(18), Warbound
Hell Blade (A8, AP(2))

Blood Warrior [1] Q4+ D5+ | 50pts | Tough(3), Warbound
Hand Weapon (A3)

Flame Thrower [1] Q4+ D5+ | 65pts | Tough(3), Furious, Warbound
Flame Burst (9", A2, Blast(3)), Claws (A2)`;

    const parsedGff = parseArmyForgeRoster(gffDaemons);
    assert.equal(parsedGff.units[0].role, 'assault'); // Hero Tough(9) w GFF NIE jest heavy!
    assert.equal(parsedGff.units[1].role, 'heavy'); // Tough(18) > 9 -> heavy!
    assert.equal(parsedGff.units[2].role, 'assault'); // czysto melee -> assault
    assert.equal(parsedGff.units[3].role, 'objective'); // ma zasieg 9" w rozpisce melee -> Piechota (objective)!

    const aofsElves = `++ Darker Daughters - Dark Elves (v3.6.1) [AOFS 620pts] [3 Units] ++

High Priestess [1] Q3+ D5+ | 130pts | Hero, Tough(9)
Dual Daggers (A6)

Witch Warrior [1] Q4+ D6+ | 45pts | Tough(3)
Dual Daggers (A4)

Crossbow Scout [1] Q4+ D5+ | 55pts | Tough(3)
Hand Crossbow (6", A2), Dagger (A2)`;

    const parsedAofs = parseArmyForgeRoster(aofsElves);
    assert.equal(parsedAofs.units[0].role, 'assault'); // Hero Tough(9) w AOFS NIE jest heavy!
    assert.equal(parsedAofs.units[1].role, 'assault');
    assert.equal(parsedAofs.units[2].role, 'objective'); // 6" bron strzelecka -> Piechota (objective)!
  });

  it('wykrywa role fire_support dla Relentless z ciezka bronia', () => {
    const role = classifyUnitRole([
      {
        name: 'Support Sister',
        modelCount: 1,
        quality: 'Q4+',
        defense: 'D4+',
        points: 130,
        rules: 'Devout, Relentless, Tough(3)',
        weapons: 'Strike (A2), Heavy Machinegun (30", A6, AP(1))',
      },
    ]);
    assert.equal(role, 'fire_support');
  });

  it('generuje instrukcje z Anty-Korkiem, celami z broni, aktywna karta misji i Challenge Bonus', () => {
    const state = createInitialGameState();
    const decapitate = MISSION_CARDS_DECK.find((c) => c.code === '61')!;
    const unit = {
      id: 'u1',
      name: 'Vanguard Snipers',
      role: 'fire_support' as const,
      transportCapacity: null,
      embarkedInId: null,
      hasAmbush: false,
      inAmbushReserve: false,
      zone: 'left' as const,
      activity: 'active' as const,
      morale: 'normal' as const,
      profiles: [
        {
          name: 'Vanguard Snipers',
          modelCount: 3,
          quality: 'Q4+',
          defense: 'D4+',
          points: 130,
          rules: '3x Scout, 3x Stealth',
          weapons: '3x Sniper Rifle (30", A1, AP(1), Reliable, Takedown)',
        },
      ],
    };

    state.round = 2;
    state.missions = {
      ...state.missions,
      enabled: true,
      challengeBonusesEnabled: true,
      active: [{ card: decapitate }],
      playerVp: 3,
      aiVp: 1,
    };

    const guidance = buildTacticalGuidance(unit, state);
    assert.equal(guidance.role, 'fire_support');
    assert.equal(guidance.isEndgame, false);
    assert.match(guidance.corridorRule, /Strefa Lewa/);
    assert.match(guidance.antiBottleneckRule, /Anty-Korek/);
    assert.ok(guidance.missionDirectives.some((d) => d.includes('DECAPITATE')));
    assert.ok(guidance.targetPriorities[0].includes('DECAPITATE'));
    assert.ok(guidance.targetPriorities.some((t) => t.includes('Takedown')));
    assert.match(guidance.challengeBonus ?? '', /\+1 do rzutów na trafienie/);
  });

  it('przelacza role nieszczegolnie snajperskie w tryb FINAŁ w 4. rundzie', () => {
    const state = createInitialGameState();
    state.round = 4;
    const unit = {
      id: 'u2',
      name: 'Berserkers',
      role: 'assault' as const,
      transportCapacity: null,
      embarkedInId: null,
      hasAmbush: false,
      inAmbushReserve: false,
      zone: 'center' as const,
      activity: 'active' as const,
      morale: 'normal' as const,
      profiles: [
        {
          name: 'Berserkers',
          modelCount: 5,
          quality: 'Q4+',
          defense: 'D6+',
          points: 100,
          rules: '5x Ferocious',
          weapons: '5x Dual Berserker Claws (A2)',
        },
      ],
    };

    const guidance = buildTacticalGuidance(unit, state);
    assert.equal(guidance.isEndgame, true);
    assert.match(guidance.actionSteps[0], /FINAŁ/);
  });

  it('wykrywa role Transport, auto-laduje Fanatic Sisters [11] do APC Transport(11) i daje osobne instrukcje', () => {
    const roster = `++ Blessed Sisters [GF 500pts] [2 Units] ++

Fanatic Superior [1] Q5+ D5+ | 80pts | Devout, Fearless, Hero, Piercing Charge, Tough(3)
Great Chain-Sword (A4, Shred)
| Joined to:
Fanatic Sisters [10] Q5+ D5+ | 150pts | 10x Fearless, 10x Devout, 10x Piercing Charge
10x Dual Arc-Flails (A2)

APC [1] Q4+ D3+ | 150pts | Devout, Fast, Tough(6), Transport(11)
Hull Burst Cyclic Rifle (18", A3), Overrun (A2, Thrust)`;

    const parsed = parseArmyForgeRoster(roster);
    const fanatics = parsed.units[0];
    const apc = parsed.units[1];

    assert.equal(apc.role, 'transport');
    assert.equal(apc.transportCapacity, 11);
    assert.equal(fanatics.embarkedInId, apc.id);

    const apcTags = extractKeyTags(apc.profiles);
    assert.ok(apcTags.includes('Transport(11)'));
    assert.ok(apcTags.includes('Fast'));
    assert.ok(apcTags.includes('Tough(6)'));

    const state = createInitialGameState();
    state.units = parsed.units;

    const loadedGuidance = buildTacticalGuidance(apc, state);
    assert.match(loadedGuidance.actionSteps[0], /TRANSPORT ZAŁADOWANY/);
    assert.match(loadedGuidance.actionSteps[0], /Fanatic Superior \+ Fanatic Sisters/);

    const passengerGuidance = buildTacticalGuidance(fanatics, state);
    assert.match(passengerGuidance.actionSteps[0], /PASAŻER W TRANSPORCIE/);

    // Po wyladunku transport przechodzi w tryb wsparcia
    fanatics.embarkedInId = null;
    const emptyGuidance = buildTacticalGuidance(apc, state);
    assert.match(emptyGuidance.actionSteps[0], /PUSTY TRANSPORT/);
  });

  it('generuje pelny briefing taktyczny po angielsku gdy lang = en', () => {
    const state = createInitialGameState('en');
    const decapitate = MISSION_CARDS_DECK.find((c) => c.code === '61')!;
    const unit = {
      id: 'u-en',
      name: 'Vanguard Snipers',
      role: 'fire_support' as const,
      transportCapacity: null,
      embarkedInId: null,
      hasAmbush: false,
      inAmbushReserve: false,
      zone: 'right' as const,
      activity: 'active' as const,
      morale: 'normal' as const,
      profiles: [
        {
          name: 'Vanguard Snipers',
          modelCount: 3,
          quality: 'Q4+',
          defense: 'D4+',
          points: 130,
          rules: '3x Scout, 3x Stealth',
          weapons: '3x Sniper Rifle (30", A1, AP(1), Reliable, Takedown)',
        },
      ],
    };
    state.missions = {
      ...state.missions,
      enabled: true,
      active: [{ card: decapitate }],
    };

    const guidance = buildTacticalGuidance(unit, state);
    assert.equal(guidance.roleLabel, 'Fire Support / Sniper');
    assert.match(guidance.corridorRule, /Right Zone/);
    assert.match(guidance.antiBottleneckRule, /Anti-Bottleneck/);
    assert.ok(guidance.targetPriorities[0].includes('MISSION TARGET (DECAPITATE)'));
  });

  it('wstrzykuje numery znacznikow z kart, modyfikatory ruchu i postawe VP bezposrednio do krokow Ruch i Akcja', () => {
    const seize4 = MISSION_CARDS_DECK.find((c) => c.code === '14')!;
    const infiltrate = MISSION_CARDS_DECK.find((c) => c.code === '42')!;
    const flanker = {
      id: 'u-flank',
      name: 'Biker Sisters',
      role: 'flanker' as const,
      transportCapacity: null,
      embarkedInId: null,
      hasAmbush: false,
      inAmbushReserve: false,
      zone: 'left' as const,
      activity: 'active' as const,
      morale: 'normal' as const,
      profiles: [
        {
          name: 'Biker Sisters',
          modelCount: 3,
          quality: 'Q4+',
          defense: 'D4+',
          points: 150,
          rules: '3x Fast, 3x Tough(3)',
          weapons: '3x Bike-Rifles (24", A2)',
        },
      ],
    };

    const state = createInitialGameState('pl');
    state.round = 2;
    state.missions = {
      ...state.missions,
      enabled: true,
      active: [{ card: seize4 }, { card: infiltrate }],
      playerVp: 3,
      aiVp: 1,
    };

    const trailing = buildTacticalGuidance(flanker, state);
    assert.ok(trailing.actionSteps.some((s) => s.includes('POGOŃ ZA VP (AI przegrywa 1:3)')));
    assert.ok(trailing.actionSteps.some((s) => s.includes('[INFILTRATE]')));
    assert.ok(trailing.actionSteps.some((s) => s.includes('#4')));

    state.missions.aiVp = 5;
    state.lang = 'en';
    const leadingEn = buildTacticalGuidance(flanker, state);
    assert.ok(leadingEn.actionSteps.some((s) => s.includes('PROTECT VP LEAD (AI leading 5:3)')));
    assert.ok(leadingEn.actionSteps.some((s) => s.includes('#4')));
  });

  it('kieruje unit do sasiedniej strefy gdy oba znaczniki w jego strefie sa juz kontrolowane przez AI', () => {
    const state = createInitialGameState('pl');
    state.missions.enabled = false;
    // Lewa strefa (#1 i #4) w pelni opanowana przez AI, reszta neutralna
    state.objectives = state.objectives.map((o) =>
      o.zone === 'left' ? { ...o, owner: 'ai' } : o,
    );

    const leftUnit = {
      id: 'u-left',
      name: 'Warrior Sisters',
      role: 'objective' as const,
      transportCapacity: null,
      embarkedInId: null,
      hasAmbush: false,
      inAmbushReserve: false,
      zone: 'left' as const,
      activity: 'active' as const,
      morale: 'normal' as const,
      profiles: [
        {
          name: 'Warrior Sisters',
          modelCount: 10,
          quality: 'Q4+',
          defense: 'D4+',
          points: 200,
          rules: '10x Devout',
          weapons: '10x Battle Rifle (24", A1)',
        },
      ],
    };

    const guidance = buildTacticalGuidance(leftUnit, state);
    assert.match(guidance.corridorRule, /JUŻ opanowana przez AI/);
    assert.match(guidance.corridorRule, /Strefa Środek \(#2, #5\)/);
  });

  it('losuje czar Castera (D3+X) i dolacza Doktryne Rundy do briefingu', () => {
    const roll = rollCasterSpell('u-caster', 2, () => 0.7); // floor(0.7*3)+1 = 3 -> 3+2 = 5
    assert.equal(roll.d3, 3);
    assert.equal(roll.total, 5);

    const state = createInitialGameState('pl');
    state.doctrinesEnabled = true;
    state.currentDoctrine = ROUND_DOCTRINES[1]; // Szturm Totalny
    const casterUnit = {
      id: 'u-caster',
      name: 'Witch Sister',
      role: 'objective' as const,
      transportCapacity: null,
      embarkedInId: null,
      hasAmbush: false,
      inAmbushReserve: false,
      zone: 'center' as const,
      activity: 'active' as const,
      morale: 'normal' as const,
      profiles: [
        {
          name: 'Witch Sister',
          modelCount: 1,
          quality: 'Q3+',
          defense: 'D4+',
          points: 100,
          rules: 'Hero, Tough(3), Caster(2)',
          weapons: 'Hand Weapon (A3)',
        },
      ],
    };

    const guidance = buildTacticalGuidance(casterUnit, state);
    assert.equal(guidance.casterLevel, 2);
    assert.ok(guidance.doctrineNote?.includes('Szturm Totalny'));
    assert.ok(guidance.actionSteps[0].includes('Szturm Totalny'));
  });
});
