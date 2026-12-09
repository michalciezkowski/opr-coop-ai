import assert from 'node:assert/strict';
import { beforeEach, describe, it } from 'node:test';
import { parseArmyForgeRoster, resetUnitIdCounter } from '../src/parser.ts';

const ROSTER_1_GFF = `++ Dark Brothers & Blessed Sisters 1,2k - Dark Brothers (v3.6.1), Blessed Sisters (v3.6.1) [GFF 1200pts] [12 Units] ++

Dark Master Brother [1] Q3+ D3+ | 220pts | Hero, Tough(9), Fearless, Darkborn
Burst Heavy Rifle (18", A6, AP(1)), Energy Sword (A6, Rending)

High Sister [1] Q4+ D4+ | 155pts | Hero, Tough(9), Devout
Burst Battle Rifle (24", A6), Energy Sword (A6, Rending)

Dark Battle Brother [1] Q3+ D3+ | 70pts | Fearless, Darkborn, Tough(3)
Heavy Rifle (18", A2, AP(1)), Strike (A2)

Dark Pathfinder Sniper [1] Q4+ D4+ | 70pts | Strider, Fearless, Scout, Stealth, Darkborn, Tough(3)
Anti-Matter-Sniper Carbine (24", A1, AP(1), Deadly(2), Reliable, Smash), Strike (A2)

Dark Assault Brother [1] Q3+ D3+ | 95pts | Fearless, Darkborn, Tough(3)
Assault Flamer (6", A2, Blast(3), Reliable, Assault), Strike (A2)

Dark Support Brother [1] Q3+ D3+ | 150pts | Relentless, Fearless, Darkborn, Tough(3)
Strike (A2), Heavy Machinegun (30", A6, AP(1))

3x Warrior Sister [1] Q4+ D4+ | 45pts | Devout, Tough(3)
Battle Rifle (24", A2), Strike (A2)

Assault Sister [1] Q4+ D4+ | 80pts | Flying, Devout, Furious, Tough(3)
Pistol (12", A2, Assault), Energy Sword (A2, Rending)

Support Sister [1] Q4+ D4+ | 130pts | Devout, Relentless, Tough(3)
Strike (A2), Heavy Machinegun (30", A6, AP(1))

Support Sister [1] Q4+ D4+ | 95pts | Devout, Relentless, Tough(3)
Heavy Flamer (12", A2, AP(1), Blast(3), Reliable), Strike (A2)`;

const ROSTER_2_SISTERS = `++ Blessed Sisters (v3.6.1) [GF 2000pts] [10 Units] ++

Celestial High Sister [1] Q3+ D4+ | 65pts | Hero, Tough(3), Devout, Armor(3+)
Hand Weapon (A3)

Fanatic Superior [1] Q5+ D5+ | 80pts | Devout, Fearless, Hero, Piercing Charge, Tough(3), Fast Aura
Great Chain-Sword (A4, Shred)
| Joined to:
Fanatic Sisters [10] Q5+ D5+ | 150pts | 10x Fearless, 10x Devout, 10x Piercing Charge
10x Dual Arc-Flails (A2)

Warrior Sisters [10] Q4+ D4+ | 265pts | 10x Devout, Regeneration Aura
8x Battle Rifle (24", A1), 10x Strike (A1), 2x Heavy Machinegun (30", A3, AP(1))

Warrior Sisters [10] Q4+ D4+ | 245pts | 10x Devout, Regeneration Aura
8x Battle Rifle (24", A1), 10x Strike (A1), 2x Heavy Flamer (12", A1, AP(1), Blast(3), Reliable)

Assault Sisters [10] Q4+ D4+ | 390pts | 10x Flying, 10x Devout, 10x Furious
8x Pistol (12", A1, Assault), 10x Energy Sword (A1, Rending), 2x Burst Plasma Pistol (12", A2, AP(2), Assault)

Vanguard Snipers [3] Q4+ D4+ | 130pts | 3x Scout, 3x Strider, 3x Devout, 3x Stealth
3x Strike (A1), 3x Sniper Rifle (30", A1, AP(1), Reliable, Takedown)

Vanguard Snipers [3] Q4+ D4+ | 125pts | 3x Scout, 3x Strider, 3x Devout, 3x Stealth
3x Flame-Sniper Carbine (18", A1, Blast(3), Reliable), 3x Strike (A1)

Biker Fanatics [6] Q5+ D5+ | 300pts | 6x Fast, 6x Fearless, Tough(3), 6x Devout, 6x Piercing Charge
6x Assault Bike-Rifle (12", A2, Assault), 6x Chain-Sword (A1, Shred)

Exo-Suit [1] Q4+ D3+ | 100pts | Fear(1), Tough(6), Devout
Energy Mace (A1, AP(1), Blast(3)), Stomp (A2, AP(1))

APC [1] Q4+ D3+ | 150pts | Devout, Fast, Tough(6), Transport(11)
Hull Burst Cyclic Rifle (18", A3, Ignores Cover, Surge), Overrun (A2, Thrust)`;

