import React from 'react';

/** Respectful SVG devotional artwork placeholders.
 *  Replace with official temple photographs in public/images/ (see README). */

export function SaiBabaFigure({ className = '', blessing = true }) {
  return (
    <svg viewBox="0 0 200 320" className={className} role="img" aria-label="Illustration of Sai Baba blessing devotees">
      <defs>
        <linearGradient id="robe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff7ed" /><stop offset="1" stopColor="#fed7aa" />
        </linearGradient>
        <radialGradient id="halo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fde68a" stopOpacity="0.95" /><stop offset="1" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="62" r="58" fill="url(#halo)" />
      <circle cx="100" cy="62" r="34" fill="none" stroke="#f59e0b" strokeWidth="3" opacity="0.8" />
      {/* head cloth */}
      <path d="M72 58 Q100 18 128 58 L124 78 Q100 62 76 78 Z" fill="#ffffff" stroke="#d97706" strokeWidth="2" />
      <ellipse cx="100" cy="72" rx="22" ry="26" fill="#f2c79b" />
      <path d="M84 88 Q100 118 116 88 Q112 122 100 126 Q88 122 84 88" fill="#e7e5e4" />
      <circle cx="92" cy="70" r="2.4" fill="#44403c" /><circle cx="108" cy="70" r="2.4" fill="#44403c" />
      <path d="M92 82 Q100 87 108 82" fill="none" stroke="#92400e" strokeWidth="2" strokeLinecap="round" />
      {/* body / kafni robe */}
      <path d="M100 104 C66 112 54 150 58 300 L142 300 C146 150 134 112 100 104 Z" fill="url(#robe)" stroke="#d97706" strokeWidth="2" />
      <path d="M100 104 L100 300" stroke="#fdba74" strokeWidth="3" />
      <path d="M62 210 Q100 228 138 210" fill="none" stroke="#f59e0b" strokeWidth="4" />
      {/* blessing arm (raised, palm forward) */}
      {blessing && (
        <g className="blessing-arm">
          <path d="M132 130 Q168 118 172 84" fill="none" stroke="#fff7ed" strokeWidth="20" strokeLinecap="round" />
          <circle cx="174" cy="76" r="13" fill="#f2c79b" stroke="#d97706" />
          <path d="M166 64 v-10 M174 62 v-12 M182 64 v-10" stroke="#f2c79b" strokeWidth="5" strokeLinecap="round" />
        </g>
      )}
      {/* other arm holding satka staff */}
      <path d="M68 132 Q40 168 38 210" fill="none" stroke="#fff7ed" strokeWidth="18" strokeLinecap="round" />
      <path d="M36 96 L34 302" stroke="#92400e" strokeWidth="5" strokeLinecap="round" />
      <circle cx="38" cy="214" r="11" fill="#f2c79b" stroke="#d97706" />
      <ellipse cx="100" cy="306" rx="58" ry="8" fill="#92400e" opacity="0.18" />
    </svg>
  );
}

export function Diya({ className = '', delay = '0s' }) {
  return (
    <svg viewBox="0 0 80 60" className={className} aria-hidden="true">
      <ellipse cx="40" cy="22" rx="16" ry="20" fill="#fbbf24" opacity="0.35" />
      <path className="flame" style={{ animationDelay: delay }} d="M40 6 C48 18 48 28 40 34 C32 28 32 18 40 6" fill="#f59e0b" />
      <path d="M40 16 C44 23 44 29 40 32 C36 29 36 23 40 16" fill="#fef3c7" />
      <path d="M8 36 Q40 58 72 36 Q66 54 40 54 Q14 54 8 36" fill="#b45309" />
      <ellipse cx="40" cy="36" rx="32" ry="5" fill="#92400e" />
    </svg>
  );
}

const sceneBg = {
  baba: ['#fff7ed', '#fde68a'], light: ['#fef3c7', '#f59e0b'], temple: ['#fff7ed', '#fdba74'],
  diya: ['#451a03', '#92400e'], cooking: ['#fff7ed', '#fed7aa'], serving: ['#fef3c7', '#fcd34d'],
  volunteers: ['#fff7ed', '#fde68a'], devotees: ['#fef9c3', '#fbbf24'], festival: ['#fff1f2', '#fda4af'],
  deepam: ['#451a03', '#b45309'],
};
const sceneEmoji = { cooking: '🍲', serving: '🍚', volunteers: '🙏', devotees: '🙏', festival: '🌼', light: '✨' };

export function SceneArt({ scene, title }) {
  const [a, b] = sceneBg[scene] || sceneBg.temple;
  const dark = scene === 'diya' || scene === 'deepam';
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={`${title} – placeholder artwork, official photo to be added`}>
      <defs><linearGradient id={`g-${scene}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
      <rect width="400" height="300" fill={`url(#g-${scene})`} />
      <circle cx="200" cy="118" r="86" fill="#fde68a" opacity="0.55" />
      {(scene === 'temple' || scene === 'devotees' || scene === 'festival') && (
        <g fill="#b45309"><path d="M200 28 L268 150 H238 V262 H162 V150 H132 Z" /><rect x="186" y="196" width="28" height="66" rx="14" fill="#451a03" /><circle cx="200" cy="24" r="9" fill="#f59e0b" /></g>
      )}
      {(scene === 'baba' || scene === 'light') && <g transform="translate(128,8) scale(0.72)"><SaiBabaFigure /></g>}
      {(scene === 'diya' || scene === 'deepam') && (
        <g><g transform="translate(60,150) scale(1.6)"><Diya /></g><g transform="translate(165,120) scale(2)"><Diya delay="0.4s" /></g><g transform="translate(285,150) scale(1.6)"><Diya delay="0.8s" /></g></g>
      )}
      {sceneEmoji[scene] && <text x="200" y="185" fontSize="92" textAnchor="middle">{sceneEmoji[scene]}</text>}
      {scene === 'cooking' && <g stroke="#92400e" strokeWidth="5" fill="none" opacity="0.7"><path className="steam" d="M170 96 q8-18 0-34" /><path className="steam" d="M205 96 q8-18 0-34" /><path className="steam" d="M240 96 q8-18 0-34" /></g>}
      <text x="200" y="288" fontSize="15" textAnchor="middle" fill={dark ? '#fde68a' : '#92400e'} fontFamily="Georgia">Placeholder artwork — official photo to be added</text>
    </svg>
  );
}
