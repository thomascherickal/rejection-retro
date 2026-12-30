import { describe, it, expect } from 'vitest';
import { findPatterns } from '../../src/rules/pattern.js';
import { topics, topicKey, STAGES, CAUSES } from '../../src/rules/lists.js';
import { suggest } from '../../src/rules/suggestions.js';
import { offered, didItHelp } from '../../src/rules/fixes.js';
import { grid, reach, heavyWeek } from '../../src/rules/overview.js';

const e = (stage, cause, extra) => ({ stage, cause, date: '2027-01-10', told: true, topic: '', savedAt: 1, ...extra });
const p = { stage: 'Screen', cause: 'Compensation', topic: '' };

describe('patterns at the edges', () => {
  it('shows at most two, largest then most recent', () => {
    const group = (cause, date) => [1, 2, 3].map(() => e('Screen', cause, { date }));
    const found = findPatterns([...group('Compensation', '2027-01-01'), ...group('No reply', '2027-01-03'), ...group('Team fit', '2027-01-02')]);
    expect(found.patterns.map((x) => x.cause)).toEqual(['No reply', 'Team fit']);
  });
  it('names no topic below half, or for other causes', () => {
    const skill = (topic) => e('Skills round', 'Missing skill', { topic });
    expect(findPatterns([skill('a'), skill('a'), skill('b'), skill(''), skill('')]).patterns[0].topic).toBe('');
    expect(findPatterns([1, 2, 3, 4, 5].map(() => skill(''))).patterns[0].topic).toBe('');
    expect(findPatterns([1, 2, 3, 4, 5].map(() => e('Screen', 'No reply', { topic: 'a' }))).patterns[0].topic).toBe('');
  });
  it('treats topics alike whatever the case or spaces', () => {
    expect(topics([{ topic: 'SQL  joins' }, { topic: 'sql joins ' }, { topic: '' }, {}, { topic: 'API' }])).toEqual(['API', 'sql joins']);
    expect(topicKey(undefined)).toBe('');
  });
});

describe('fixes', () => {
  it('has a first fix for every stage and cause', () => {
    for (const stage of STAGES) for (const cause of CAUSES.filter((c) => c !== 'Role closed or filled')) expect(suggest({ stage, cause }).action).toBeTruthy();
    expect(suggest({ stage: 'Skills round', cause: 'Skills performance', topic: 'SQL' }).action).toContain('Practise SQL for ten minutes');
    expect(suggest(p).done).toMatch(/^Done when /);
    expect(suggest({ stage: 'Skills round', cause: 'Missing skill' }).action).toContain('the topic');
  });
  it('asks you to find out more when the cause is unknown, whatever the round', () => {
    for (const stage of ['Skills round', 'Story round']) {
      expect(suggest({ stage, cause: 'Do not know' }).action).toContain('feedback request');
      expect(suggest({ stage, cause: 'No reply' }).action).toContain('Follow up once');
    }
  });
  it('offers at most three open and hides a dismissed one for 30 days', () => {
    const fix = (status, date, stage = 'Screen') => ({ stage, cause: 'Compensation', status, date });
    expect(offered([p], [], '2027-02-01')).toHaveLength(1);
    expect(offered([p], [fix('open', '2027-01-01')], '2027-02-01')).toEqual([]);
    expect(offered([p], [fix('dismissed', '2027-01-03')], '2027-02-01')).toEqual([]);
    expect(offered([p], [fix('done', '2027-01-03')], '2027-02-01')).toEqual([]);
    expect(offered([p], [fix('dismissed', '2027-01-02')], '2027-02-01')).toHaveLength(1);
    expect(offered([p], ['Offer', 'Application', 'Team round'].map((s) => fix('open', '2027-01-01', s)), '2027-02-01')).toEqual([]);
  });
  it('compares counts after three later entries without claiming a cause', () => {
    const comp = (savedAt) => e('Screen', 'Compensation', { savedAt });
    const other = (savedAt) => e('Offer', 'No reply', { savedAt });
    const fix = { ...p, doneAt: 10 };
    const before = [comp(1), comp(2), comp(3), other(4), other(5), other(6)];
    expect(didItHelp(fix, [...before, other(11), other(12)])).toEqual({ ready: false, waiting: 1 });
    expect(didItHelp(fix, [...before, other(11), other(12), other(13)]).text).toBe('3 of 6 before, 0 of 3 since. Early, but promising.');
    expect(didItHelp(fix, [...before, comp(11), comp(12), other(13)]).text).toContain('No clear change yet.');
  });
});

describe('the whole picture', () => {
  it('counts a grid, how far entries reached and a heavy week', () => {
    const entries = [e('Screen', 'No reply'), e('Offer', 'No reply', { date: '2027-01-04' }), e('Application', 'Team fit', { date: '2027-01-03' })];
    expect(grid(entries)).toEqual({ stages: ['Application', 'Screen', 'Offer'], rows: [{ cause: 'Team fit', counts: [1, 0, 0] }, { cause: 'No reply', counts: [0, 1, 1] }] });
    expect(reach(entries)).toEqual({ past: 1, of: 3 });
    expect(heavyWeek(entries, '2027-01-10')).toBe(false);
    expect(heavyWeek(entries, '2027-01-09')).toBe(false);
    expect(heavyWeek([...entries, entries[0]], '2027-01-10')).toBe(true);
  });
});
