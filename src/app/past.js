import { h, button } from '../core/dom.js';
import { newestFirst } from '../rules/pattern.js';

export function past(ctx) {
  const remove = async (entry) => {
    await ctx.store.update((d) => { d.entries = d.entries.filter((e) => e.id !== entry.id); });
    ctx.toast('Entry removed.', async () => {
      await ctx.store.update((d) => d.entries.push(entry));
      ctx.rerender();
    });
    ctx.rerender();
  };
  return h('section', null, h('h2', null, 'Past entries'), h('ul', { class: 'past' }, newestFirst(ctx.store.data.entries).map((e) => h('li', { class: 'card' },
    h('p', null, h('strong', null, e.company), e.role && `, ${e.role}`, `. ${e.date}`),
    h('p', null, `${e.stage}, ${e.cause}${e.topic ? `, ${e.topic}` : ''}. ${e.told ? 'They told me.' : 'My guess.'}`),
    [['They said', e.said], ['Went well', e.well], ['Next time', e.next]].map(([label, text]) => text && h('p', { class: 'hint' }, `${label}: ${text}`)),
    button('Remove', () => remove(e))))));
}
