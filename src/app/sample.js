import { addDays, dayOf } from '../rules/dates.js';

export function sample(now) {
  const today = dayOf(now);
  const tag = { updatedAt: now, sample: true };
  const rows = [
    [40, 'Example Labs', 'Application', 'No reply', '', false], [33, 'Acme Data', 'Screen', 'Compensation', '', true],
    [25, 'Northwind', 'Skills round', 'Skills performance', 'system design', true], [18, 'Contoso', 'Screen', 'Compensation', '', true],
    [10, 'Fabrikam', 'Team round', 'Team fit', '', false], [4, 'Globex', 'Screen', 'Compensation', '', true],
  ];
  return {
    entries: rows.map(([back, company, stage, cause, topic, told], i) => ({
      id: `sample-${i}`, company, role: 'Data engineer', date: addDays(today, -back), stage, cause, topic, told,
      said: '', well: '', next: '', savedAt: now - (rows.length - i), ...tag,
    })),
    fixes: [],
  };
}
