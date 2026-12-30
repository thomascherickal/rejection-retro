import { h } from '../core/dom.js';
import { grid, reach } from '../rules/overview.js';
import { emptyState } from '../ui/empty.js';

export function pictureScreen(ctx) {
  const { entries } = ctx.store.data;
  if (!entries.length) {
    return [h('h1', null, 'The whole picture'), emptyState(ctx, 'Nothing to draw yet', 'Log an entry first.', 'Log one', () => ctx.go(''))];
  }
  const { stages, rows } = grid(entries);
  const { past, of } = reach(entries);
  const max = Math.max(...rows.flatMap((r) => r.counts));
  return [
    h('h1', null, 'The whole picture'),
    h('p', { class: 'lead' }, `${past} of your last ${of} got past the first screen.`),
    h('div', { class: 'scroll', tabindex: 0, role: 'region', 'aria-label': 'Stage by cause' },
      h('table', { class: 'grid-table' },
        h('caption', null, 'Entries by cause and stage. A thicker border means more.'),
        h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Cause'), stages.map((s) => h('th', { scope: 'col' }, s)))),
        h('tbody', null, rows.map((r) => h('tr', null, h('th', { scope: 'row' }, r.cause),
          r.counts.map((n) => h('td', { class: `heat${n ? Math.ceil((n / max) * 3) : 0}` }, String(n)))))))),
  ];
}
