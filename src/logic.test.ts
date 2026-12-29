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
