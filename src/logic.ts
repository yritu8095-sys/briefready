import { z } from 'zod';

export const TOPICS = {
  pages: 'How many pages or screens do you need?',
  features: 'What must a visitor be able to do?',
  content: 'Who will provide the text and images, and by when?',
  design: 'Can you share a website whose look you like?',
  deadline: 'What exact date do you need this by?',
  budget: 'What is your budget?',
  hosting: 'Do you already have a domain or hosting?',
  responsibilities: 'Who will review and approve the work?',
  done: 'What must work for you to call this finished?',
} as const;
export type Topic = keyof typeof TOPICS;
// Highest rework risk first
const ORDER: Topic[] = ['features', 'pages', 'deadline', 'content', 'done', 'design', 'budget', 'responsibilities', 'hosting'];

export const Item = z.object({
  topic: z.enum(Object.keys(TOPICS) as [Topic, ...Topic[]]),
  status: z.enum(['Confirmed', 'Unclear']),
  text: z.string().min(1),
  quote: z.string(),
  question: z.string().default(''),
});
export const Result = z.object({ items: z.array(Item).max(40) });
export type Point = Omit<z.infer<typeof Item>, 'status'> & { status: 'Confirmed' | 'Unclear' | 'Missing' };

const norm = (s: string) => s.toLowerCase().replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();

/** Evidence lock: keeps a point only if its quote and its numbers are in the request. */
/** "No login needed" rules something out, so it is not a deliverable. */
export const excluded = (p: { quote: string }) => /^\s*(no|without)\b|\b(not|no) (needed|required)\b|\bdo(n't| not) (need|want)\b/i.test(p.quote);

const LABEL = (t: Topic) => t === 'done' ? 'Definition of done' : `${t[0].toUpperCase()}${t.slice(1)}`;

export function verify(source: string, items: z.infer<typeof Item>[]) {
  const src = norm(source);
  const accepted: Point[] = [];
  const rejected: Point[] = [];
  for (const it of items) {
    const q = norm(it.quote);
    const numbers: string[] = it.text.match(/\d+/g) ?? [];
    const quoted: string[] = q.match(/\d+/g) ?? [];
    const ok = q.length > 1 && src.includes(q) && numbers.every(n => quoted.includes(n));
    (ok ? accepted : rejected).push(it);
  }
  const covered = new Set(accepted.filter(p => !excluded(p)).map(p => p.topic));
  const missing: Point[] = ORDER.filter(t => !covered.has(t)).map(t => ({
    topic: t, status: 'Missing', text: `${LABEL(t)} not stated`, quote: '', question: TOPICS[t],
  }));
  return { points: [...accepted, ...missing], rejected };
}

export function questions(points: Point[]) {
  return points.filter(p => p.status !== 'Confirmed')
    .sort((a, b) => ORDER.indexOf(a.topic) - ORDER.indexOf(b.topic))
    .slice(0, 7).map(p => p.question || TOPICS[p.topic]);
}

export function brief(points: Point[]) {
  const lines = (Object.keys(TOPICS) as Topic[]).map(t => {
    const ok = points.filter(p => p.topic === t && p.status === 'Confirmed' && !excluded(p)).map(p => p.text);
    const open = points.some(p => p.topic === t && p.status !== 'Confirmed');
    const value = [...ok, ...(open || !ok.length ? ['To be confirmed'] : [])].join('; ');
    return `${LABEL(t)}: ${value}`;
  });
  const list = points.filter(p => p.status === 'Confirmed' && !excluded(p)).map(p => `[ ] ${p.text}`);
  const out = points.filter(p => p.status === 'Confirmed' && excluded(p)).map(p => `- ${p.text}`);
  return `PROJECT BRIEF\n${lines.join('\n')}\n\nDELIVERABLES CHECKLIST\n${list.join('\n') || 'To be confirmed'}${out.length ? `\n\nNOT INCLUDED\n${out.join('\n')}` : ''}`;
}

export const SAMPLE = 'Need a simple website for my bakery ASAP, with our menu and a way to order. I will send the photos.';
export const SAMPLE_ITEMS: z.infer<typeof Item>[] = [
  { topic: 'features', status: 'Confirmed', text: 'Website for a bakery', quote: 'website for my bakery', question: '' },
  { topic: 'features', status: 'Confirmed', text: 'Show the menu', quote: 'with our menu', question: '' },
  { topic: 'features', status: 'Unclear', text: 'A way to order', quote: 'a way to order', question: 'How should customers order: phone, WhatsApp, a form or online payment?' },
  { topic: 'content', status: 'Confirmed', text: 'Client sends photos', quote: 'I will send the photos', question: '' },
  { topic: 'design', status: 'Unclear', text: '"Simple" design', quote: 'simple', question: 'Which websites have the simple look you want?' },
  { topic: 'deadline', status: 'Unclear', text: 'Needed ASAP', quote: 'ASAP', question: 'What exact date do you need the site by?' },
];
