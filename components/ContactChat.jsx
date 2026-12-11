'use client';

// Chat-style contact form: one question at a time, then hand the answers to WhatsApp or email.
// There is no server, so nothing is sent until the visitor presses send in that app.
import { useEffect, useRef, useState } from 'react';
import { prefersReduced } from '@/lib/motion';

const WHATSAPP = '919080185828';
const EMAIL = 'info@yaacreations.com';

const QUESTIONS = [
  { key: 'name', label: 'Name', ask: () => 'Hi! What’s your name?', type: 'text', placeholder: 'Your name', max: 60, error: 'Please tell us your name.' },
  {
    key: 'type', label: 'Project type', ask: (a) => `Nice to meet you, ${a.name}. What kind of project is it?`, type: 'choice',
    options: ['AI & machine learning', 'Custom software', 'Web application', 'Mobile app', 'UI/UX design', 'Maintenance & support', 'Staff augmentation', 'Product demo', 'Something else'],
  },
  {
    key: 'budget', label: 'Budget', ask: () => 'What budget do you have in mind?', type: 'choice',
    options: ['Under ₹1 lakh', '₹1–5 lakh', '₹5–15 lakh', 'Above ₹15 lakh', 'Not sure yet'],
  },
  { key: 'message', label: 'Message', ask: () => 'Great. Tell us a little about what you want to build.', type: 'textarea', placeholder: 'A few lines is enough', max: 1000, error: 'Please add a short message.' },
];

const REVIEW = 'Thank you! Here is your message. How would you like to send it?';
const SPARKS = 28;

function links(answers) {
  const body = [
    `Hello Yaa Creations, I am ${answers.name}.`,
    `Project type: ${answers.type}`,
    `Budget: ${answers.budget}`,
    '',
    answers.message,
  ].join('\n');
  return {
    whatsapp: `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(body)}`,
    email: `mailto:${EMAIL}?subject=${encodeURIComponent(`Project enquiry: ${answers.type}`)}&body=${encodeURIComponent(body)}`,
  };
}

