'use client';

// "Yaa Bot": the assistant's mascot, an original SVG drawing. A round white robot in a flying cape.
// It floats, its cape flutters, it waves and blinks, and its eyes follow the pointer.
// variant="full" draws the whole robot; variant="head" only the head (for small avatars).
// mood="busy" makes the antenna flash quickly while a reply is coming.
import { useEffect, useId, useRef } from 'react';

export default function YaaBot({ variant = 'full', mood = '', className = '' }) {
  const ref = useRef(null);
  const uid = useId().replace(/:/g, '');
  const id = (n) => `${n}-${uid}`;
  const head = variant === 'head';

  // Eyes follow the pointer (fine pointers only, never with reduced motion).
  useEffect(() => {
    const svg = ref.current;
    if (!svg || !matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const onMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = svg.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height * (head ? 0.5 : 0.33));
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / 300);
        svg.style.setProperty('--ex', `${(dx / d) * 4 * k}px`);
        svg.style.setProperty('--ey', `${(dy / d) * 3 * k}px`);
      });
    };
    addEventListener('pointermove', onMove, { passive: true });
    return () => { removeEventListener('pointermove', onMove); cancelAnimationFrame(frame); };
  }, [head]);

  const Head = (
    <g className="yb-head">
      {/* Antenna */}
      <path d="M106 40 L97 12" stroke="#1d2433" strokeWidth="3.4" strokeLinecap="round" />
      <circle className="yb-tip" cx="97" cy="12" r="4.6" fill="#38d6ff" />
      {/* Ear pods */}
      <g className="yb-ears">
        <circle cx="68" cy="80" r="13" fill="#1d2433" />
        <circle cx="66" cy="80" r="7.5" fill={`url(#${id('ear')})`} />
        <circle cx="172" cy="80" r="13" fill="#1d2433" />
        <circle cx="174" cy="80" r="7.5" fill={`url(#${id('ear')})`} />
      </g>
      {/* Head shell */}
      <ellipse cx="120" cy="78" rx="53" ry="45" fill={`url(#${id('shell')})`} />
      <ellipse cx="100" cy="50" rx="20" ry="7.5" fill="#fff" opacity=".85" />
      {/* Eyes: dark lenses with a cyan glow, pupils follow the pointer */}
      <g className="yb-eyes">
        {[100, 140].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="78" r="15" fill="#1d2433" />
            <circle cx={cx} cy="78" r="12" fill={`url(#${id('lens')})`} />
            <g className="yb-pupil">
              <path d={`M${cx - 8} ${78 + 5} A 9.5 9.5 0 0 0 ${cx + 8} ${78 + 5}`} fill="none" stroke="#38d6ff" strokeWidth="2.6" strokeLinecap="round" filter={`url(#${id('glow')})`} />
              <circle cx={cx - 4} cy="73" r="3" fill="#fff" opacity=".9" />
              <circle cx={cx + 3.5} cy="76" r="1.3" fill="#fff" opacity=".6" />
            </g>
          </g>
        ))}
      </g>
      {/* Cheeks and smile */}
      <ellipse cx="88" cy="98" rx="6" ry="3.2" fill="#f6447e" opacity=".22" />
      <ellipse cx="152" cy="98" rx="6" ry="3.2" fill="#f6447e" opacity=".22" />
      <path className="yb-smile" d="M111 99 Q120 106 129 99" fill="none" stroke="#1d2433" strokeWidth="2.6" strokeLinecap="round" />
    </g>
  );

  return (
    <svg
      ref={ref}
      className={`yb yb--${variant}${mood ? ` is-${mood}` : ''} ${className}`}
      viewBox={head ? '50 2 140 126' : '0 0 240 240'}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={id('shell')} cx=".38" cy=".3" r=".85">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".65" stopColor="#f1f3f7" />
          <stop offset="1" stopColor="#cfd5df" />
        </radialGradient>
        <radialGradient id={id('lens')} cx=".4" cy=".35" r=".8">
          <stop offset="0" stopColor="#2a3550" />
          <stop offset="1" stopColor="#05070d" />
        </radialGradient>
        <radialGradient id={id('ear')} cx=".4" cy=".4" r=".7">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#c9d0db" />
        </radialGradient>
        <linearGradient id={id('cape')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff5a5f" />
          <stop offset=".6" stopColor="#ef2d4f" />
          <stop offset="1" stopColor="#c81e45" />
        </linearGradient>
        <linearGradient id={id('capeIn')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b3173c" />
          <stop offset="1" stopColor="#8e1030" />
        </linearGradient>
        <filter id={id('glow')} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {head ? Head : (
        <>
          <ellipse className="yb-shadow" cx="120" cy="229" rx="46" ry="5.5" fill="#000" opacity=".18" />
          <g className="yb-float">
            {/* Cape, behind everything */}
            <g className="yb-cape">
              <path d="M92 118 C72 132 44 158 18 192 C40 186 58 198 80 189 C100 202 120 192 140 199 C162 190 186 198 220 178 C198 160 172 134 148 118 Z" fill={`url(#${id('capeIn')})`} />
              <path className="yb-cape-front" d="M92 118 C74 136 50 162 26 194 C46 188 62 199 82 190 C102 203 121 193 140 200 C160 192 182 198 212 180 C192 162 168 136 148 118 Q120 132 92 118 Z" fill={`url(#${id('cape')})`} />
            </g>
            {/* Left arm, reaching out */}
            <g className="yb-arm-l">
              <rect x="52" y="122" width="44" height="13" rx="6.5" fill={`url(#${id('shell')})`} />
              <circle cx="96" cy="128.5" r="7.5" fill="#1d2433" />
              <circle cx="50" cy="128.5" r="8.5" fill="#fff" stroke="#d5dbe4" />
              <path d="M44 124 l-5 -3 M43 129 l-6 0 M44 133 l-5 3" stroke="#1d2433" strokeWidth="2.4" strokeLinecap="round" />
            </g>
            {/* Right arm, waving */}
            <g className="yb-arm-r">
              <rect x="144" y="122" width="40" height="13" rx="6.5" fill={`url(#${id('shell')})`} />
              <circle cx="144" cy="128.5" r="7.5" fill="#1d2433" />
              <circle cx="186" cy="128.5" r="8.5" fill="#fff" stroke="#d5dbe4" />
              <path d="M191 123 l4 -4 M193 128 l6 -1 M192 133 l5 3" stroke="#1d2433" strokeWidth="2.4" strokeLinecap="round" />
            </g>
            {/* Legs */}
            <g className="yb-legs">
              <circle cx="107" cy="180" r="7" fill="#1d2433" />
              <rect x="98" y="181" width="18" height="25" rx="9" fill={`url(#${id('shell')})`} />
              <circle cx="134" cy="180" r="7" fill="#1d2433" />
              <rect x="126" y="179" width="18" height="21" rx="9" fill={`url(#${id('shell')})`} />
            </g>
            {/* Body with a chest light */}
            <ellipse cx="120" cy="150" rx="31" ry="35" fill={`url(#${id('shell')})`} />
            <rect className="yb-chest" x="110" y="133" width="20" height="7" rx="3.5" fill="#7fe3ff" filter={`url(#${id('glow')})`} />
            {/* Scarf collar */}
            <path d="M84 112 Q120 132 156 112 Q156 126 120 133 Q84 126 84 112 Z" fill={`url(#${id('cape')})`} />
            {Head}
          </g>
        </>
      )}
    </svg>
  );
}
