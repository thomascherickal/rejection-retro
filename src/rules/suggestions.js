/** The first fix for each stage and cause. `*` matches anything. The first match wins. */
const TABLE = [
  ['Application', 'No reply', 'Re-count the words in ten job postings and tighten your match.', 'ten postings are counted and your top lines use their words', '1 and 4'],
  ['Application', 'Missing skill', 'Re-count ten postings and tighten your match.', 'ten postings are counted and the gap is on your study list', '1 and 4'],
  ['Screen', 'Compensation', 'Ask for the band before you name a number.', 'you have the question written and have practised saying it', '8'],
  ['Skills round', '*', 'Practise {topic} for ten minutes a day in Gap Drill.', 'you have done seven days in a row', '8'],
  ['Story round', '*', 'Rehearse five proof stories in STAR Vault, each under two minutes.', 'all five run under two minutes', '8'],
  ['Team round', 'Team fit', 'Ask each person what success looks like after six months.', 'the question is on your interview notes', '8'],
  ['Offer', 'Compensation', 'Rehearse your counter in Counter Coach.', 'you can say your number and your walk-away line without reading', '8'],
  ['*', 'Do not know', 'Send one short, polite feedback request.', 'the request is sent', '10'],
  ['*', 'No reply', 'Follow up once, and find a person to ask before the next application.', 'one follow-up is sent', '7'],
  ['*', 'Missing skill', 'Close the gap in {topic} with a small project you can show.', 'the project is pinned with a README', '5'],
  ['*', 'Skills performance', 'Practise {topic} for ten minutes a day in Gap Drill.', 'you have done seven days in a row', '8'],
  ['*', 'Experience level', 'Pick postings one level closer to your proof.', 'five matching postings are saved', '1'],
  ['*', 'Story or communication', 'Rehearse five proof stories in STAR Vault, each under two minutes.', 'all five run under two minutes', '8'],
  ['*', 'Team fit', 'Ask each person what success looks like after six months.', 'the question is on your interview notes', '8'],
  ['*', 'Location or work permit', 'State your location and work permit at the top of your CV, and filter postings by them.', 'your CV says it and your search filters match', '4'],
  ['*', 'Compensation', 'Ask for the band before you name a number.', 'you have the question written and have practised saying it', '8'],
];

export function suggest({ stage, cause, topic }) {
  const [, , action, done, chapter] = TABLE.find(([s, c]) => (s === stage || s === '*') && (c === cause || c === '*'));
  return { action: action.replace('{topic}', topic || 'the topic'), done: `Done when ${done}.`, chapter };
}
