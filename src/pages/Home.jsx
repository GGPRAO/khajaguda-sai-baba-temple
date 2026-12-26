import React from 'react';
import { motion } from 'framer-motion';
import { SaiBabaFigure, Diya, SceneArt } from '../components/Artwork.jsx';
import ChantControl from '../components/ChantControl.jsx';
import { SectionTitle } from '../components/Layout.jsx';
import { teachings } from '../data/siteData.js';

const flowers = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 53) % 100}%`, delay: `${(i % 9) * 1.4}s`, duration: `${11 + (i % 6) * 2}s`,
  size: 14 + (i % 4) * 7, emoji: ['🌼', '🌸', '🏵️', '🌺'][i % 4],
}));

export default function Home({ go }) {
  return (
    <>
      {/* ---------- Animated hero ---------- */}
      <section className="hero relative overflow-hidden" aria-label="Welcome to Khajaguda Sai Baba Temple">
        <div className="divine-rays" aria-hidden="true" />
        <div className="absolute inset-0" aria-hidden="true">
          {flowers.map((f, i) => (
            <span key={i} className="falling-flower" style={{ left: f.left, animationDelay: f.delay, animationDuration: f.duration, fontSize: f.size }}>{f.emoji}</span>
          ))}
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-14 lg:grid-cols-2 lg:pt-20">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="om-sai-ram font-display text-lg font-bold tracking-[0.35em] text-amber-700" aria-label="Om Sai Ram">॥ OM SAI RAM ॥</p>
            <h1 className="mt-3 font-display text-4xl font-black leading-tight text-orange-950 sm:text-5xl lg:text-6xl">
              Khajaguda<br /><span className="gold-text">Sai Baba Temple</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone-700">
              A sacred place of Shraddha and Saburi — faith and patience. Come for darshan,
              stay for blessings, and join the Annadanam Seva every Thursday.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button type="button" onClick={() => go('annadanam')} className="rounded-full bg-gradient-to-r from-amber-600 to-orange-600 px-6 py-3 font-semibold text-white shadow-lg hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-amber-400">
                🍚 Thursday Annadanam Seva
              </button>
              <button type="button" onClick={() => go('donate')} className="rounded-full border-2 border-amber-600 bg-white/80 px-6 py-3 font-semibold text-amber-800 hover:bg-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-400">
                🪔 Donate
              </button>
              <button type="button" onClick={() => go('contact')} className="rounded-full border-2 border-orange-200 bg-white/60 px-6 py-3 font-semibold text-orange-950 hover:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400">
                📍 Visit the Temple
              </button>
            </div>
            <div className="mt-6"><ChantControl /></div>
            <p className="mt-2 text-xs text-stone-500">Soft generated devotional ambience (no copyrighted audio). Replace with an official recording anytime — see README.</p>
          </motion.div>

          <div className="relative mx-auto w-full max-w-md" aria-hidden="false">
            <div className="temple-arch relative overflow-hidden px-6 pb-4 pt-10">
              <div className="halo-pulse" aria-hidden="true" />
              {/* Sai Baba walking in, then blessing */}
              <motion.div
                initial={{ x: -190, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 2.6, ease: 'easeOut' }}
                className="relative z-10 mx-auto w-52 sm:w-64"
              >
                <div className="baba-walk"><SaiBabaFigure className="w-full drop-shadow-2xl" /></div>
              </motion.div>
              <div className="relative z-10 -mt-3 flex items-end justify-center gap-5" aria-hidden="true">
                <Diya className="w-14" /><Diya className="w-20" delay="0.35s" /><Diya className="w-14" delay="0.7s" />
              </div>
              <p className="relative z-10 pb-2 pt-1 text-center font-serif2 text-xl italic text-orange-900">“Sabka Malik Ek” — One God governs all</p>
            </div>
            <p className="mt-3 text-center text-xs text-stone-500">Respectful illustration placeholder — official Sai Baba photograph to be added.</p>
          </div>
        </div>
        <div className="marigold-strip" aria-hidden="true">🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️</div>
      </section>

      {/* ---------- Annadanam highlight ---------- */}
      <section className="bg-gradient-to-b from-amber-50 to-white py-16" aria-labelledby="home-annadanam">
        <div className="mx-auto max-w-7xl px-4">
          <SectionTitle eyebrow="Seva · Every Thursday" title="Every Thursday – Sai Baba Annadanam Seva"
            text="In Baba’s name, food is lovingly cooked and served to every devotee who comes. No one returns hungry from Baba’s door." />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { scene: 'cooking', title: 'Cooking with Devotion', text: 'Volunteers prepare fresh, sattvic food from early morning.' },
              { scene: 'serving', title: 'Serving Every Devotee', text: 'Hot meals served with respect to all, without distinction.' },
              { scene: 'volunteers', title: 'Volunteers in Seva', text: 'Join hands in cooking, serving and cleaning — seva is worship.' },
            ].map((card, i) => (
              <motion.article key={card.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
                className="overflow-hidden rounded-3xl border border-amber-200 bg-white shadow-md hover:shadow-xl">
                <div className="aspect-[4/3]"><SceneArt scene={card.scene} title={card.title} /></div>
                <div className="p-5">
                  <h3 id={i === 0 ? 'home-annadanam' : undefined} className="font-display text-xl font-bold text-orange-950">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">{card.text}</p>
                </div>
              </motion.article>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => go('annadanam')} className="rounded-full bg-amber-600 px-6 py-3 font-semibold text-white shadow hover:bg-amber-700">View Annadanam Seva</button>
            <button type="button" onClick={() => go('donate')} className="rounded-full border-2 border-amber-600 px-6 py-3 font-semibold text-amber-800 hover:bg-amber-50">Sponsor This Thursday</button>
          </div>
        </div>
      </section>

      {/* ---------- Teachings ---------- */}
      <section className="py-16" aria-label="Sai Baba teachings">
        <div className="mx-auto max-w-7xl px-4">
          <SectionTitle eyebrow="Teachings" title="Baba’s Message for Every Devotee" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teachings.map((t, i) => (
              <motion.article key={t.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="rounded-3xl border border-amber-100 bg-[#fffaf0] p-6 text-center shadow-sm">
                <div className="text-3xl" aria-hidden="true">🪔</div>
                <h3 className="mt-3 font-display text-lg font-bold text-orange-950">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{t.text}</p>
              </motion.article>
            ))}
          </div>
          <div className="mt-10 grid gap-4 text-center sm:grid-cols-3">
            {[
              { page: 'about', label: '📖 Temple & Baba’s History' },
              { page: 'gallery', label: '🖼️ Photo & Video Gallery' },
              { page: 'leadership', label: '🙏 Chairman & Directors' },
            ].map((b) => (
              <button key={b.page} type="button" onClick={() => go(b.page)} className="rounded-2xl border border-amber-200 bg-white px-5 py-4 font-semibold text-orange-950 shadow-sm hover:bg-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-400">{b.label}</button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
