'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { smooth } from '@/lib/motion';

const LINKS = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/products', 'Products'],
  ['/services', 'Services'],
  ['/news', 'News'],
  ['/life', 'Life at Yaa'],
  ['/careers', 'Careers'],
  ['/contact', 'Contact'],
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const behind = () => document.querySelectorAll('main, .site-footer');
    behind().forEach((el) => (el.inert = true));
    smooth.lenis?.stop();
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggle.current.focus();
    };
    const wide = matchMedia('(min-width: 1181px)');
    const close = () => setOpen(false);
    addEventListener('keydown', onKey);
    wide.addEventListener('change', close);
    return () => {
      behind().forEach((el) => (el.inert = false));
      smooth.lenis?.start();
      removeEventListener('keydown', onKey);
      wide.removeEventListener('change', close);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="bar">
        <Link className="brand" href="/" aria-label="Yaa Creations home">
          <img src="/logo.svg" alt="Yaa Creations. We Make IT Happen" width="165" height="48" />
        </Link>
        <nav className={open ? 'nav is-open' : 'nav'} id="site-nav" aria-label="Main" onClick={(e) => e.target.closest('a') && setOpen(false)}>
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>{label}</Link>
          ))}
          <Link className="nav-demo" href="/contact">Book a Demo</Link>
        </nav>
        <Link className="btn btn-solid btn-small" href="/contact">Book a Demo</Link>
        <button ref={toggle} className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          <span className="sr-only">Menu</span><i /><i />
        </button>
      </div>
    </header>
  );
}
