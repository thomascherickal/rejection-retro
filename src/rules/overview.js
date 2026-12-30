import { STAGES, CAUSES } from './lists.js';
import { newestFirst } from './pattern.js';
import { daysBetween } from './dates.js';

export function grid(entries) {
  const stages = STAGES.filter((s) => entries.some((e) => e.stage === s));
  const causes = CAUSES.filter((c) => entries.some((e) => e.cause === c));
  const rows = causes.map((cause) => ({ cause, counts: stages.map((stage) => entries.filter((e) => e.stage === stage && e.cause === cause).length) }));
  return { stages, rows };
}

/** How many of the last ten ended later than the screen. */
export function reach(entries) {
  const last = newestFirst(entries).slice(0, 10);
  return { past: last.filter((e) => STAGES.indexOf(e.stage) > 1).length, of: last.length };
}

export const heavyWeek = (entries, today) => entries.filter((e) => {
  const age = daysBetween(e.date, today);
  return age >= 0 && age < 7;
}).length >= 3;

export const FEEDBACK = {
  subject: 'A short question after my application',
  body: 'Hi [name],\n\nThank you for considering me for [role] at [company]. If you have a minute, what is one thing that would have made my application stronger?\n\nNo worries if you cannot say.',
};
