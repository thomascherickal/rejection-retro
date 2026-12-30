import { h, button, field, select } from '../core/dom.js';
import { loadSample } from '../ui/empty.js';
import { newId } from '../core/files.js';
import { STAGES, CAUSES, TOPIC_CAUSES, topics } from '../rules/lists.js';
import { heavyWeek } from '../rules/overview.js';
import { dayOf } from '../rules/dates.js';

const choices = (label, list) => select('', [['', label], ...list]);

export function logScreen(ctx) {
  const { entries } = ctx.store.data;
  const today = dayOf(ctx.now());
  const company = h('input', { maxlength: 100 });
  const role = h('input', { maxlength: 100 });
  const date = h('input', { type: 'date', value: today });
  const stage = choices('Choose a stage', STAGES);
  const cause = choices('Choose a cause', CAUSES);
  const topic = h('input', { maxlength: 60, list: 'topics' });
  const topicField = h('div', { hidden: true }, field('Topic', topic, 'For example "system design" or "SQL joins".'),
    h('datalist', { id: 'topics' }, topics(entries).map((t) => h('option', { value: t }))));
  cause.addEventListener('change', () => { topicField.hidden = !TOPIC_CAUSES.includes(cause.value); });
  const told = select('guess', [['told', 'They told me'], ['guess', 'My guess']]);
  const said = h('textarea', { rows: 2 });
  const well = h('textarea', { rows: 2 });
  const next = h('input', { maxlength: 200 });
  const save = async (event) => {
    event.preventDefault();
    if (!company.value.trim() || !stage.value || !cause.value) return ctx.toast('Add the company, the stage and the cause.');
    await ctx.store.update((d) => d.entries.push({
      id: newId(), company: company.value.trim(), role: role.value.trim(), date: date.value || today, stage: stage.value,
      cause: cause.value, topic: TOPIC_CAUSES.includes(cause.value) ? topic.value.trim() : '', told: told.value === 'told',
      said: said.value.trim(), well: well.value.trim(), next: next.value.trim(), savedAt: ctx.now(), updatedAt: ctx.now(),
    }));
    ctx.rerender();
    return ctx.toast('Logged. That took courage.');
  };
  return [
    h('h1', null, 'Log it'),
    h('p', { class: 'lead' }, 'Company, stage and cause are enough. The rest can wait.'),
    heavyWeek(entries, today) && h('p', { class: 'note' }, 'That is a heavy week. The log will still be here tomorrow. ',
      h('a', { href: '#/care' }, 'A word about that')),
    h('form', { class: 'card', onsubmit: save },
      field('Company', company), field('Stage where it ended', stage), field('Main cause', cause), topicField,
      field('How do you know?', told),
      h('details', null, h('summary', null, 'Add more (optional)'), field('Role', role), field('Date', date),
        field('What they said', said), field('What went well', well), field('One thing to try next time', next)),
      h('button', { type: 'submit', class: 'btn primary' }, 'Save')),
    !entries.length && h('p', null, button('Try sample data', () => loadSample(ctx))),
  ];
}
