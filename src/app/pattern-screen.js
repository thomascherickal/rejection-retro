import { h, button } from '../core/dom.js';
import { emptyState } from '../ui/empty.js';
import { findPatterns } from '../rules/pattern.js';
import { fixList } from './fix-list.js';
import { past } from './past.js';

const card = (p) => h('li', { class: 'card pattern' },
  h('h3', null, `${p.possible ? 'A possible pattern' : 'A pattern'}: ${p.stage}, ${p.cause}${p.topic ? `, ${p.topic}` : ''}`),
  h('p', null, `${p.count} of your last ${p.of}.`),
  p.possible && h('p', null, 'Most of these are guesses. ', h('a', { href: '#/feedback' }, 'Ask one recruiter for feedback.')));

export function patternScreen(ctx) {
  const { entries, settings } = ctx.store.data;
  if (!entries.length) {
    return [h('h1', null, 'The pattern'), emptyState(ctx, 'Nothing logged yet',
      'After five entries, the app looks for one thing you can fix.', 'Log one', () => ctx.go(''))];
  }
  const found = findPatterns(entries);
  const toggle = async () => {
    await ctx.store.update((d) => { d.settings.hidePast = !d.settings.hidePast; });
    ctx.rerender();
    ctx.announce(ctx.store.data.settings.hidePast ? 'Past entries hidden.' : 'Past entries shown.');
  };
  return [
    h('h1', null, 'The pattern'),
    found.needed
      ? h('p', { class: 'note' }, `Not enough to call a pattern yet. ${found.needed} more needed.`)
      : found.patterns.length
        ? h('ul', { class: 'patterns' }, found.patterns.map(card))
        : h('p', { class: 'note' }, 'No single cause stands out.'),
    fixList(ctx, found.patterns),
    h('p', null, button(settings.hidePast ? 'Show past entries' : 'Hide past entries', toggle)),
    !settings.hidePast && past(ctx),
  ];
}
