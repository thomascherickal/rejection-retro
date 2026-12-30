import { CLOSED, TOPIC_CAUSES, topicKey } from './lists.js';

export const WINDOW = 20;
export const NEEDED = 5;

/** Newest first. Entries are stored in the order saved, so a later one wins a tie on date. */
export const newestFirst = (entries) => entries.map((e, i) => [e, i])
  .sort(([a, i], [b, j]) => b.date.localeCompare(a.date) || j - i)
  .map(([e]) => e);

function topicOf(group) {
  if (!TOPIC_CAUSES.includes(group[0].cause)) return '';
  const counts = new Map();
  for (const e of group) if (topicKey(e.topic)) counts.set(topicKey(e.topic), (counts.get(topicKey(e.topic)) ?? 0) + 1);
  const [top, n] = [...counts].sort((a, b) => b[1] - a[1])[0] ?? ['', 0];
  return n >= 2 && n * 2 >= group.length ? top : '';
}

export function findPatterns(entries) {
  const considered = newestFirst(entries).slice(0, WINDOW).filter((e) => e.cause !== CLOSED);
  if (considered.length < NEEDED) return { considered: considered.length, needed: NEEDED - considered.length, patterns: [] };
  const groups = new Map();
  for (const e of considered) {
    const key = `${e.stage}|${e.cause}`;
    groups.set(key, [...(groups.get(key) ?? []), e]);
  }
  // `considered` is newest first, so a stable sort by size breaks ties by recency.
  const patterns = [...groups.values()]
    .filter((g) => g.length >= 3 && g.length * 10 >= considered.length * 3)
    .sort((a, b) => b.length - a.length)
    .slice(0, 2)
    .map((g) => ({
      stage: g[0].stage, cause: g[0].cause, count: g.length, of: considered.length, topic: topicOf(g),
      possible: g.filter((e) => !e.told).length * 2 > g.length,
    }));
  return { considered: considered.length, needed: 0, patterns };
}
