'use client';

// "Yaa Assist": a floating AI chat about our products and services, on every page.
// Replies stream from /api/chat. Other components can open it with a question:
//   window.dispatchEvent(new CustomEvent('yc-assist', { detail: 'Tell me about DocMotez' }))
import { Fragment, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import YaaBot from '@/components/YaaBot';

const STORE = 'yc-assist';
const POS = 'yc-assist-pos';
const EDGE = 16; // gap to the screen edge after the bot snaps to a side
const CHATTER = [
  'Need a hand? Ask me!',
  'Psst… ask me about YaaConnect.',
  'I know all about DocMotez!',
  'Curious what we build?',
  'You can drag me anywhere.',
  'Planning a project? Let’s talk.',
];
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
  const root = useRef(null);

  /* ---------- Dragging the bot ----------
     Grab the launcher and move it anywhere; on release it glides to the nearest side and stays there
     (remembered in this browser). A press without movement is still a normal click. */
  const [pos, setPos] = useState(null); // { side: 'left' | 'right', y: distance from the bottom in px }
  const [dragging, setDragging] = useState(false);
  const [place, setPlace] = useState({ down: false, h: 0, top: 0 });
  const drag = useRef(null);
  const moved = useRef(false);
  const snapFrom = useRef(null);
  const flight = useRef(false); // true when the next move is the bot flying by itself
  const [flying, setFlying] = useState(false);
  const [bubble, setBubble] = useState('');

  useEffect(() => {
    try {
      const p = JSON.parse(localStorage.getItem(POS));
      if (p && (p.side === 'left' || p.side === 'right') && Number.isFinite(p.y)) setPos(p);
    } catch {}
  }, []);

  // Keep the bot on screen when the window changes size.
  useEffect(() => {
    const fit = () => setPos((p) => {
      if (!p || !launcher.current) return p;
      const h = launcher.current.offsetHeight;
      const y = Math.min(Math.max(p.y, EDGE), innerHeight - h - EDGE);
      return y === p.y ? p : { ...p, y };
    });
    addEventListener('resize', fit);
    return () => removeEventListener('resize', fit);
  }, []);

  const onPointerDown = (e) => {
    if (open || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const r = launcher.current.getBoundingClientRect();
    drag.current = { id: e.pointerId, sx: e.clientX, sy: e.clientY, r };
    moved.current = false;
    // Follow this pointer even when a fast flick leaves the button straight away.
    try { launcher.current.setPointerCapture(e.pointerId); } catch {}
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    if (!moved.current) {
      if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 6) return;
      moved.current = true;
      setDragging(true);
    }
    // Move with the pointer, never past the screen edges.
    const dx = Math.min(Math.max(e.clientX - d.sx, 4 - d.r.left), innerWidth - 4 - d.r.right);
    const dy = Math.min(Math.max(e.clientY - d.sy, 4 - d.r.top), innerHeight - 4 - d.r.bottom);
    root.current.style.setProperty('--drag', `${dx}px ${dy}px`);
  };
  const onPointerUp = (e) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    drag.current = null;
    if (!moved.current) return;
    const r = launcher.current.getBoundingClientRect();
    const side = r.left + r.width / 2 < innerWidth / 2 ? 'left' : 'right';
    const y = Math.round(Math.min(Math.max(innerHeight - r.bottom, EDGE), innerHeight - r.height - EDGE));
    snapFrom.current = r;
    root.current.style.removeProperty('--drag');
    setDragging(false);
    setPos({ side, y });
    try { localStorage.setItem(POS, JSON.stringify({ side, y })); } catch {}
    setTimeout(() => { moved.current = false; }, 0); // swallow the click that follows a drag
  };

  // Glide from where it was dropped to its place on the side.
  useLayoutEffect(() => {
    const from = snapFrom.current;
    if (!from || !launcher.current) return;
    snapFrom.current = null;
    const to = launcher.current.getBoundingClientRect();
    const dx = from.left - to.left;
    const dy = from.top - to.top;
    if (!dx && !dy) return;
    if (!flight.current) {
      root.current.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.2, .9, .3, 1.15)' });
      return;
    }
    // Flying by itself: an arc through the air, leaning into the turn.
    flight.current = false;
    const dist = Math.hypot(dx, dy);
    const lean = dx > 0 ? 10 : -10;
    const trip = root.current.animate([
      { transform: `translate(${dx}px, ${dy}px) rotate(0deg)` },
      { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - Math.min(140, 40 + dist * 0.12)}px) rotate(${lean}deg)`, offset: 0.5 },
      { transform: 'translate(0, 0) rotate(0deg)' },
    ], { duration: Math.min(2600, 1100 + dist * 1.1), easing: 'cubic-bezier(.45, 0, .25, 1)' });
    trip.onfinish = trip.oncancel = () => setFlying(false);
  }, [pos]);

  // Open the panel where there is room: above the bot, or below it when the bot sits high on the screen.
  useLayoutEffect(() => {
    if (!open) return;
    const measure = () => {
      const r = launcher.current.getBoundingClientRect();
      const above = r.top - 12 - EDGE;
      const below = innerHeight - r.bottom - 12 - EDGE;
      const down = above < 420 && below > above;
      setPlace({ down, h: Math.max(down ? below : above, 240), top: r.top });
    };
    measure();
    addEventListener('resize', measure);
    return () => removeEventListener('resize', measure);
  }, [open]);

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

  // Step aside while the Contact page's own chat is on screen, so its input and send button stay reachable.
  const pathname = usePathname();
  const [tuck, setTuck] = useState(false);
  useEffect(() => {
    const form = document.querySelector('.chat');
    setTuck(false);
    if (!form) return;
    const io = new IntersectionObserver(([e]) => setTuck(e.isIntersecting));
    io.observe(form);
    return () => io.disconnect();
  }, [pathname]);

  /* ---------- Moving by itself ----------
     Every so often the bot flies to a new spot along the screen edges, or does a loop in place,
     and sometimes says something. It holds still while the chat is open, while it is hovered or dragged,
     beside the Contact form, in a background tab, and for visitors who prefer reduced motion.
     Its own trips are not saved; only where a visitor drops it is. */
  useEffect(() => {
    if (open || dragging || tuck || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer = 0;
    let quiet = 0;
    const say = () => {
      if (Math.random() < 0.55) return;
      setBubble(CHATTER[Math.floor(Math.random() * CHATTER.length)]);
      clearTimeout(quiet);
      quiet = setTimeout(() => setBubble(''), 3400);
    };
    const trip = () => {
      const el = launcher.current;
      if (!el || document.hidden || el.matches(':hover') || drag.current) return schedule();
      const r = el.getBoundingClientRect();
      const roll = Math.random();
      if (roll < 0.3) {
        // Show off: a loop in place.
        setFlying(true);
        const loop = el.querySelector('.assist-launch-bot').animate([
          { transform: 'none' },
          { transform: 'translateY(-46px) rotate(-180deg) scale(1.1)', offset: 0.45 },
          { transform: 'translateY(-46px) rotate(-360deg) scale(1.1)', offset: 0.75 },
          { transform: 'none' },
        ], { duration: 1500, easing: 'cubic-bezier(.45, 0, .25, 1)' });
        loop.onfinish = loop.oncancel = () => { setFlying(false); say(); };
      } else {
        // Fly to the other side, or cruise to a new height on the same side.
        const side = r.left + r.width / 2 < innerWidth / 2 ? 'left' : 'right';
        const next = roll < 0.65 ? (side === 'left' ? 'right' : 'left') : side;
        const low = 96; // stays clear of the footer's last row
        const high = Math.max(low, innerHeight - r.height - 110); // and below the menu bar
        const y = Math.round(low + Math.random() * (high - low));
        snapFrom.current = r;
        flight.current = true;
        setFlying(true);
        setPos({ side: next, y });
        setTimeout(say, Math.min(2600, 1100 + Math.hypot(innerWidth, innerHeight) * 0.6));
      }
      schedule();
    };
    const schedule = () => { clearTimeout(timer); timer = setTimeout(trip, 10000 + Math.random() * 6000); };
    schedule();
    return () => { clearTimeout(timer); clearTimeout(quiet); };
  }, [open, dragging, tuck]);
  useEffect(() => { if (open || dragging) setBubble(''); }, [open, dragging]);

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
    <div
      ref={root}
      className={`assist${open ? ' is-open' : ''}${lift && !open && (!pos || pos.y < 90) ? ' is-lifted' : ''}${tuck && !open ? ' is-tucked' : ''}${pos?.side === 'left' ? ' is-left' : ''}${open && place.down ? ' is-down' : ''}${dragging ? ' is-dragging' : ''}`}
      style={{
        ...(pos && { bottom: pos.y }),
        ...(open && place.down && { top: place.top, bottom: 'auto' }),
        ...(open && place.h && { '--assist-h': `${place.h}px` }),
      }}
    >
      <section id="yaa-assist" className="assist-panel" role="dialog" aria-modal="false" aria-labelledby="assist-title" inert={!open}>
        <header className="assist-head">
          <span className="assist-avatar" aria-hidden="true"><YaaBot variant="head" mood={busy ? 'busy' : ''} /><i /></span>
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
          {messages.length === 0 && (
            <div className="assist-hero" aria-hidden="true">
              <YaaBot />
            </div>
          )}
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
        type="button" ref={launcher} className="assist-launch" data-cursor="drag"
        onClick={() => { if (!moved.current) setOpen((o) => !o); }}
        onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}
        aria-expanded={open} aria-controls="yaa-assist" title="Click to chat, or drag me anywhere"
      >
        <span className="assist-launch-bot" aria-hidden="true"><YaaBot mood={dragging || flying ? 'fly' : busy ? 'busy' : ''} /></span>
        {bubble && <span className="assist-bubble" aria-hidden="true">{bubble}</span>}
        <span className="assist-launch-text">{open ? 'Close' : 'Ask Yaa AI'}</span>
      </button>
    </div>
  );
}
