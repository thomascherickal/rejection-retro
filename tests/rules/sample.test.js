import { describe, it, expect } from 'vitest';
import { app } from '../../src/app/app.js';
import { clean } from '../../src/core/validate.js';
import { findPatterns } from '../../src/rules/pattern.js';

const { entries, fixes } = app.sample(new Date(2027, 0, 15, 10).getTime());
const distinct = (key) => new Set(entries.map((e) => e[key])).size;

describe('the sample data', () => {
  it('has ten times the original six rejections and still no fixes', () => {
    expect(entries).toHaveLength(60);
    expect(fixes).toEqual([]);
  });
  it('is valid, marked as sample and has unique ids', () => {
    expect(distinct('id')).toBe(60);
    for (const e of entries) {
      expect(clean(e, app.collections.entries)).toEqual(e);
      expect(e).toMatchObject({ sample: true, id: expect.stringMatching(/^sample-/) });
    }
  });
  it('spreads over every stage, most causes and many companies', () => {
    expect(distinct('stage')).toBe(6);
    expect(distinct('cause')).toBeGreaterThanOrEqual(6);
    expect(distinct('company')).toBeGreaterThanOrEqual(50);
    expect(distinct('role')).toBeGreaterThanOrEqual(6);
  });
  it('keeps one clear pattern', () => {
    expect(findPatterns(entries).patterns.map((p) => `${p.stage}, ${p.cause}`)).toEqual(['Screen, Compensation']);
  });
});
