'use client';

// Shown if a page fails while running in the browser, instead of a blank screen.
import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({ error, reset }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <main id="main" className="nf graph">
      <div className="wrap nf-body">
        <p className="eyebrow">Something went wrong</p>
        <h2>We hit a snag loading this page.</h2>
        <p>Please try again. If it keeps happening, call us on +91 90801 85828.</p>
        <div className="nf-links">
          <button type="button" className="btn btn-solid" onClick={() => reset()}>Try again</button>
          <Link className="btn btn-line" href="/">Back to home</Link>
        </div>
      </div>
    </main>
  );
}
