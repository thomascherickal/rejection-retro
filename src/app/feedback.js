import { h, button, field } from '../core/dom.js';
import { copyText } from '../core/files.js';
import { FEEDBACK } from '../rules/overview.js';

const mailto = (body) => `mailto:?subject=${encodeURIComponent(FEEDBACK.subject)}&body=${encodeURIComponent(body)}`;

export function feedbackScreen(ctx) {
  const body = h('textarea', { rows: 9, value: FEEDBACK.body });
  const open = h('a', { class: 'btn', href: mailto(FEEDBACK.body) }, 'Open in my email app');
  body.addEventListener('input', () => { open.href = mailto(body.value); });
  const copy = async () => ctx.toast((await copyText(body.value)) ? 'Copied.' : 'Copying is blocked in this browser.');
  return [
    h('h1', null, 'Ask for feedback'),
    h('p', { class: 'lead' }, 'Short and polite works best. The app never sends it.'),
    h('section', { class: 'card' }, field('Your request', body), h('div', { class: 'row' }, button('Copy', copy, 'primary'), open)),
  ];
}
