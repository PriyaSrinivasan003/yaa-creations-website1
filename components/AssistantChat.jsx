'use client';

// "Yaa Assist": a floating AI chat about our products and services, on every page.
// Replies stream from /api/chat. Other components can open it with a question:
//   window.dispatchEvent(new CustomEvent('yc-assist', { detail: 'Tell me about DocMotez' }))
import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const STORE = 'yc-assist';
const GREETING = 'Hi, I’m Yaa Assist. Ask me anything about our products, services or starting a project with us.';
const STARTERS = [
  'Which products do you build?',
  'How does YaaConnect handle attendance?',
  'What can DocMotez do for a clinic?',
  'Can you build an AI chatbot for my business?',
  'How do I book a demo?',
];

const PAGE = { products: 'our products', services: 'our services', about: 'about us', news: 'news', life: 'Life at Yaa', journey: 'our journey', contact: 'the contact page' };
const PRODUCT = { yaaconnect: 'YaaConnect', docmotez: 'DocMotez', aarudam: 'Aarudam AI', docdentq: 'Doc DentQ', turfylock: 'TurfyLock' };
const pageName = (path) => {
  const [page, hash] = path.slice(1).split('#');
  return hash ? `the ${PRODUCT[hash] || hash} page` : PAGE[page] || page;
};