const ROSTER_3_ORCS = `++ Orc Marauders (v3.6.1) [GF 1965pts] [10 Units] ++

Orc Leader [1] Q4+ D5+ | 60pts | Hero, Tough(3), Bad Shot, Ferocious, Flying
Carbine (18", A2), Hand Weapon (A1), Carbine-Mod (18", A2)

Orc Warriors [10] Q4+ D5+ | 225pts | 10x Bad Shot, 10x Ferocious
8x Pistol (12", A1, Assault), 10x Hand Weapon (A1), 2x Assault Lightning Gun (9", A3, Assault, Unstoppable)

Berserker Leader [1] Q4+ D6+ | 70pts | Hero, Protected, Tough(3), Ferocious, Strider, Enhanced Ferocious Aura
Dual Berserker Claws (A4)
| Joined to:
Berserkers [5] Q4+ D6+ | 100pts | 5x Protected, 5x Ferocious, 5x Strider, Speed Feat Aura
5x Dual Berserker Claws (A2)

Infiltrator Snipers [3] Q4+ D5+ | 105pts | 3x Scout, 3x Stealth, 3x Strider, 3x Bad Shot, 3x Ferocious
3x Strike (A1), 3x Sniper Carbine (18", A2, Reliable, Takedown)

Specialists [3] Q4+ D5+ | 120pts | 3x Bad Shot, 3x Ferocious, 3x Relentless
3x Bomb Spear (A1, AP(4), Deadly(3))

Veteran Specialists [3] Q3+ D4+ | 205pts | 3x Bad Shot, 3x Ferocious, 3x Relentless
3x Strike (A1), 2x Killer-Rocket Pod (18", A3, AP(1), Pierce), Rocket Launcher (18", A1, AP(2), Deadly(3))

Berserker Beast Riders [3] Q4+ D6+ | 170pts | 3x Bounding, 3x Ferocious, 3x Impact(2), 3x Protected, Tough(3), 3x Strider
3x Dual Berserker Claws (A2)

Truck [1] Q4+ D3+ | 230pts | Fast, Ferocious, Tough(6), Transport(11), Agile, Armor(2+)
Pintle Burst Carbine (9", A4, Assault), Overrun (A2, Thrust), Heavy Machinegun (30", A3, AP(1))

Assault Buggy [1] Q4+ D3+ | 315pts | Fast, Ferocious, Tough(9), Armor(2+)
Overrun (A3, Thrust), Mega-MG (36", A3, AP(2)), Track-Loader RPG (18", A6, AP(2))

Combat Walker [1] Q4+ D2+ | 365pts | Fear(2), Tough(12), Ferocious
Stomp (A4, AP(1)), Walker Combat Claw (A4, AP(2)), Heavy Machinegun (30", A6, AP(1))`;

const ROSTER_4_INQUISITION = `++ Human Inquisition (v3.6.1) [GF 1960pts] [10 Units] ++

Inquisitorial Officer [1] Q4+ D5+ | 120pts | Inquisitorial Agent, Hero, Tough(3), Caster(2)
Loremaster Staff (A2, Spell Amplifier)

Breacher Guard [10] Q5+ D5+ | 210pts | 10x Inquisitorial Agent
10x Strike (A1), 10x Shotgun (12", A2, AP(1))

Inquisitor [1] Q3+ D3+ | 105pts | Hero, Tough(3), Inquisitorial Agent
Hand Weapon (A1), Burst Battle Rifle (24", A3)
| Joined to:
Breacher Guard [10] Q5+ D5+ | 210pts | 10x Inquisitorial Agent
7x Battle Rifle (24", A1), 9x Strike (A1), 2x Heavy Machinegun (30", A3, AP(1)), Sgt. Pistol (12", A1, Assault), Sgt. Hand Weapon (A1)

Riot Judges [5] Q4+ D4+ | 90pts | 5x Inquisitorial Agent, 5x Fortified
5x Chain-Sword (A1, Shred)

2x Gunsmith Henchmen [3] Q4+ D4+ | 160pts | 3x Inquisitorial Agent, 3x Unpredictable Shooter
3x Strike (A1), 3x Burst Carbine (18", A4)

2x Assassin Henchmen [3] Q3+ D4+ | 180pts | 3x Inquisitorial Agent, 3x Evasive, 3x Spell Resistance, 3x Teleport
3x Dual Needle Swords (A4, Bane)

Combat Walker [1] Q4+ D3+ | 230pts | Fear(1), Inquisitorial Agent, Tough(6), Scout
Stomp (A2, AP(1)), Heavy Machinegun (30", A6, AP(1))

Combat Vehicle [1] Q4+ D3+ | 315pts | Fast, Inquisitorial Agent, Tough(9)
Overrun (A3, Thrust), Twin Flamer Cannon (18", A2, AP(1), Blast(3), Reliable), Hull Heavy Machinegun (30", A3, AP(1))`;

