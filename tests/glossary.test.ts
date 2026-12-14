import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { lookupRuleDescription, splitTopLevelCommaList } from '../src/rules-glossary.ts';
import { renderRulesListWithTips, renderWeaponsWithTips } from '../src/ui-helpers.ts';

describe('rules-glossary', () => {
  it('dopasowuje zasady Core z parametrami (X) po polsku i angielsku', () => {
    const blastPl = lookupRuleDescription('Blast(3)', 'pl');
    assert.ok(blastPl);
    assert.equal(blastPl.title, 'Blast(3)');
    assert.match(blastPl.description, /razy 3/);

    const blastEn = lookupRuleDescription('Blast(3)', 'en');
    assert.ok(blastEn);
    assert.equal(blastEn.title, 'Blast(3)');
    assert.match(blastEn.description, /by 3/);

    const transportPl = lookupRuleDescription('Transport(11)', 'pl');
    assert.ok(transportPl);
    assert.equal(transportPl.title, 'Transport(11)');
    assert.match(transportPl.description, /do 11 modeli/);
  });

  it('usuwa prefiks mnoznika (np. 10x Devout, 3x Scout) i rozpoznaje zasady Blessed Sisters oraz Inquisitorial Agent', () => {
    const devout = lookupRuleDescription('10x Devout', 'pl');
    assert.ok(devout);
    assert.equal(devout.title, 'Devout');

    const purge = lookupRuleDescription('Purge', 'en');
    assert.ok(purge);
    assert.match(purge.description, /AP\(\+2\)/);

    const agent = lookupRuleDescription('10x Inquisitorial Agent', 'pl');
    assert.ok(agent);
    assert.equal(agent.title, 'Inquisitorial Agent');
    assert.match(agent.description, /1\/3/);
  });

  it('zwraca null dla nieznanych zasad z niezaczytanych army bookow (brak zgadywania)', () => {
    assert.equal(lookupRuleDescription('Unknown Alien Rule', 'pl'), null);
    assert.equal(lookupRuleDescription('30"', 'en'), null);
    assert.equal(lookupRuleDescription('A3', 'pl'), null);
  });

  it('dzieli listy broni i zasad po przecinku bez rozcinania nawiasow', () => {
    const parts = splitTopLevelCommaList(
      '8x Battle Rifle (24", A1), 2x Heavy Flamer (12", A1, AP(1), Blast(3), Reliable)',
    );
    assert.equal(parts.length, 2);
    assert.equal(parts[0], '8x Battle Rifle (24", A1)');
    assert.equal(parts[1], '2x Heavy Flamer (12", A1, AP(1), Blast(3), Reliable)');
  });

  it('usuwa licznik Nx z wyswietlanych zasad specjalnych, ale zachowuje go przy broniach', () => {
    const rulesHtml = renderRulesListWithTips('10x Fearless, 10 x Devout, 10x Piercing Charge', 'pl');
    assert.doesNotMatch(rulesHtml, /10\s*x/i);
    assert.match(rulesHtml, />Fearless</);
    assert.match(rulesHtml, />Devout</);
    assert.match(rulesHtml, />Piercing Charge</);

    const weaponsHtml = renderWeaponsWithTips('10x Dual Arc-Flails (A2)', 'pl');
    assert.match(weaponsHtml, /10x Dual Arc-Flails/);
  });
});
