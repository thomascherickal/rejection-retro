import { h } from '../core/dom.js';

export function careScreen() {
  return [
    h('h1', null, 'A heavy week'),
    h('section', { class: 'card' },
      h('p', null, 'A rejection is information about a match, not a measure of a person. It tells you something about one role, one team and one week.'),
      h('p', null, 'Talk to someone you trust about it. You do not have to fix anything today.')),
    h('p', null, h('a', { class: 'btn', href: '#/' }, 'Back')),
  ];
}
