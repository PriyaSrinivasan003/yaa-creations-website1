'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { BROWSER_BAR } from '@/lib/theme';

const root = () => document.documentElement;
const isDark = () => root().getAttribute('data-theme') === 'dark';

function saved() {
  try {
    const value = localStorage.getItem('theme');
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function apply(theme) {
  root().setAttribute('data-theme', theme);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BROWSER_BAR[theme]);
}

function watch(notify) {
  const observer = new MutationObserver(notify);
  observer.observe(root(), { attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

export default function ThemeToggle() {
  const dark = useSyncExternalStore(watch, isDark, () => false);

  // Until the visitor chooses, follow the device when it changes.
  useEffect(() => {
    const device = matchMedia('(prefers-color-scheme: dark)');
    const sync = () => apply(saved() ?? (device.matches ? 'dark' : 'light'));
    device.addEventListener('change', sync);
    return () => device.removeEventListener('change', sync);
  }, []);

  const toggle = () => {
    const next = isDark() ? 'light' : 'dark';
    try { localStorage.setItem('theme', next); } catch {}
    apply(next);
  };

  return (
    <button type="button" className="theme-toggle" role="switch" aria-checked={dark} aria-label="Dark mode" onClick={toggle}>
      <svg className="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z" /></svg>
      <svg className="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.300 5.300 7 7M17 17l1.700 1.700M18.700 5.300 17 7M7 17l-1.700 1.700" /></svg>
    </button>
  );
}