describe('parseArmyForgeRoster', () => {
  beforeEach(() => {
    resetUnitIdCounter();
  });

  it('parsuje rozpiske 1 (GFF 1200pts, 12 unitow z mnoznikiem 3x)', () => {
    const parsed = parseArmyForgeRoster(ROSTER_1_GFF);
    assert.equal(parsed.expectedUnitCount, 12);
    assert.equal(parsed.units.length, 12);
    assert.equal(parsed.warnings.length, 0);

    const warriorSisters = parsed.units.filter((u) => u.name.startsWith('Warrior Sister'));
    assert.deepEqual(
      warriorSisters.map((u) => u.name),
      ['Warrior Sister #1', 'Warrior Sister #2', 'Warrior Sister #3'],
    );

    const supportSisters = parsed.units.filter((u) => u.name === 'Support Sister');
    assert.equal(supportSisters.length, 2);
    assert.match(supportSisters[0].profiles[0].weapons, /Heavy Machinegun/);
    assert.match(supportSisters[1].profiles[0].weapons, /Heavy Flamer/);
  });

  it('parsuje rozpiske 2 (Blessed Sisters 2000pts, 10 unitow z Joined to)', () => {
    const parsed = parseArmyForgeRoster(ROSTER_2_SISTERS);
    assert.equal(parsed.expectedUnitCount, 10);
    assert.equal(parsed.units.length, 10);
    assert.equal(parsed.warnings.length, 0);

    const joined = parsed.units[1];
    assert.equal(joined.name, 'Fanatic Superior + Fanatic Sisters');
    assert.equal(joined.profiles.length, 2);
    assert.equal(joined.profiles[0].modelCount, 1);
    assert.equal(joined.profiles[1].modelCount, 10);
    assert.match(joined.profiles[0].weapons, /Great Chain-Sword/);
    assert.match(joined.profiles[1].weapons, /Dual Arc-Flails/);
  });

  it('parsuje rozpiske 3 (Orc Marauders 1965pts, 10 unitow z Joined to)', () => {
    const parsed = parseArmyForgeRoster(ROSTER_3_ORCS);
    assert.equal(parsed.expectedUnitCount, 10);
    assert.equal(parsed.units.length, 10);
    assert.equal(parsed.warnings.length, 0);

    const joined = parsed.units[2];
    assert.equal(joined.name, 'Berserker Leader + Berserkers');
    assert.equal(joined.profiles.length, 2);
  });

  it('parsuje rozpiske 4 (Human Inquisition 1960pts, 10 unitow z Joined to i dwoma mnoznikami 2x)', () => {
    const parsed = parseArmyForgeRoster(ROSTER_4_INQUISITION);
    assert.equal(parsed.expectedUnitCount, 10);
    assert.equal(parsed.units.length, 10);
    assert.equal(parsed.warnings.length, 0);

    assert.equal(parsed.units[2].name, 'Inquisitor + Breacher Guard');
    assert.equal(parsed.units[2].profiles.length, 2);

    const gunsmiths = parsed.units.filter((u) => u.name.startsWith('Gunsmith Henchmen'));
    assert.deepEqual(
      gunsmiths.map((u) => u.name),
      ['Gunsmith Henchmen #1', 'Gunsmith Henchmen #2'],
    );

    const assassins = parsed.units.filter((u) => u.name.startsWith('Assassin Henchmen'));
    assert.deepEqual(
      assassins.map((u) => u.name),
      ['Assassin Henchmen #1', 'Assassin Henchmen #2'],
    );
  });

  it('obsluguje niestandardowy tekst jako fallback bez rzucania bledu', () => {
    const parsed = parseArmyForgeRoster('Custom Squad\nLasguns (24", A1)');
    assert.equal(parsed.units.length, 1);
    assert.equal(parsed.units[0].name, 'Custom Squad');
    assert.equal(parsed.units[0].profiles[0].weapons, 'Lasguns (24", A1)');
    assert.equal(parsed.warnings.length, 1);
  });
});
