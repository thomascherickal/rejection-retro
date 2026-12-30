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
  explain: {
    what: "Rejection Retro turns every no into something useful. You log each rejection by stage and cause, the app finds the pattern with fixed, visible rules, and it suggests one fix at a time to work on this week.",
    steps: [
      "Open Log and record a rejection: the company, the stage where it ended and the main cause.",
      "Say whether they told you the cause or you are guessing.",
      "After five entries, open Pattern to see what keeps coming up.",
      "Add the suggested fix to your list, edit it to suit you, and mark it done.",
      "Open Whole picture for every stage at a glance, and Ask for feedback for a polite message to send.",
    ],
    preview: "picture",
  },
  ai: {
    queries: [
      "What pattern do you see in my rejections so far?",
      "Suggest three fixes for the stage where I get rejected most.",
      "Draft a short, gracious reply to a rejection email.",
      "Write a polite message asking for feedback after an interview.",
      "How do I tell a skills gap from bad luck in my rejections?",
      "Turn this week's rejections into one thing to practise.",
      "How should I prepare differently after a final-round rejection?",
      "What can I learn from rejections at the resume screen stage?",
      "Help me reframe a tough rejection so I keep going.",
      "When is it worth reapplying to a company that turned me down?",
    ],
  },
  routes: [
    { path: '', label: 'Log', render: logScreen },
    { path: 'pattern', label: 'Pattern', render: patternScreen },
    { path: 'picture', label: 'Whole picture', render: pictureScreen },
    { path: 'feedback', label: 'Ask for feedback', render: feedbackScreen },
    { path: 'care', render: careScreen },
  ],
};
