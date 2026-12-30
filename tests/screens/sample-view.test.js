import { describe, it, expect, afterEach, vi } from 'vitest';
import { start, $, $$, settle } from './helpers.js';

afterEach(() => vi.useRealTimers());

const card = (title) => $$('.sample-card').find((c) => c.querySelector('h4').textContent === title);

describe('the Sample Data tab', () => {
  it('shows every rejection by stage, marks the pattern, then adds them all', async () => {
    const ctx = await start('sample-data');
    expect($$('main h2').map((h) => h.textContent)).toEqual(['Rejections (60)']);
    expect($$('main h3').map((h) => h.textContent)).toEqual(['Application (21)', 'Offer (2)', 'Screen (14)', 'Skills round (12)', 'Story round (6)', 'Team round (5)']);
    expect($$('.sample-card')).toHaveLength(60);
    const acme = card('Acme Data, Data engineer');
    expect(acme.closest('.sample-group').querySelector('h3').textContent).toBe('Screen (14)');
    expect(acme.textContent).toContain('2026-12-13. Compensation. They told me.');
    expect(acme.querySelectorAll('p')).toHaveLength(2);
    expect([...acme.querySelectorAll('.chip')].map((c) => c.textContent)).toEqual(['A pattern: Screen, Compensation']);
    const copper = card('Copperline Logistics, Data engineer');
    expect(copper.textContent).toContain('Missing skill, Kubernetes. They told me.');
    expect(copper.textContent).toContain('They said: We need someone who has run Kubernetes in production.');
    expect(copper.textContent).toContain('Went well: The SQL part went well.');
    expect(copper.textContent).toContain('Next time: Do the cluster lab I bookmarked.');
    expect(copper.querySelectorAll('.chip')).toHaveLength(0);
    expect(card('Example Labs, Data engineer').textContent).toContain('No reply. My guess.');
    $('#sample-add-all').click();
    await settle();
    expect(ctx.store.data.entries).toHaveLength(60);
  });
});
