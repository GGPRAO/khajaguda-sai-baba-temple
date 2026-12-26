import React from 'react';
import { motion } from 'framer-motion';
import { SceneArt } from '../components/Artwork.jsx';
import CinematicHero from '../components/CinematicHero.jsx';
import { SectionTitle } from '../components/Layout.jsx';
import { teachings } from '../data/siteData.js';

export default function Home({ go }) {
  return (
    <>
      {/* ---------- Cinematic scroll-scrubbed hero ---------- */}
      <CinematicHero go={go} />
      <div className="marigold-strip" aria-hidden="true">🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️</div>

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
