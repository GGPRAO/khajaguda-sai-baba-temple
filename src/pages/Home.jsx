import React from 'react';
import { motion } from 'framer-motion';
import { SceneArt } from '../components/Artwork.jsx';
import CinematicHero from '../components/CinematicHero.jsx';
import ScrollVideoHero from '../components/ScrollVideoHero.jsx';
import Marquee from '../components/Marquee.jsx';
import Tilt from '../components/Tilt.jsx';
import { teachings, leadership } from '../data/siteData.js';

const base = import.meta.env.BASE_URL;

export default function Home({ go }) {
  return (
    <>
      {/* ---------- Hero: solid saffron frame, huge type, marquee ---------- */}
      <CinematicHero go={go} />

      {/* ---------- Annadanam: product-landing big type on solid cream ---------- */}
      <section className="section-cream py-20 sm:py-28" aria-labelledby="home-annadanam">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="eyebrow-pill bg-[#431407] text-amber-300">Seva · Every Thursday</p>
          <h2 id="home-annadanam" className="mega mega-section mt-5">
            Food is<br /><span className="text-[#d97706]">Prayer.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-[#431407]/80">
            Every Thursday – Sai Baba Annadanam Seva. In Baba’s name, food is lovingly
            cooked and served to every devotee who comes. No one returns hungry from Baba’s door.
          </p>

          <div className="mt-12 overflow-hidden rounded-[2rem] shadow-2xl">
            <img
              src={`${base}images/annadanam-poster.jpg`}
              alt="Sai Baba blessing devotees as prasadam is served"
              className="aspect-[16/9] w-full object-cover object-center"
              loading="lazy"
            />
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { scene: 'cooking', title: 'Cooking with Devotion', text: 'Volunteers prepare fresh, sattvic food from early morning.', cls: 'bg-[#f5a800]' },
              { scene: 'serving', title: 'Serving Every Devotee', text: 'Hot meals served with respect to all, without distinction.', cls: 'bg-white' },
              { scene: 'volunteers', title: 'Volunteers in Seva', text: 'Join hands in cooking, serving and cleaning — seva is worship.', cls: 'bg-[#431407] text-[#fff6e5]' },
            ].map((card, i) => (
              <Tilt key={card.title} className="h-full">
                <motion.article
                  initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.12 }}
                  className={`h-full overflow-hidden rounded-[1.75rem] shadow-lg ${card.cls}`}
                >
                  <div className="aspect-[4/3]"><SceneArt scene={card.scene} title={card.title} /></div>
                  <div className="p-6">
                    <h3 className="mega text-2xl">{card.title}</h3>
                    <p className="mt-2 text-sm font-medium leading-relaxed opacity-80">{card.text}</p>
                  </div>
                </motion.article>
              </Tilt>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <button type="button" onClick={() => go('annadanam')} className="pill-btn pill-dark">View Annadanam Seva →</button>
            <button type="button" onClick={() => go('donate')} className="pill-btn pill-outline-dark">Sponsor This Thursday</button>
          </div>
        </div>
      </section>

      <Marquee items={['Annadanam Every Thursday', 'No One Returns Hungry', 'Om Sai Ram']} className="bg-[#f5a800] text-[#431407]" />

      {/* ---------- 3D temple building scroll section ---------- */}
      <ScrollVideoHero
        video="videos/temple-3d.mp4"
        poster="images/temple-3d-poster.jpg"
        ariaLabel="Khajaguda Sai Baba Temple in 3D"
        videoLabel="3D white and gold temple building slowly orbiting towards the glowing entrance"
        heightVh={300}
        frameClassName="bg-[#431407]"
        marqueeItems={['Come for Darshan', 'Shraddha', 'Saburi', 'Om Sai Ram']}
        marqueeClassName="bg-[#f5a800] text-[#431407]"
        stages={[
          <>
            <p className="eyebrow-pill bg-[#f5a800] text-[#431407]">Our Temple in 3D</p>
            <p className="mega mega-section cinematic-shadow mt-5 text-[#fff6e5]">
              Come for<br /><span className="text-[#f5a800]">Darshan</span>
            </p>
          </>,
          <>
            <h2 className="mega mega-section cinematic-shadow text-[#fff6e5]">
              Shraddha.<br /><span className="mega-outline">Saburi.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base font-medium text-amber-50 sm:text-lg">
              Faith and patience — walk around Baba’s home as the gopuram glows in golden light.
            </p>
          </>,
          <>
            <p className="eyebrow-pill bg-[#fff6e5] text-[#431407]">All Are Welcome</p>
            <h2 className="mega mega-section cinematic-shadow mt-4 text-[#fff6e5]">
              Khajaguda<br /><span className="text-[#f5a800]">Sai Baba Temple</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm font-medium text-amber-50 sm:text-base">
              Morning and evening darshan, Thursday Annadanam Seva, bhajans and festivals.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={() => go('contact')} className="pill-btn pill-saffron">Visit / Contact →</button>
              <button type="button" onClick={() => go('about')} className="pill-btn pill-outline-cream">About the Temple</button>
            </div>
          </>,
        ]}
        fallback={
          <>
            <p className="eyebrow-pill bg-[#f5a800] text-[#431407]">Our Temple in 3D</p>
            <h2 className="mega mega-section cinematic-shadow mt-5 text-[#fff6e5]">Come for Darshan</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg font-medium text-amber-50">
              Khajaguda Sai Baba Temple — a house of Shraddha and Saburi. All are welcome.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={() => go('contact')} className="pill-btn pill-saffron">Visit / Contact →</button>
              <button type="button" onClick={() => go('about')} className="pill-btn pill-outline-cream">About the Temple</button>
            </div>
          </>
        }
      />

      {/* ---------- Teachings: big-type solid cards on maroon ---------- */}
      <section className="section-maroon py-20 sm:py-28" aria-label="Sai Baba teachings">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="eyebrow-pill bg-[#f5a800] text-[#431407]">Teachings</p>
          <h2 className="mega mega-section mt-5">
            Baba’s<br /><span className="mega-outline">Message</span>
          </h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {teachings.map((t, i) => (
              <Tilt key={t.title} className="h-full">
                <motion.article
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className={`h-full rounded-[1.75rem] p-7 ${i % 2 ? 'bg-[#fff6e5] text-[#431407]' : 'bg-[#f5a800] text-[#431407]'}`}
                >
                  <div className="text-3xl" aria-hidden="true">🪔</div>
                  <h3 className="mega mt-4 text-2xl">{t.title}</h3>
                  <p className="mt-3 text-sm font-medium leading-relaxed opacity-80">{t.text}</p>
                </motion.article>
              </Tilt>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Leadership teaser: solid saffron ---------- */}
      <section className="section-saffron py-20 sm:py-28" aria-label="Chairman and Directors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="eyebrow-pill bg-[#431407] text-amber-300">Leadership</p>
          <h2 className="mega mega-section mt-5">
            Serving<br />Baba’s Home
          </h2>
          <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-[#431407]/85">
            The Chairman and Directors who look after the temple, Thursday Annadanam
            and devotee welfare.
          </p>
          <div className="mt-10 flex flex-wrap gap-3" aria-hidden="true">
            {leadership.map((p) => (
              <span key={p.role + p.initials} className="grid h-16 w-16 place-items-center rounded-full bg-[#431407] font-mega text-lg font-black text-[#f5a800] shadow-lg sm:h-20 sm:w-20 sm:text-xl">
                {p.initials}
              </span>
            ))}
          </div>
          <button type="button" onClick={() => go('leadership')} className="pill-btn pill-dark mt-10">
            Meet Chairman &amp; Directors →
          </button>
        </div>
      </section>

      {/* ---------- Explore + Donate CTA band ---------- */}
      <section className="section-cream py-20 sm:py-24" aria-label="Explore the temple">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { page: 'about', label: 'Temple & Baba’s History' },
              { page: 'gallery', label: 'Photo & Video Gallery' },
              { page: 'contact', label: 'Timings & Contact' },
            ].map((b) => (
              <button
                key={b.page} type="button" onClick={() => go(b.page)}
                className="mega rounded-[1.75rem] bg-white px-6 py-8 text-left text-2xl shadow-lg transition hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                {b.label} <span className="text-[#d97706]">→</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-maroon py-20 text-center sm:py-28" aria-label="Donate">
        <div className="mx-auto max-w-4xl px-4">
          <p className="eyebrow-pill bg-[#f5a800] text-[#431407]">Annadanam Seva</p>
          <h2 className="mega mega-section mt-5">
            Every Meal<br /><span className="text-[#f5a800]">A Blessing</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg font-medium leading-relaxed text-[#fff6e5]/85">
            Your contribution becomes rice, dal and prasadam served to devotees
            in Baba’s name, every Thursday.
          </p>
          <button type="button" onClick={() => go('donate')} className="pill-btn pill-saffron mt-9 !px-10 !py-4 text-base">
            Donate →
          </button>
        </div>
      </section>
      <Marquee items={['Om Sai Ram', 'Shraddha', 'Saburi', 'Annadanam Every Thursday']} />
    </>
  );
}
