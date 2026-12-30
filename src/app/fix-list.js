import { h, button, field } from '../core/dom.js';
import { newId } from '../core/files.js';
import { offered, didItHelp, MAX_OPEN } from '../rules/fixes.js';
import { dayOf } from '../rules/dates.js';

const chapters = (c) => h('p', { class: 'hint' }, `Read chapter ${c}.`);

export function fixList(ctx, patterns) {
  const { fixes, entries } = ctx.store.data;
  const today = dayOf(ctx.now());
  const open = fixes.filter((f) => f.status === 'open');
  const done = fixes.filter((f) => f.status === 'done');
  const change = async (fn) => {
    await ctx.store.update((d) => fn(d.fixes));
    ctx.rerender();
  };
  const make = (from, status) => ({ id: newId(), ...from, status, date: today, doneAt: 0, updatedAt: ctx.now() });
  const set = (fix, values) => change((all) => Object.assign(all.find((f) => f.id === fix.id), values, { updatedAt: ctx.now(), sample: false }));

  const suggestion = (s) => {
    const action = h('textarea', { rows: 2, value: s.action, maxlength: 200 });
    const read = () => ({ stage: s.stage, cause: s.cause, action: action.value.trim() || s.action, done: s.done, chapter: s.chapter });
    return h('li', { class: 'card suggested' }, field(`Suggested for ${s.stage}, ${s.cause}`, action), h('p', null, s.done), chapters(s.chapter),
      h('div', { class: 'row' }, button('Add to my list', () => change((all) => all.push(make(read(), 'open'))), 'primary'),
        button('Dismiss for 30 days', () => change((all) => all.push(make(read(), 'dismissed'))))));
  };
  const openItem = (f) => {
    const action = h('textarea', { rows: 2, value: f.action, maxlength: 200, onchange: () => set(f, { action: action.value.trim() || f.action }) });
    return h('li', { class: 'card' }, field(`${f.stage}, ${f.cause}`, action), h('p', null, f.done), chapters(f.chapter),
      h('div', { class: 'row' }, button('Done', () => set(f, { status: 'done', date: today, doneAt: ctx.now() }), 'primary'),
        button('Dismiss', () => set(f, { status: 'dismissed', date: today }))));
  };
  const fixed = (f) => {
    const help = didItHelp(f, entries);
    return h('li', { class: 'card' }, h('p', null, h('strong', null, f.action), ` Done ${f.date}.`),
      h('p', null, help.ready ? help.text : `Did it help? ${help.waiting} more entries to tell.`));
  };
  return [
    h('h2', null, "This week's fixes"),
    h('ul', { class: 'fixes' }, open.map(openItem), offered(patterns, fixes, today).map(suggestion)),
    !open.length && !offered(patterns, fixes, today).length && h('p', null, `Nothing to fix yet. Up to ${MAX_OPEN} fixes show here.`),
    done.length > 0 && [h('h2', null, 'Things I fixed'), h('ul', { class: 'fixes' }, done.map(fixed))],
  ];
}
