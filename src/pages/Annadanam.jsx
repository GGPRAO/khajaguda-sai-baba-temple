import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SceneArt } from '../components/Artwork.jsx';
import { SectionTitle, PlaceholderNote } from '../components/Layout.jsx';
import { annadanamEvents, galleryItems } from '../data/siteData.js';

const steps = [
  { icon: '🌅', title: 'Early Morning Preparation', text: 'Volunteers gather, clean the kitchen and begin preparations with a prayer to Baba.' },
  { icon: '🍲', title: 'Cooking the Food', text: 'Fresh rice, dal, curry and sweet are cooked in large vessels for hundreds of devotees. [Confirm typical menu]' },
  { icon: '🙏', title: 'Offering to Baba', text: 'The food is first offered to Sai Baba as naivedyam before serving begins.' },
  { icon: '🍚', title: 'Serving Devotees', text: 'Every devotee is served hot food with respect — elders, children and visitors alike.' },
  { icon: '🧹', title: 'Cleaning & Closing', text: 'Volunteers clean the premises, leaving the temple ready for evening darshan.' },
];

export default function Annadanam({ go }) {
  const [tab, setTab] = useState('upcoming');
  const [videoOpen, setVideoOpen] = useState(false);
  const photos = galleryItems.filter((g) => g.category === 'Thursday Annadanam' || g.category === 'Devotees & Volunteers');

  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <SectionTitle eyebrow="Annadanam Seva" title="Every Thursday – Sai Baba Annadanam Seva"
        text="Annadanam — the gift of food — is among the greatest of all charities. Every Thursday, devotees are served a wholesome meal in Sai Baba’s name at Khajaguda." />

      <div className="grid items-center gap-8 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
          className="overflow-hidden rounded-3xl border border-amber-200 shadow-lg">
          <div className="aspect-[4/3]"><SceneArt scene="cooking" title="Volunteers cooking Annadanam food" /></div>
        </motion.div>
        <div>
          <h3 className="font-display text-2xl font-bold text-orange-950">How Thursday Annadanam Happens</h3>
          <ol className="mt-5 space-y-4">
            {steps.map((s, i) => (
              <motion.li key={s.title} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="flex gap-4 rounded-2xl border border-amber-100 bg-[#fffaf0] p-4">
                <span className="text-2xl" aria-hidden="true">{s.icon}</span>
                <span><strong className="text-orange-950">{s.title}.</strong> <span className="text-sm leading-relaxed text-stone-600">{s.text}</span></span>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="overflow-hidden rounded-3xl border border-amber-200 shadow">
          <div className="aspect-[4/3]"><SceneArt scene="serving" title="Volunteers serving food to devotees" /></div>
          <p className="bg-white p-4 text-sm text-stone-600"><strong className="text-orange-950">Serving devotees.</strong> Placeholder artwork — add real Thursday serving photographs here.</p>
        </div>
        <div className="overflow-hidden rounded-3xl border border-amber-200 bg-orange-950 shadow">
          <div className="relative aspect-[4/3]">
            <SceneArt scene="volunteers" title="Annadanam food distribution video" />
            <button type="button" onClick={() => setVideoOpen(true)} aria-label="Play Annadanam distribution video"
              className="absolute inset-0 grid place-items-center bg-black/25 text-white hover:bg-black/35 focus:outline-none focus:ring-2 focus:ring-amber-300">
              <span className="grid h-20 w-20 place-items-center rounded-full bg-amber-500 text-3xl shadow-xl">▶</span>
            </button>
          </div>
          <p className="p-4 text-sm text-amber-100"><strong className="text-white">Food distribution video.</strong> Placeholder — add the official Thursday Annadanam video (MP4 in public/videos/ or a YouTube embed).</p>
        </div>
      </div>

      {videoOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4" role="dialog" aria-modal="true" aria-label="Annadanam video player">
          <div className="w-full max-w-3xl rounded-3xl bg-white p-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-orange-950">Thursday Annadanam – Video</h3>
              <button type="button" onClick={() => setVideoOpen(false)} aria-label="Close video" className="rounded-full bg-amber-100 px-3 py-1 font-bold text-orange-950">✕</button>
            </div>
            {/* Replace src with public/videos/annadanam.mp4 when the official video is provided */}
            <video className="mt-3 aspect-video w-full rounded-2xl bg-black" controls poster="" aria-label="Annadanam video placeholder player">
              <source src="videos/annadanam.mp4" type="video/mp4" />
              Your browser does not support video playback.
            </video>
            <p className="mt-3 text-sm text-stone-600">Video placeholder: place the official recording at <code>public/videos/annadanam.mp4</code> and it will play here automatically.</p>
          </div>
        </div>
      )}

      <section className="mt-16" aria-label="Annadanam photo gallery">
        <SectionTitle eyebrow="Gallery" title="Annadanam Moments" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {photos.map((p) => (
            <figure key={p.id} className="overflow-hidden rounded-3xl border border-amber-200 bg-white shadow-sm">
              <div className="aspect-[4/3]"><SceneArt scene={p.scene} title={p.title} /></div>
              <figcaption className="p-3 text-sm font-semibold text-orange-950">{p.title}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-6 text-center">
          <button type="button" onClick={() => go('gallery')} className="rounded-full border-2 border-amber-600 px-6 py-2.5 font-semibold text-amber-800 hover:bg-amber-50">Open Full Gallery</button>
        </div>
      </section>

      <section className="mt-16" aria-label="Annadanam events">
        <SectionTitle eyebrow="Events" title="Previous & Upcoming Thursdays" />
        <div className="mb-6 flex justify-center gap-2" role="tablist" aria-label="Annadanam events">
          {['upcoming', 'previous'].map((t) => (
            <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
              className={`rounded-full px-5 py-2.5 font-semibold capitalize focus:outline-none focus:ring-2 focus:ring-amber-400 ${tab === t ? 'bg-amber-600 text-white' : 'border border-amber-300 bg-white text-orange-950'}`}>
              {t} Events
            </button>
          ))}
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {annadanamEvents[tab].map((e, i) => (
            <article key={i} className="rounded-3xl border border-amber-200 bg-[#fffaf0] p-6 shadow-sm">
              <p className="text-2xl" aria-hidden="true">{tab === 'upcoming' ? '📅' : '🙏'}</p>
              <h3 className="mt-2 font-display text-lg font-bold text-orange-950">{e.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{e.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-[2rem] bg-gradient-to-r from-orange-800 via-amber-700 to-orange-800 px-6 py-12 text-center text-white shadow-xl" aria-label="Donate for Annadanam">
        <h2 className="font-display text-3xl font-bold">Sponsor a Thursday Annadanam</h2>
        <p className="mx-auto mt-3 max-w-2xl text-amber-100">Your contribution buys rice, dal, vegetables and provisions served to devotees in Baba’s name. Every rupee becomes a meal and a blessing.</p>
        <button type="button" onClick={() => go('donate')} className="mt-6 rounded-full bg-white px-8 py-3.5 font-bold text-orange-900 shadow hover:bg-amber-50 focus:outline-none focus:ring-2 focus:ring-white">🪔 Donate for Annadanam Seva</button>
        <div className="mx-auto mt-6 max-w-xl text-left"><PlaceholderNote>Donation amount for sponsoring one Thursday, serving time and devotee count to be confirmed by the temple office.</PlaceholderNote></div>
      </section>
    </div>
  );
}
