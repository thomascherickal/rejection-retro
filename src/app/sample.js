import { addDays, dayOf } from '../rules/dates.js';
import { RECENT } from './sample-recent.js';
import { OLDER } from './sample-older.js';

export function sample(now) {
  const today = dayOf(now);
  const tag = { updatedAt: now, sample: true };
  const rows = [
    [40, 'Example Labs', 'Application', 'No reply', '', false], [33, 'Acme Data', 'Screen', 'Compensation', '', true],
    [25, 'Northwind', 'Skills round', 'Skills performance', 'system design', true], [18, 'Contoso', 'Screen', 'Compensation', '', true],
    [10, 'Fabrikam', 'Team round', 'Team fit', '', false], [4, 'Globex', 'Screen', 'Compensation', '', true],
  ].map(([back, company, stage, cause, topic, told]) => [back, company, 'Data engineer', stage, cause, topic, told, '', '', '']);
  const all = [...rows, ...RECENT, ...OLDER];
  return {
    entries: all.map(([back, company, role, stage, cause, topic, told, said, well, next], i) => ({
      id: `sample-${i}`, company, role, date: addDays(today, -back), stage, cause, topic, told,
      said, well, next, savedAt: now - (all.length - i), ...tag,
    })),
    fixes: [],
  };
}
