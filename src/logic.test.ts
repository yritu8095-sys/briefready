import { describe, expect, it } from 'vitest';
import { brief, questions, SAMPLE, SAMPLE_ITEMS, verify } from './logic';

const item = (text: string, quote: string) => ({ topic: 'pages' as const, status: 'Confirmed' as const, text, quote, question: '' });

describe('evidence lock', () => {
  it('accepts quotes found in the request', () => expect(verify(SAMPLE, SAMPLE_ITEMS).rejected).toHaveLength(0));
  it('rejects an invented quote', () => expect(verify('Need a website', [item('Online payment', 'online payment')]).rejected).toHaveLength(1));
  it('rejects an invented number', () => expect(verify('Need pages', [item('5 pages', 'pages')]).rejected).toHaveLength(1));
  it('marks everything missing for an empty result', () => expect(verify('Need a website', []).points).toHaveLength(9));
  it('asks at most 7 questions', () => expect(questions(verify('x', []).points)).toHaveLength(7));
  it('writes To be confirmed for open fields', () => expect(brief(verify(SAMPLE, SAMPLE_ITEMS).points)).toContain('Budget: To be confirmed'));
});

describe('exclusions', () => {
  const src = 'I need a website. No login needed.';
  const out = verify(src, [{ topic: 'features', status: 'Confirmed', text: 'Login is excluded', quote: 'No login needed', question: '' }]).points;
  it('still asks about features', () => expect(questions(out)[0]).toContain('visitor'));
  it('keeps exclusions out of the checklist', () => expect(brief(out)).toContain('NOT INCLUDED\n- Login is excluded'));
  it('does not treat "no more than 5 pages" as excluded', () => expect(brief(verify('Not more than 5 pages', [{ topic: 'pages', status: 'Confirmed', text: 'At most 5 pages', quote: 'Not more than 5 pages', question: '' }]).points)).toContain('[ ] At most 5 pages'));
});
