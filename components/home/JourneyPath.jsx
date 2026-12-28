'use client';

// Home: the journey as a rising path. Each year climbs to the spotlight, tells its story, then moves on.
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { gsap, prefersReduced } from '@/lib/motion';

const YEARS = [
  { year: '2019', title: 'Two laptops', text: 'Yaa Creations is founded in Rasipuram.', src: '/life/lamp.jpg', focus: '50% 25%', alt: 'A traditional lamp being lit in front of the Yaa Creations logo at the office' },
  { year: '2020', title: 'Office near home', text: 'Our office opens, and the team faces the lockdown.', src: '/life/team.jpg', focus: '50% 60%', alt: 'The Yaa Creations team standing together inside the office' },
  { year: '2021', title: 'Starting again', text: 'A small team rebuilds, project by project.', src: '/life/outing.jpg', focus: '50% 70%', alt: 'The Yaa Creations team on an outing, gathered outside under a tiled roof' },
  { year: '2022', title: 'A team of seven', text: 'The team grows to 7.', src: '/life/teamlunch.jpg', focus: '50% 75%', alt: 'The Yaa Creations team outside a hotel after a team lunch' },
  { year: '2023–25', title: 'Going overseas', text: 'The team passes 20, and work reaches overseas clients.', src: '/journey/2024-anniversary.jpg', focus: '50% 50%', alt: 'The Yaa Creations team at the 5th anniversary celebration in 2024' },
  { year: '2026', title: 'From Rasipuram to the World', text: 'Five products and seven countries.', src: '/life/pongal.jpg', focus: '50% 30%', alt: 'The Yaa Creations team in traditional dress celebrating Pongal 2026 at the office' },
];
const N = YEARS.length;
const SLAB = [1, 2, 3, 4, 5];
const SPRING = 4.8; // how quickly cards settle: higher is faster

// Where a card sits, by how many steps it is from the spotlight: -2, -1 (just been), 0 (spotlight), 1, 2 … 5 (still to come).
// x and y are fractions of the stage, s is scale.
const WIDE = {
  x: [1.16, 0.945, 0.735, 0.51, 0.345, 0.2, 0.065, -0.07],
  y: [0.02, 0.2, 0.46, 0.7, 0.8, 0.86, 0.895, 0.92],
  s: [0.5, 0.6, 1, 0.56, 0.45, 0.39, 0.35, 0.32],
};
// Tablets: the path is shorter, with one card behind and two ahead
const MID = {
  x: [1.25, 0.92, 0.57, 0.23, 0.045, -0.12, -0.3, -0.5],
  y: [0, 0.22, 0.47, 0.73, 0.86, 0.92, 0.96, 1],
  s: [0.46, 0.54, 1, 0.52, 0.4, 0.34, 0.3, 0.3],
};
// Phones: the spotlight card is centred and its neighbours look in from each side
const NARROW = {
  x: [1.4, 0.995, 0.5, 0.005, -0.35, -0.6, -0.8, -1],
  y: [0, 0.2, 0.47, 0.75, 0.88, 0.95, 1, 1.05],
  s: [0.4, 0.46, 1, 0.46, 0.36, 0.3, 0.3, 0.3],
};

// Waiting cards slant (lean) and turn away (turn), in degrees; both reach 0 in the spotlight, so that card stands straight.
const LEAN = [7, 6, 0, -6, -6, -6, -6, -6];
const TURN = [-42, -38, 0, 36, 38, 38, 38, 38];

/** A smooth curve through the list, read at step o. */
function at(list, o) {
  const t = Math.min(Math.max(o + 2, 0), list.length - 1);
  const i = Math.min(Math.floor(t), list.length - 2);
  const f = t - i;
  const [b, c] = [list[i], list[i + 1]];
  const a = list[i - 1] ?? 2 * b - c;
  const d = list[i + 2] ?? 2 * c - b;
  return b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)));
}

const clamp = (v) => Math.min(Math.max(v, 0), 1);
const wrap = (v) => ((v % N) + N) % N;

