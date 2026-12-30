import { describe, it, expect } from 'vitest';
import { findPatterns } from '../../src/rules/pattern.js';

let n = 0;
const e = (cause, stage = 'Screen', extra = {}) => ({ id: `e${n += 1}`, stage, cause, date: '2027-01-10', told: true, topic: '', ...extra });
const comp = (k) => Array.from({ length: k }, () => e('Compensation'));
const others = (k) => ['Team fit', 'No reply', 'Do not know', 'Experience level', 'Story or communication', 'Missing skill']
  .flatMap((cause) => ['Application', 'Offer'].map((stage) => e(cause, stage))).slice(0, k);

describe('the worked examples', () => {
  it('4 entries: 1 more needed', () => {
    expect(findPatterns(comp(4))).toMatchObject({ needed: 1, patterns: [] });
  });
  it('3 of 6 is a pattern', () => {
    const found = findPatterns([...comp(3), e('Team fit', 'Skills round'), e('Team fit', 'Team round'), e('No reply', 'Application')]);
    expect(found.patterns).toEqual([expect.objectContaining({ stage: 'Screen', cause: 'Compensation', count: 3, of: 6 })]);
  });
  it('2 of 5 is never a pattern', () => {
    expect(findPatterns([...comp(2), ...others(3)]).patterns).toEqual([]);
  });
  it('3 of 11 is not, and exactly 30% is', () => {
    expect(findPatterns([...comp(3), ...others(8)]).patterns).toEqual([]);
    expect(findPatterns([...comp(3), ...others(7)]).patterns).toHaveLength(1);
  });
  it('closed roles are left out', () => {
    expect(findPatterns([...comp(4), ...[1, 2, 3].map(() => e('Role closed or filled'))])).toMatchObject({ considered: 4, needed: 1 });
  });
  it('names the topic when half of the group shares it', () => {
    const skills = ['System Design', 'system  design ', 'SQL', ''].map((topic) => e('Skills performance', 'Skills round', { topic }));
    expect(findPatterns([...skills, ...others(2)]).patterns[0].topic).toBe('system design');
  });
  it('2 guesses of 3 make a possible pattern', () => {
    const entries = [...[false, false, true].map((told) => e('Compensation', 'Screen', { told })), ...others(2)];
    expect(findPatterns(entries).patterns[0].possible).toBe(true);
  });
  it('counts the latest 20 by date, later saved first on a tie', () => {
    const old = [e('Compensation', 'Screen', { date: '2027-01-01' }), ...comp(2).map((x) => ({ ...x, date: '2027-01-02' }))];
    const filler = Array.from({ length: 22 }, () => e('Role closed or filled'));
    expect(findPatterns([...old, ...filler.slice(0, 18), ...comp(2)])).toMatchObject({ considered: 2 });
    const tie = [e('Compensation'), ...filler.slice(0, 20)];
    expect(findPatterns(tie).considered).toBe(0);
  });
});