export default function ContactChat() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);
  const [composing, setComposing] = useState(false); // true once the bot has finished asking
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(null);

  const log = useRef(null);
  const form = useRef(null);
  const heading = useRef(null);
  const timer = useRef(0);
  const wantFocus = useRef(false);

  const question = QUESTIONS[step];

  /** Show the "typing" dots briefly, then the bot's line and the answer controls. */
  function ask(next, known, focus) {
    clearTimeout(timer.current);
    wantFocus.current = focus;
    setStep(next);
    setComposing(false);
    setError('');
    setDraft(known[QUESTIONS[next]?.key] || '');

    const say = () => {
      setTyping(false);
      const text = QUESTIONS[next] ? QUESTIONS[next].ask(known) : REVIEW;
      setMessages((list) => [...list, { who: 'bot', step: next, text }]);
      setComposing(true);
    };
    if (prefersReduced()) say();
    else {
      setTyping(true);
      timer.current = setTimeout(say, 550);
    }
  }

  function reset(focus) {
    setAnswers({});
    setMessages([]);
    setDone(null);
    ask(0, {}, focus);
  }

  function answer(value) {
    const known = { ...answers, [question.key]: value };
    setAnswers(known);
    setMessages((list) => [...list, { who: 'user', step, text: value }]);
    ask(step + 1, known, true);
  }

  function back() {
    // Drop the previous question, its answer and anything after it.
    setMessages((list) => list.filter((m) => m.step < step - 1));
    ask(step - 1, answers, true);
  }

  function submit(e) {
    e.preventDefault();
    if (!question || question.type === 'choice') return;
    const value = draft.trim();
    if (!value) {
      setError(question.error);
      form.current.querySelector('input, textarea').focus();
      return;
    }
    answer(value);
  }

  // Enter sends a name; in the message box it adds a new line, Ctrl/Cmd+Enter sends.
  function onKeyDown(e) {
    if (e.key === 'Enter' && !e.nativeEvent.isComposing && (question.type === 'text' || e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      form.current.requestSubmit();
    }
  }

  function celebrate(where, href) {
    // Wait a tick so the link opens before the panel changes.
    setTimeout(() => setDone({ where, href }), 60);
  }

  useEffect(() => {
    reset(false); // no focus on load, so phones do not open the keyboard unasked
    return () => clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    log.current.scrollTo({ top: log.current.scrollHeight, behavior: prefersReduced() ? 'auto' : 'smooth' });
  }, [messages, typing, composing]);

  useEffect(() => {
    // Also keyed on step: with reduced motion the reply is instant and `composing` never flips.
    if (composing && wantFocus.current) {
      form.current.querySelector('input, textarea, button.choice, a')?.focus({ preventScroll: true });
    }
  }, [composing, step]);

  useEffect(() => {
    if (done) heading.current.focus({ preventScroll: true });
  }, [done]);

  const send = composing && !question ? links(answers) : null;
  const field = question && question.type !== 'choice' && {
    id: `q-${question.key}`,
    name: question.key,
    placeholder: question.placeholder,
    maxLength: question.max,
    value: draft,
    onChange: (e) => { setDraft(e.target.value); setError(''); },
    onKeyDown,
    'aria-describedby': 'chat-error',
    'aria-invalid': error ? true : undefined,
  };

  return (
    <div className={done ? 'chat is-done' : 'chat'}>
      <div className="chat-head">
        <img src="/mark.svg" alt="" width="28" height="42" />
        <div>
          <h2>Tell us about your project</h2>
          <p className="mono step-count">{question ? `Question ${step + 1} of ${QUESTIONS.length}` : 'Ready to send'}</p>
        </div>
        <button type="button" className="chat-restart" hidden={step === 0} onClick={() => reset(true)}>Start over</button>
      </div>
      <div className="progress" role="progressbar" aria-label="Form progress" aria-valuemin={0} aria-valuemax={QUESTIONS.length} aria-valuenow={step} style={{ '--done': step / QUESTIONS.length }}><i /></div>

      <div ref={log} className="chat-log" role="log" aria-live="polite" tabIndex={0} aria-label="Conversation" data-lenis-prevent="">
        {messages.map((m) => (
          <div key={`${m.who}-${m.step}`} className={`msg ${m.who}`}>
            <span className="sr-only">{m.who === 'bot' ? 'Yaa Creations: ' : 'You: '}</span>
            {m.text}
          </div>
        ))}
        {typing && <div className="msg bot typing" aria-hidden="true"><i /><i /><i /></div>}
        {send && (
          <dl className="summary">
            {QUESTIONS.map((q) => [<dt key={`${q.key}-t`}>{q.label}</dt>, <dd key={`${q.key}-d`}>{answers[q.key]}</dd>])}
          </dl>
        )}
      </div>

      <form ref={form} className="composer" noValidate onSubmit={submit}>
        {composing && question?.type === 'choice' && (
          <div className="choices" role="group" aria-label={question.label}>
            {question.options.map((option) => (
              <button key={option} type="button" className={answers[question.key] === option ? 'choice was' : 'choice'} onClick={() => answer(option)}>
                {option}
              </button>
            ))}
          </div>
        )}
        {composing && field && (
          <>
            <label htmlFor={field.id} className="sr-only">{question.label}</label>
            <div className="entry">
              {question.type === 'textarea' ? <textarea key={field.id} rows={3} {...field} /> : <input key={field.id} autoComplete="name" {...field} />}
              <button type="submit" className="btn btn-solid btn-small">Send</button>
            </div>
            <p className="error" id="chat-error" role="alert">{error}</p>
          </>
        )}
        {send && (
          <div className="send">
            <a className="btn btn-whatsapp" href={send.whatsapp} target="_blank" rel="noopener" onClick={() => celebrate('WhatsApp', send.whatsapp)}>Send on WhatsApp</a>
            <a className="btn btn-solid" href={send.email} onClick={() => celebrate('your email app', send.email)}>Send by email</a>
          </div>
        )}
        {composing && step > 0 && <button type="button" className="back" onClick={back}>← Back</button>}
      </form>

      <div className="success" hidden={!done}>
        <div className="burst" aria-hidden="true">
          {done && Array.from({ length: SPARKS }, (_, i) => (
            <i key={i} style={{ '--angle': `${(360 / SPARKS) * i}deg`, '--far': `${7 + (i % 4) * 2.2}rem`, '--color': ['var(--orange)', 'var(--pink)', 'var(--warm)'][i % 3] }} />
          ))}
        </div>
        <svg className="tick" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="44" pathLength="1" />
          <path d="M30 52l14 14 27-30" pathLength="1" />
        </svg>
        <h3 ref={heading} tabIndex={-1}>Almost there!</h3>
        <p className="success-text">{done && `Press send in ${done.where} to deliver your message, ${answers.name}. It is not sent until you do.`}</p>
        <div className="success-actions">
          <a className="btn btn-line btn-small success-retry" href={done?.href || '#'} target={done?.href.startsWith('https') ? '_blank' : undefined} rel="noopener">Open it again</a>
          <button type="button" className="btn btn-line btn-small success-restart" onClick={() => reset(true)}>Start a new message</button>
        </div>
      </div>

      <noscript><p className="no-js">The chat needs JavaScript. Please use WhatsApp, email or phone instead.</p></noscript>
    </div>
  );
}
