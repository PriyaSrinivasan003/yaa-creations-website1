'use client';

// A video embed that costs nothing until it is wanted: a poster and a play button first,
// the real player (with its heavy third-party scripts) only after a click. Keeps scrolling smooth.
import { useState } from 'react';

export default function LiteEmbed({ src, title, poster, label = 'Play video', className = '', allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen' }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return <iframe className={className} src={src} title={title} allow={allow} allowFullScreen />;
  }

  return (
    <button type="button" className={`lite ${className}`} onClick={() => setPlaying(true)}>
      {poster && <img src={poster} alt="" loading="lazy" decoding="async" />}
      <span className="lite-play" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" /></svg>
      </span>
      <span className="lite-label">{label}<span className="sr-only">: {title}</span></span>
    </button>
  );
}
