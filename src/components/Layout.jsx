import React, { useEffect, useState } from 'react';
import { navItems, temple } from '../data/siteData.js';
import ChantControl from './ChantControl.jsx';

export function Header({ page, go }) {
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [page]);
  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#431407]/10 bg-[#fff6e5]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <button type="button" onClick={() => go('home')} className="flex items-center gap-3 text-left focus:outline-none focus:ring-2 focus:ring-amber-400 rounded-lg" aria-label="Khajaguda Sai Baba Temple – home">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[#f5a800] text-xl shadow" aria-hidden="true">🛕</span>
          <span>
            <span className="block font-display text-base font-bold leading-tight text-orange-950 sm:text-lg">Khajaguda Sai Baba Temple</span>
            <span className="block text-xs font-semibold tracking-[0.25em] text-amber-700">OM SAI RAM</span>
          </span>
        </button>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navItems.filter((i) => i.id !== 'donate').map((item) => (
            <button key={item.id} type="button" onClick={() => go(item.id)} aria-current={page === item.id ? 'page' : undefined}
              className={`rounded-full px-3.5 py-2 text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-amber-400 ${page === item.id ? 'bg-[#431407] text-[#fff6e5]' : 'text-[#431407] hover:bg-[#f5a800]/30'}`}>
              {item.label}
            </button>
          ))}
        </nav>
        <button type="button" onClick={() => go('donate')} aria-current={page === 'donate' ? 'page' : undefined}
          className="pill-btn pill-dark ml-auto shrink-0 !px-5 !py-2.5 text-sm lg:ml-0">
          Donate →
        </button>
        <button type="button" className="rounded-full border-2 border-[#431407]/20 px-3 py-2 text-[#431407] lg:hidden" aria-expanded={open} aria-label="Toggle navigation menu" onClick={() => setOpen(!open)}>
          {open ? '✕' : '☰'}
        </button>
      </div>
      {open && (
        <nav className="border-t border-amber-100 px-4 py-3 lg:hidden" aria-label="Mobile">
          <ul className="grid gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <button type="button" onClick={() => go(item.id)} aria-current={page === item.id ? 'page' : undefined}
                  className={`w-full rounded-lg px-3 py-2.5 text-left font-semibold ${page === item.id ? 'bg-amber-600 text-white' : 'text-orange-950 hover:bg-amber-100'}`}>
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

export function Footer({ go }) {
  return (
    <footer className="mt-0 bg-orange-950 text-amber-100">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4">
        <div>
          <p className="font-display text-lg font-bold text-white">Khajaguda Sai Baba Temple</p>
          <p className="mt-2 text-sm leading-relaxed">Om Sai Ram. A place of faith, patience and service — with Annadanam Seva every Thursday.</p>
          <div className="mt-4"><ChantControl /></div>
        </div>
        <nav aria-label="Footer">
          <p className="font-semibold text-amber-300">Explore</p>
          <ul className="mt-3 space-y-2 text-sm">
            {navItems.map((i) => <li key={i.id}><button type="button" className="hover:text-white hover:underline" onClick={() => go(i.id)}>{i.label}</button></li>)}
          </ul>
        </nav>
        <div>
          <p className="font-semibold text-amber-300">Temple Timings</p>
          <ul className="mt-3 space-y-2 text-sm">{temple.timings.map((t) => <li key={t.label}><span className="text-white">{t.label}:</span> {t.time}</li>)}</ul>
        </div>
        <div>
          <p className="font-semibold text-amber-300">Contact</p>
          <p className="mt-3 text-sm">{temple.address}</p>
          <p className="mt-2 text-sm">{temple.phone}</p>
          <p className="mt-2 text-sm">{temple.email}</p>
          <button type="button" onClick={() => go('donate')} className="mt-4 rounded-full bg-amber-500 px-5 py-2.5 font-semibold text-orange-950 hover:bg-amber-400">Donate for Annadanam</button>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-amber-200/80">
        © {new Date().getFullYear()} Khajaguda Sai Baba Temple · Om Sai Ram · Placeholder details marked “[OFFICIAL DETAILS NEEDED]” to be confirmed by the temple office.
      </div>
    </footer>
  );
}

export function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      {eyebrow && <p className="eyebrow-pill bg-[#431407] text-amber-300">{eyebrow}</p>}
      <h2 className="mega mt-4 text-4xl text-[#431407] sm:text-6xl">{title}</h2>
      <div className="mx-auto mt-4 flex items-center justify-center gap-2" aria-hidden="true">
        <span className="h-px w-14 bg-amber-400" /><span className="text-amber-600">🪔</span><span className="h-px w-14 bg-amber-400" />
      </div>
      {text && <p className="mt-4 leading-relaxed text-stone-700">{text}</p>}
    </div>
  );
}

export function PlaceholderNote({ children }) {
  return <p className="rounded-xl border border-dashed border-amber-400 bg-amber-50 px-4 py-3 text-sm text-amber-900">✏️ {children}</p>;
}
