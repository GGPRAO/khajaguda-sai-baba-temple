import React from 'react';

/*
 * Product-landing marquee ticker strip (like "100% NATURAL • FRESH
 * PRESSED" in the reference reel). Pure CSS animation; pauses for
 * prefers-reduced-motion (see index.css). Content is decorative
 * repetition of phrases already on the page, so aria-hidden.
 */
export default function Marquee({
  items = ['Om Sai Ram', 'Shraddha', 'Saburi', 'Annadanam Every Thursday'],
  className = 'bg-[#431407] text-amber-300',
  separator = '✦',
}) {
  const row = [...items, ...items, ...items];
  return (
    <div className={`marquee overflow-hidden py-2.5 ${className}`} aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((half) => (
          <span key={half} className="marquee-half">
            {row.map((item, i) => (
              <span key={`${half}-${i}`} className="mx-4 inline-flex items-center gap-8 whitespace-nowrap text-[13px] font-extrabold uppercase tracking-[0.22em] sm:text-sm">
                {item}
                <span className="text-[11px] opacity-80">{separator}</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
