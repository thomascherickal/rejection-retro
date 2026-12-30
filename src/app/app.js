import { sample } from './sample.js';
import { logScreen } from './log.js';
import { patternScreen } from './pattern-screen.js';
import { pictureScreen } from './picture.js';
import { feedbackScreen } from './feedback.js';
import { careScreen } from './care.js';
import { STAGES, CAUSES } from '../rules/lists.js';

const common = { id: 'str', updatedAt: 'num', sample: { opt: 'bool' } };

export const app = {
  slug: 'rejection-retro',
  name: 'Rejection Retro',
  about: 'Log every rejection by stage and cause, find the pattern, and keep a short list of what to fix this week. It goes with Chapter 10 of RECRUITED.',
  defaults: { hidePast: false },
  settingsSpec: { hidePast: 'bool' },
  collections: {
    entries: {
      ...common, company: 'str', role: 'str', date: 'str', stage: { oneOf: STAGES }, cause: { oneOf: CAUSES },
      topic: 'str', told: 'bool', said: 'str', well: 'str', next: 'str', savedAt: 'num',
    },
    fixes: {
      ...common, stage: { oneOf: STAGES }, cause: { oneOf: CAUSES }, action: 'str', done: 'str', chapter: 'str',
      status: { oneOf: ['open', 'done', 'dismissed'] }, date: 'str', doneAt: 'num',
    },
  },
  labels: { entries: 'rejections', fixes: 'fixes' },
  sample,
  routes: [
    { path: '', label: 'Log', render: logScreen },
    { path: 'pattern', label: 'Pattern', render: patternScreen },
    { path: 'picture', label: 'Whole picture', render: pictureScreen },
    { path: 'feedback', label: 'Ask for feedback', render: feedbackScreen },
    { path: 'care', render: careScreen },
  ],
};
