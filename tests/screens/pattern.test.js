import { describe, it, expect, vi, afterEach } from 'vitest';
import { $, $$, byText, click, type, settle, start, go } from './helpers.js';

afterEach(() => vi.useRealTimers());
const text = () => $('main').textContent;
const press = async (label) => {
  click(label);
  await settle();
};

describe('the pattern screen', () => {
  it('walks a fix from suggestion to done and back', async () => {
    const ctx = await start('pattern');
    click('Log one');
    await ctx.store.update((d) => Object.assign(d, ctx.app.sample(Date.now())));
    go(ctx, 'pattern');
    expect(text()).toContain('A pattern: Screen, Compensation');
    type($('.suggested textarea'), ' ');
    await press('Add to my list');
    expect(ctx.store.data.fixes[0].action).toBe('Ask for the band before you name a number.');
    type($('.fixes textarea'), 'My own action', 'change');
    await settle();
    type($('.fixes textarea'), ' ', 'change');
    await settle();
    expect(ctx.store.data.fixes[0].action).toBe('My own action');
    await press('Done');
    expect(text()).toContain('Things I fixed');
    expect($('.suggested')).toBeNull();
    expect(text()).toContain('3 more entries to tell.');
    await ctx.store.update((d) => d.entries.push(...[1, 2, 3].map((n) => ({ ...d.entries[0], id: `n${n}`, savedAt: Date.now() + n }))));
    ctx.rerender();
    expect(text()).toContain('since.');
  });
  it('dismisses suggestions and open fixes', async () => {
    const ctx = await start('pattern', { sample: true });
    await press('Dismiss for 30 days');
    expect(text()).toContain('Nothing to fix yet.');
    await ctx.store.update((d) => { d.fixes[0].status = 'open'; });
    ctx.rerender();
    await press('Dismiss');
    expect(ctx.store.data.fixes[0].status).toBe('dismissed');
  });
  it('hides and removes past entries, and says when there is no pattern', async () => {
    const ctx = await start('pattern', { sample: true });
    await ctx.store.update((d) => Object.assign(d.entries[0], { role: '', said: 'We chose another', told: false }));
    ctx.rerender();
    expect(text()).toContain('They said: We chose another');
    await press('Hide past entries');
    expect($('.past')).toBeNull();
    expect($('.pattern')).not.toBeNull();
    await press('Show past entries');
    byText('Remove').click();
    await settle();
    expect(ctx.store.data.entries).toHaveLength(59);
    $('.toasts button').click();
    await settle();
    expect(ctx.store.data.entries).toHaveLength(60);
    await ctx.store.update((d) => { d.entries = d.entries.slice(0, 4); });
    ctx.rerender();
    expect(text()).toContain('1 more needed.');
    await ctx.store.update((d) => d.entries.push({ ...d.entries[0], id: 'z', stage: 'Offer' }));
    ctx.rerender();
    expect(text()).toContain('No single cause stands out.');
    await ctx.store.update((d) => { d.entries = d.entries.map((e) => ({ ...e, stage: 'Skills round', cause: 'Missing skill', topic: 'SQL', told: false })); });
    ctx.rerender();
    expect($$('.pattern h3')[0].textContent).toBe('A possible pattern: Skills round, Missing skill, sql');
  });
  it('draws the whole picture and edits a feedback request', async () => {
    const ctx = await start('picture');
    click('Log one');
    await ctx.store.update((d) => Object.assign(d, ctx.app.sample(Date.now())));
    go(ctx, 'picture');
    expect(text()).toContain('of your last 10 got past the first screen.');
    expect($$('td.heat3').length).toBeGreaterThan(0);
    expect($$('td.heat0').length).toBeGreaterThan(0);
    go(ctx, 'feedback');
    type($('textarea'), 'Hello');
    expect($('a[href^=mailto]').getAttribute('href')).toContain('body=Hello');
    await press('Copy');
    expect($('.toasts').textContent).toContain('Copying is blocked');
    vi.stubGlobal('navigator', { clipboard: { writeText: async () => {} } });
    await press('Copy');
    expect($('.toasts').textContent).toContain('Copied.');
    vi.unstubAllGlobals();
  });
});