export default function JourneyPath() {
  const root = useRef(null);
  const motion = useRef({ pos: 0, target: 0, speed: 0, clock: 0, live: false, started: false, draw: () => {} });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const m = motion.current;
    const stage = root.current.querySelector('.jp-stage');
    const cards = [...stage.querySelectorAll('.jp-card')];
    const lines = stage.querySelectorAll('.jp-line path');
    let size;

    m.draw = () => {
      const { W, H, w, h, map } = size;
      cards.forEach((card, i) => {
        // Steps from the spotlight, kept between -1.5 and 4.5; a card is invisible at the ends, where it jumps across.
        const o = wrap(i - m.pos + 1.5) - 1.5;
        const near = Math.abs(o);
        const s = at(map.s, o);
        const x = at(map.x, o) * W - w / 2;
        // A slow float, each card in its own time; the spotlight card moves least
        const drift = m.clock * 0.9 + i * 1.7;
        const y = at(map.y, o) * H - h / 2 + Math.sin(drift) * (3 + 4 * Math.min(near, 1));
        const lean = at(LEAN, o) + Math.cos(drift * 0.8) * 1.1 * Math.min(near, 1);
        card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${lean.toFixed(2)}deg) perspective(1100px) rotateY(${at(TURN, o).toFixed(2)}deg) scale3d(${s.toFixed(4)}, ${s.toFixed(4)}, ${s.toFixed(4)})`;
        card.style.opacity = clamp(Math.min(o + 1.45, 4.45 - o) / 0.4).toFixed(3);
        card.style.zIndex = Math.round(20 - near * 2);
        card.style.setProperty('--o', Math.min(Math.max(o, -1), 1).toFixed(3));
        card.style.setProperty('--on', clamp(1 - near).toFixed(3));
        card.style.setProperty('--say', clamp(1 - near * 2.5).toFixed(3));
        card.style.setProperty('--tag', (1 / Math.sqrt(s)).toFixed(3));
      });
    };

    const measure = () => {
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      const map = matchMedia('(max-width: 600px)').matches ? NARROW : matchMedia('(max-width: 900px)').matches ? MID : WIDE;
      size = { W, H, w: cards[0].offsetWidth, h: cards[0].offsetHeight, map };
      let d = '';
      for (let o = 5; o >= -2; o -= 0.1) d += `${d ? 'L' : 'M'}${(at(map.x, o) * W).toFixed(1)} ${(at(map.y, o) * H).toFixed(1)}`;
      lines.forEach((line) => line.setAttribute('d', d));
      m.draw();
    };

    // Every card follows one spring, so a new choice mid-move bends the motion instead of restarting it.
    const still = prefersReduced();
    if (!still) m.pos = -1.15; // the first card climbs into place when the section is first seen
    const tick = (time, delta) => {
      if (!m.started) return;
      const moving = Math.abs(m.target - m.pos) > 0.0004 || Math.abs(m.speed) > 0.0004;
      if (!moving && !m.live) return;
      const dt = Math.min(delta, 40) / 1000;
      if (m.live) m.clock += dt;
      if (moving) {
        m.speed += (SPRING * SPRING * (m.target - m.pos) - 2 * SPRING * m.speed) * dt;
        m.pos += m.speed * dt;
      } else {
        m.pos = m.target;
        m.speed = 0;
      }
      m.draw();
    };
    if (!still) gsap.ticker.add(tick);

    const resize = new ResizeObserver(measure);
    resize.observe(stage);
    measure();

    const seen = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (!entry.isIntersecting) return;
      m.started = true;
      // On the stage, not the section: React rewrites the section's class each time autoplay starts or stops
      stage.classList.add('is-ready');
    }, { threshold: 0.35 });
    seen.observe(stage);

    return () => {
      resize.disconnect();
      seen.disconnect();
      gsap.ticker.remove(tick);
    };
  }, []);

  const go = useCallback((i) => {
    const m = motion.current;
    // The shorter way round
    let step = wrap(i - m.target);
    if (step > N / 2) step -= N;
    m.target += step;
    setActive(i);
    if (prefersReduced()) {
      m.pos = m.target;
      m.draw();
    }
  }, []);

  // The spotlight card tips a little towards the mouse, and settles straight again when it leaves.
  const tip = (e, i) => {
    if (i !== active || e.pointerType !== 'mouse' || prefersReduced()) return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--tx', `${((0.5 - (e.clientY - r.top) / r.height) * 12).toFixed(2)}deg`);
    e.currentTarget.style.setProperty('--ty', `${(((e.clientX - r.left) / r.width - 0.5) * 16).toFixed(2)}deg`);
  };
  const settle = (el) => ['--tx', '--ty'].forEach((name) => el.style.setProperty(name, '0deg'));

  // Touch: the cards follow the finger, then settle on the nearest year. Upward swipes still scroll the page.
  const drag = useRef(null);
  const grab = (e) => {
    if (e.pointerType !== 'touch') return;
    drag.current = { x: e.clientX, from: active, base: motion.current.target, step: e.currentTarget.clientWidth * 0.5, moved: 0 };
    setHovered(active);
  };
  const pull = (e) => {
    const d = drag.current;
    if (!d) return;
    d.moved = Math.min(Math.max((e.clientX - d.x) / d.step, -1), 1);
    if (!prefersReduced()) motion.current.target = d.base + d.moved;
  };
  const drop = (e) => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    setHovered(null);
    motion.current.target = d.base;
    if (Math.abs(d.moved) > 0.05) go(e.type === 'pointerup' && Math.abs(d.moved) > 0.18 ? wrap(d.from + Math.sign(d.moved)) : d.from);
  };

  const running = inView && !paused && hovered !== active;
  useEffect(() => { motion.current.live = inView && !paused; }, [inView, paused]);

  return (
    <section ref={root} className={`h-path${running ? ' is-running' : ''}`} aria-labelledby="path-title">
      <div className="jp-top">
        <div className="wrap jp-copy">
          <h2 id="path-title">Started in Rasipuram. <span>Reached the world.</span></h2>
          <p>Two laptops in 2019. Five products and seven countries today. Follow the years in between.</p>
          <div className="actions">
            <Link className="btn btn-solid" href="/journey">See Our Journey</Link>
            <Link className="btn btn-line" href="/contact">Book a Demo</Link>
          </div>
        </div>
        <div className="jp-stage" onPointerDown={grab} onPointerMove={pull} onPointerUp={drop} onPointerCancel={drop}>
          <svg className="jp-line" aria-hidden="true"><path className="jp-haze" /><path /><path className="jp-shine" /><path className="jp-pulse" pathLength="1" /></svg>
          <ol>
            {YEARS.map((y, i) => (
              <li
                key={y.year}
                className="jp-card"
                onClick={(e) => { settle(e.currentTarget); go(i); }}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(i)}
                onPointerMove={(e) => tip(e, i)}
                onPointerLeave={(e) => { settle(e.currentTarget); if (e.pointerType === 'mouse') setHovered(null); }}
              >
                <div className="jp-tilt">
                  {/* The slab: thin layers stacked behind the photo give the card its thickness */}
                  {SLAB.map((n) => <i key={n} className="jp-slab" style={{ '--n': n }} aria-hidden="true" />)}
                  <div className="jp-photo"><img src={y.src} alt={y.alt} width="800" height="1100" loading="lazy" draggable="false" style={{ objectPosition: y.focus }} /></div>
                  <span className="jp-light" aria-hidden="true" />
                  <h3 className="jp-tag mono">{y.year}</h3>
                  <div className="jp-say">
                    <p className="jp-title">{y.title}</p>
                    <p className="jp-text">{y.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="wrap jp-nav">
        <button type="button" className={`jp-pause${paused ? ' is-paused' : ''}`} aria-label={paused ? 'Play' : 'Pause'} onClick={() => setPaused(!paused)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6v12M16 6v12" /><path d="M8.500 5.500v13L19 12z" /></svg>
        </button>
        <ul aria-label="Choose a year">
          {YEARS.map((y, i) => (
            <li key={y.year}>
              <button type="button" className="mono" aria-label={y.year} aria-pressed={i === active} onClick={() => go(i)}>
                {y.year.slice(0, 4)}<span>{y.year.slice(4)}</span>
                {/* This bar is the timer: when it is full, the next year comes up */}
                {i === active && <i aria-hidden="true" onAnimationEnd={() => go((i + 1) % N)} />}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