/* Turns plain reply text into paragraphs and lists, with site paths and URLs as links. Never uses innerHTML. */
const TOKEN = /(https?:\/\/[^\s)]+[^\s).,;:!?]|\/(?:products|services|about|news|life|journey|contact)(?:#[a-z-]+)?\b|[\w.+-]+@[\w-]+\.[\w.]+|\+91 \d{5} \d{5})/g;
function Inline({ text }) {
  return text.split(TOKEN).map((part, i) => {
    if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
    if (part.startsWith('/')) return <Link key={i} href={part}>{pageName(part)}</Link>;
    if (part.startsWith('+')) return <a key={i} href={`tel:${part.replace(/\s/g, '')}`}>{part}</a>;
    if (part.includes('@') && !part.startsWith('http')) return <a key={i} href={`mailto:${part}`}>{part}</a>;
    return <a key={i} href={part} target="_blank" rel="noopener">{part.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]}<span className="sr-only"> (opens in a new tab)</span></a>;
  });
}
function Rich({ text }) {
  const blocks = [];
  text.split('\n').forEach((raw) => {
    const line = raw.replace(/\*\*/g, '').trimEnd();
    const item = line.match(/^\s*[-•*]\s+(.*)/);
    const last = blocks[blocks.length - 1];
    if (item) {
      if (last?.type === 'ul') last.items.push(item[1]);
      else blocks.push({ type: 'ul', items: [item[1]] });
    } else if (line.trim()) blocks.push({ type: 'p', text: line.replace(/^#+\s*/, '') });
  });
  return blocks.map((b, i) => b.type === 'ul'
    ? <ul key={i}>{b.items.map((t, j) => <li key={j}><Inline text={t} /></li>)}</ul>
    : <p key={i}><Inline text={b.text} /></p>);
}

export default function AssistantChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState('ai');
  const log = useRef(null);
  const input = useRef(null);
  const launcher = useRef(null);
  const abort = useRef(null);
  const pending = useRef(null);

  // Keep the conversation for this browser tab.
  useEffect(() => {
    try { const saved = JSON.parse(sessionStorage.getItem(STORE)); if (Array.isArray(saved)) setMessages(saved); } catch {}
  }, []);
  useEffect(() => {
    if (busy) return;
    try { sessionStorage.setItem(STORE, JSON.stringify(messages.slice(-30))); } catch {}
  }, [messages, busy]);

  useEffect(() => {
    const el = log.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, open]);

  const send = useCallback(async (text) => {
    const question = text.trim().slice(0, 1000);
    if (!question || busy) return;
    const history = [...messages, { role: 'user', content: question }];
    setMessages([...history, { role: 'assistant', content: '' }]);
    setDraft('');
    setBusy(true);
    const ctrl = new AbortController();
    abort.current = ctrl;
    let reply = '';
    const show = (content) => setMessages((m) => [...m.slice(0, -1), { role: 'assistant', content }]);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history.filter((m) => m.content) }),
        signal: ctrl.signal,
      });
      setMode(res.headers.get('X-Assistant-Mode') || 'ai');
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        show(reply);
      }
      if (!reply.trim()) show('Sorry, I didn’t get that. Could you ask again?');
    } catch (e) {
      if (e.name !== 'AbortError') show('I can’t connect right now. Please try again, or call us on +91 90801 85828.');
      else if (!reply) setMessages((m) => m.slice(0, -1));
    } finally {
      setBusy(false);
      abort.current = null;
    }
  }, [busy, messages]);

  // Rise above the footer's last row while it is on screen, so "Back to top" stays reachable.
  const [lift, setLift] = useState(false);
  useEffect(() => {
    const base = document.querySelector('.footer-base');
    if (!base) return;
    const io = new IntersectionObserver(([e]) => setLift(e.isIntersecting));
    io.observe(base);
    return () => io.disconnect();
  }, []);

  // Open from elsewhere on the site, optionally with a question to ask.
  useEffect(() => {
    const onAsk = (e) => {
      setOpen(true);
      if (typeof e.detail === 'string') pending.current = e.detail;
    };
    window.addEventListener('yc-assist', onAsk);
    return () => window.removeEventListener('yc-assist', onAsk);
  }, []);
  useEffect(() => {
    if (open && pending.current && !busy) {
      const q = pending.current;
      pending.current = null;
      send(q);
    }
  }, [open, busy, send]);

  useEffect(() => {
    if (!open) return;
    input.current?.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      launcher.current?.focus();
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  const reset = () => {
    abort.current?.abort();
    setMessages([]);
    input.current?.focus();
  };

  const last = messages[messages.length - 1];
  const thinking = busy && last?.role === 'assistant' && !last.content;

  return (
    <div className={`assist${open ? ' is-open' : ''}${lift && !open ? ' is-lifted' : ''}`}>
      <section id="yaa-assist" className="assist-panel" role="dialog" aria-modal="false" aria-labelledby="assist-title" inert={!open}>
        <header className="assist-head">
          <span className="assist-avatar" aria-hidden="true"><img src="/mark.svg" alt="" /><i /></span>
          <div>
            <h2 id="assist-title">Yaa Assist</h2>
            <p>{mode === 'offline' ? 'Quick answers about Yaa Creations' : 'AI answers about our products and services'}</p>
          </div>
          {messages.length > 0 && <button type="button" className="assist-reset" onClick={reset}>New chat</button>}
          <button type="button" className="assist-close" onClick={() => { setOpen(false); launcher.current?.focus(); }} aria-label="Close chat">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </header>

        <div className="assist-log" ref={log} data-lenis-prevent="" aria-live="polite" aria-busy={busy}>
          <div className="assist-msg bot"><p>{GREETING}</p></div>
          {messages.length === 0 && (
            <div className="assist-starters" role="group" aria-label="Suggested questions">
              {STARTERS.map((s, i) => (
                <button key={s} type="button" style={{ '--i': i }} onClick={() => send(s)}>{s}</button>
              ))}
            </div>
          )}
          {messages.map((m, i) => (m.content || m.role === 'user') && (
            <div key={i} className={`assist-msg ${m.role === 'user' ? 'me' : 'bot'}${busy && i === messages.length - 1 ? ' is-streaming' : ''}`}>
              {m.role === 'user' ? <p>{m.content}</p> : <Rich text={m.content} />}
            </div>
          ))}
          {thinking && <div className="assist-msg bot assist-typing" aria-label="Yaa Assist is typing"><i /><i /><i /></div>}
        </div>

        <form className="assist-form" onSubmit={(e) => { e.preventDefault(); send(draft); }}>
          <label htmlFor="assist-input" className="sr-only">Ask about our products</label>
          <textarea
            id="assist-input" ref={input} rows={1} value={draft} maxLength={1000}
            placeholder="Ask about YaaConnect, DocMotez…"
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(draft); } }}
          />
          <button type="submit" disabled={busy || !draft.trim()} aria-label="Send">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
          </button>
        </form>
        <p className="assist-note">AI answers can be wrong. For quotes, <Link href="/contact">talk to our team</Link>.</p>
      </section>

      <button
        type="button" ref={launcher} className="assist-launch" onClick={() => setOpen((o) => !o)}
        aria-expanded={open} aria-controls="yaa-assist"
      >
        <span className="assist-launch-orb" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9zM18.5 15l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z" /></svg>
        </span>
        <span className="assist-launch-text">{open ? 'Close' : 'Ask Yaa AI'}</span>
      </button>
    </div>
  );
}
