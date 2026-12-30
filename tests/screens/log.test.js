import { describe, it, expect, vi, afterEach } from 'vitest';
import { $, click, labelled, type, settle, start, go } from './helpers.js';

afterEach(() => vi.useRealTimers());
const submit = () => $('form').dispatchEvent(new Event('submit', { cancelable: true }));
const toasts = () => $('.toasts').textContent;
const log = async (company, stage, cause, extra = () => {}) => {
  type(labelled('Company'), company);
  type(labelled('Stage'), stage, 'change');
  type(labelled('Main cause'), cause, 'change');
  extra();
  submit();
  await settle();
};

describe('logging', () => {
  it('needs only company, stage and cause, and offers topics used before', async () => {
    const ctx = await start();
    click('Try sample data');
    await settle();
    expect(ctx.store.data.entries).toHaveLength(60);
    click('Remove sample data');
    await settle();
    go(ctx, '');
    submit();
    expect(toasts()).toContain('Add the company, the stage and the cause.');
    await log('Acme', 'Screen', 'Compensation');
    expect(toasts()).toContain('Logged. That took courage.');
    expect($('.toasts').textContent).not.toContain('!');
    expect(labelled('Topic').closest('[hidden]')).not.toBeNull();
    await log('B', 'Skills round', 'Missing skill', () => {
      expect(labelled('Topic').closest('[hidden]')).toBeNull();
      type(labelled('Topic'), 'SQL');
      type(labelled('How do you know'), 'told', 'change');
      type(labelled('Date'), '');
    });
    expect(ctx.store.data.entries[1]).toMatchObject({ topic: 'SQL', told: true, date: '2027-01-15' });
    expect($('datalist option').value).toBe('SQL');
    expect($('main .note')).toBeNull();
    await log('C', 'Offer', 'Team fit');
    expect($('.note').textContent).toContain('That is a heavy week.');
    go(ctx, 'care');
    expect($('main').textContent).toContain('not a measure of a person');
  });
});
