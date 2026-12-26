import React from 'react';
import { motion } from 'framer-motion';
import { SceneArt } from '../components/Artwork.jsx';
import CinematicHero from '../components/CinematicHero.jsx';
import ScrollVideoHero from '../components/ScrollVideoHero.jsx';
import Tilt from '../components/Tilt.jsx';
import { SectionTitle } from '../components/Layout.jsx';
import { teachings } from '../data/siteData.js';

export default function Home({ go }) {
  return (
    <>
      {/* ---------- Cinematic scroll-scrubbed hero ---------- */}
      <CinematicHero go={go} />
      <div className="marigold-strip" aria-hidden="true">🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️</div>


      {/* ---------- 3D temple building scroll section ---------- */}
      <ScrollVideoHero
        video="videos/temple-3d.mp4"
        poster="images/temple-3d-poster.jpg"
        ariaLabel="Khajaguda Sai Baba Temple in 3D"
        videoLabel="3D white and gold temple building slowly orbiting towards the glowing entrance"
        heightVh={300}
        stages={[
          <>
            <p className="text-xs font-bold tracking-[0.5em] text-amber-300 sm:text-sm">OUR TEMPLE IN 3D</p>
            <p className="cinematic-shadow mt-4 font-display text-4xl font-black leading-tight sm:text-6xl lg:text-7xl">
              Khajaguda<br /><span className="text-amber-300">Sai Baba Temple</span>
            </p>
          </>,
          <>
            <h2 className="cinematic-shadow font-display text-3xl font-black leading-tight sm:text-5xl">
              A House of <span className="text-amber-300">Shraddha &amp; Saburi</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-amber-50 sm:text-lg">
              Faith and patience — walk around Baba’s home as the gopuram glows in golden light.
            </p>
          </>,
          <>
            <p className="text-xs font-bold tracking-[0.4em] text-amber-300">ALL ARE WELCOME</p>
            <h2 className="cinematic-shadow mt-3 font-display text-3xl font-black leading-tight sm:text-5xl">Come for Darshan</h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-amber-50 sm:text-base">
              Morning and evening darshan, Thursday Annadanam Seva, bhajans and festivals.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={() => go('contact')} className="rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-amber-300">📍 Visit / Contact</button>
              <button type="button" onClick={() => go('about')} className="rounded-full border-2 border-amber-300 bg-black/35 px-6 py-3 font-semibold text-amber-100 backdrop-blur transition hover:bg-black/55 focus:outline-none focus:ring-2 focus:ring-amber-300">📖 About the Temple</button>
            </div>
          </>,
        ]}
        fallback={
          <>
            <p className="font-display text-sm font-bold tracking-[0.45em] text-amber-300">OUR TEMPLE IN 3D</p>
            <h2 className="cinematic-shadow mt-4 font-display text-4xl font-black leading-tight sm:text-6xl">Khajaguda Sai Baba Temple</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-amber-50">A house of Shraddha and Saburi — faith and patience. All are welcome for darshan.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={() => go('contact')} className="rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-3 font-semibold text-white shadow-lg">📍 Visit / Contact</button>
              <button type="button" onClick={() => go('about')} className="rounded-full border-2 border-amber-300 bg-black/35 px-6 py-3 font-semibold text-amber-100 backdrop-blur">📖 About the Temple</button>
            </div>
          </>
        }
      />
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
              <Tilt key={card.title} className="h-full">
              <motion.article key={card.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
                className="h-full overflow-hidden rounded-3xl border border-amber-200 bg-white shadow-md">
                <div className="aspect-[4/3]"><SceneArt scene={card.scene} title={card.title} /></div>
                <div className="p-5">
                  <h3 id={i === 0 ? 'home-annadanam' : undefined} className="font-display text-xl font-bold text-orange-950">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">{card.text}</p>
                </div>
              </motion.article>
              </Tilt>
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
              <Tilt key={t.title} className="h-full">
              <motion.article key={t.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="h-full rounded-3xl border border-amber-100 bg-[#fffaf0] p-6 text-center shadow-sm">
                <div className="text-3xl" aria-hidden="true">🪔</div>
                <h3 className="mt-3 font-display text-lg font-bold text-orange-950">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{t.text}</p>
              </motion.article>
              </Tilt>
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
