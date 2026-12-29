import { useState } from 'react';
import { brief, Point, questions, Result, SAMPLE, SAMPLE_ITEMS, verify } from './logic';

export default function App() {
  const [text, setText] = useState('');
  const [source, setSource] = useState('');
  const [points, setPoints] = useState<Point[]>([]);
  const [rejected, setRejected] = useState<Point[]>([]);
  const [draft, setDraft] = useState<string | null>(null);
  const [quote, setQuote] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  function show(src: string, items: Parameters<typeof verify>[1]) {
    const v = verify(src, items);
    setSource(src); setPoints(v.points); setRejected(v.rejected); setDraft(null); setQuote(''); setMsg('');
  }
  async function analyse() {
    setBusy(true); setMsg('');
    try {
      const r = await fetch('/api/analyze', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ text }) });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error);
      show(text, Result.parse(data).items);
    } catch (e) {
      setMsg(e instanceof Error && e.message.length < 120 ? e.message : 'Could not reach the server. Try again.');
    } finally { setBusy(false); }
  }
  async function copy(value: string, label: string) {
    try { await navigator.clipboard.writeText(value); setMsg(`${label} copied.`); }
    catch { setMsg('Copy failed. Select the text and copy it yourself.'); }
  }
  const edit = (i: number, value: string) => { setPoints(points.map((p, n) => n === i ? { ...p, text: value } : p)); setDraft(null); };
  const remove = (i: number) => { setPoints(points.filter((_, n) => n !== i)); setDraft(null); };
  const at = quote ? source.toLowerCase().indexOf(quote.toLowerCase()) : -1;
  const qs = questions(points).map((q, i) => `${i + 1}. ${q}`).join('\n');
  const doc = draft ?? brief(points);

  return (
    <main>
      <header><h1>BriefReady</h1><p>See what your client said, what is vague and what they never told you.</p></header>
      <label htmlFor="req">Client request</label>
      <textarea id="req" rows={5} maxLength={4000} value={text} onChange={e => setText(e.target.value)} placeholder="Paste the chat or email here" />
      <p className="note">Your text is sent to an AI service. Remove names, numbers and private details first.</p>
      <button onClick={analyse} disabled={busy || !text.trim()}>{busy ? 'Checking the request…' : 'Check request'}</button>
      <button className="quiet" disabled={busy} onClick={() => { setText(SAMPLE); show(SAMPLE, SAMPLE_ITEMS); }}>Show a sample result</button>
      <p role="status">{msg}</p>

      {source && <>
        <section className="split">
          <div>
            <h2>Original request</h2>
            <p className="source">{at < 0 ? source : <>{source.slice(0, at)}<mark>{source.slice(at, at + quote.length)}</mark>{source.slice(at + quote.length)}</>}</p>
          </div>
          <div>
            <h2>Review</h2>
            <ul>{points.map((p, i) => <li key={i} className={p.status}>
              <b>{p.status}</b>
              <input aria-label={`${p.status} point`} value={p.text} onChange={e => edit(i, e.target.value)} />
              {p.quote && <button className="quote" onClick={() => setQuote(p.quote)}>“{p.quote}”</button>}
              <button className="quiet" onClick={() => remove(i)} aria-label={`Remove ${p.text}`}>Remove</button>
            </li>)}</ul>
            {rejected.length > 0 && <div className="rejected"><h3>Not backed by the request</h3>
              <p>These were left out of the brief. Check them yourself.</p>
              <ul>{rejected.map((p, i) => <li key={i}>{p.text}</li>)}</ul></div>}
          </div>
        </section>
        <h2>Editable brief and checklist</h2>
        <textarea aria-label="Brief" rows={16} value={doc} onChange={e => setDraft(e.target.value)} />
        <button onClick={() => copy(doc, 'Brief')}>Copy brief</button>
        <h2>Questions for the client</h2>
        <pre>{qs || 'No open questions.'}</pre>
        <button onClick={() => copy(qs, 'Questions')}>Copy questions</button>
        <p role="status">{msg}</p>
      </>}
    </main>
  );
}
