import { daysBetween } from './dates.js';
import { newestFirst } from './pattern.js';
import { suggest } from './suggestions.js';

export const MAX_OPEN = 3;
export const QUIET_DAYS = 30;
export const AFTER = 3;

const same = (a, b) => a.stage === b.stage && a.cause === b.cause;

/** Suggestions for patterns that have no open fix and were not dismissed in the last 30 days. */
export function offered(patterns, fixes, today) {
  const room = MAX_OPEN - fixes.filter((f) => f.status === 'open').length;
  return patterns
    .filter((p) => !fixes.some((f) => same(f, p) && (f.status === 'open'
      || (f.status === 'dismissed' && daysBetween(f.date, today) < QUIET_DAYS))))
    .slice(0, Math.max(0, room))
    .map((p) => ({ stage: p.stage, cause: p.cause, ...suggest(p) }));
}

const count = (entries, fix) => entries.filter((e) => same(e, fix)).length;

/** Counts before and after a done fix. "Later" means saved after the fix was marked done. */
export function didItHelp(fix, entries) {
  const before = entries.filter((e) => e.savedAt <= fix.doneAt);
  const after = entries.filter((e) => e.savedAt > fix.doneAt);
  if (after.length < AFTER) return { ready: false, waiting: AFTER - after.length };
  const recent = newestFirst(before).slice(0, 20);
  const was = count(recent, fix);
  const now = count(after, fix);
  const fewer = now * recent.length < was * after.length;
  return {
    ready: true,
    text: `${was} of ${recent.length} before, ${now} of ${after.length} since. ${fewer ? 'Early, but promising.' : 'No clear change yet.'}`,
  };
}
