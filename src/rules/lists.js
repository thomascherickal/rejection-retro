export const STAGES = ['Application', 'Screen', 'Skills round', 'Story round', 'Team round', 'Offer'];
export const CAUSES = ['Compensation', 'Missing skill', 'Experience level', 'Skills performance', 'Story or communication',
  'Team fit', 'Location or work permit', 'Role closed or filled', 'No reply', 'Do not know'];
export const TOPIC_CAUSES = ['Missing skill', 'Skills performance'];
export const CLOSED = 'Role closed or filled';

export const topicKey = (topic) => (topic ?? '').trim().replace(/\s+/g, ' ').toLowerCase();

/** Earlier topics, one of each whatever the case or spacing, newest spelling kept. */
export function topics(entries) {
  const seen = new Map();
  for (const e of entries) if (topicKey(e.topic)) seen.set(topicKey(e.topic), e.topic.trim().replace(/\s+/g, ' '));
  return [...seen.values()].sort((a, b) => a.localeCompare(b));
}
