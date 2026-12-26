import React from 'react';
import { motion } from 'framer-motion';
import { SceneArt, SaiBabaFigure } from '../components/Artwork.jsx';
import { SectionTitle, PlaceholderNote } from '../components/Layout.jsx';
import Tilt from '../components/Tilt.jsx';
import { dailyActivities, teachings } from '../data/siteData.js';

const blocks = [
  { id: 'temple', eyebrow: 'About the Temple', title: 'Khajaguda Sai Baba Temple',
    text: 'Khajaguda Sai Baba Temple is a devotional centre where devotees gather for darshan, aarti, bhajans and seva in the spirit of Shirdi Sai Baba. [OFFICIAL DETAILS NEEDED: year established, how the temple began, deities/pratima details, and any trust/registration information the temple wishes to publish.]' },
  { id: 'history', eyebrow: 'Temple History', title: 'Our Journey of Faith',
    text: '[OFFICIAL DETAILS NEEDED: The temple’s history — founding devotees, consecration (prana pratishtha) date, milestones, renovations and festivals celebrated — to be written here with the temple office so every fact is accurate.]' },
  { id: 'baba-life', eyebrow: 'Sai Baba Life History', title: 'The Life of Shirdi Sai Baba',
    text: 'Sai Baba lived in Shirdi, Maharashtra, where he is remembered for his simple life, his love for all who came to him, and his message of faith (Shraddha) and patience (Saburi). He cooked and shared food with the poor, tended the sacred dhuni fire, and welcomed Hindus and Muslims alike with the words “Sabka Malik Ek” — One God governs all. His samadhi in Shirdi remains a place of pilgrimage for millions. [Temple may add its preferred sourced biography here.]' },
];

export default function About({ go }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <SectionTitle eyebrow="About" title="Temple, Baba & His Teachings" />

      <div className="grid items-start gap-10 lg:grid-cols-[1fr_340px]">
        <div className="space-y-10">
          {blocks.map((b, i) => (
            <Tilt key={b.id}>
            <motion.section key={b.id} id={b.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="rounded-3xl border border-amber-100 bg-[#fffaf0] p-7 shadow-sm" aria-labelledby={`${b.id}-h`}>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-700">{b.eyebrow}</p>
              <h3 id={`${b.id}-h`} className="mt-2 font-display text-2xl font-bold text-orange-950">{b.title}</h3>
              <p className="mt-3 leading-relaxed text-stone-700">{b.text}</p>
            </motion.section>
            </Tilt>
          ))}

          <section className="rounded-3xl border border-amber-100 bg-white p-7 shadow-sm" aria-labelledby="vision-h">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-700">Vision & Mission</p>
            <h3 id="vision-h" className="mt-2 font-display text-2xl font-bold text-orange-950">Vision and Mission</h3>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl bg-amber-50 p-5"><h4 className="font-bold text-orange-950">🌟 Vision</h4>
                <p className="mt-2 text-sm leading-relaxed text-stone-700">A temple where every devotee finds peace, guidance and a community rooted in Baba’s love. [Confirm official wording]</p></div>
              <div className="rounded-2xl bg-amber-50 p-5"><h4 className="font-bold text-orange-950">🙏 Mission</h4>
                <p className="mt-2 text-sm leading-relaxed text-stone-700">Daily worship, Thursday Annadanam, festivals and service to the needy — carried out transparently with devotee participation. [Confirm official wording]</p></div>
            </div>
          </section>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24">
          <div className="temple-arch px-6 pb-4 pt-8 text-center">
            <div className="mx-auto w-40"><SaiBabaFigure className="w-full" /></div>
            <p className="pb-2 font-serif2 text-lg italic text-orange-900">Shraddha · Saburi</p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-amber-200 shadow-sm">
            <div className="aspect-[4/3]"><SceneArt scene="temple" title="Khajaguda Sai Baba Temple" /></div>
          </div>
          <PlaceholderNote>Replace illustration placeholders with official temple and Sai Baba photographs (see README → Updating images).</PlaceholderNote>
        </aside>
      </div>

      <section className="mt-16" aria-labelledby="teachings-h">
        <SectionTitle eyebrow="Teachings" title="Sai Baba Teachings" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teachings.map((t) => (
            <Tilt key={t.title} className="h-full">
            <article key={t.title} className="h-full rounded-3xl border border-amber-100 bg-[#fffaf0] p-6 shadow-sm">
              <h3 className="font-display text-lg font-bold text-orange-950">{t.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{t.text}</p>
            </article>
            </Tilt>
          ))}
        </div>
      </section>

      <section className="mt-16 grid gap-8 lg:grid-cols-2" aria-label="Daily activities and Thursday seva">
        <div className="rounded-3xl border border-amber-200 bg-white p-7 shadow-sm">
          <h3 className="font-display text-2xl font-bold text-orange-950">Daily Activities</h3>
          <ul className="mt-5 divide-y divide-amber-100">
            {dailyActivities.map((d) => (
              <li key={d.time} className="flex flex-wrap items-baseline justify-between gap-2 py-3">
                <span><strong className="text-amber-800">{d.time}</strong><span className="block text-sm text-stone-600">{d.activity}</span></span>
                <span className="text-xs font-semibold text-stone-500">{d.note}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl bg-gradient-to-br from-amber-600 to-orange-800 p-7 text-white shadow-lg">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-200">Thursday Special Seva</p>
          <h3 className="mt-2 font-display text-2xl font-bold">Thursday — Baba’s Special Day</h3>
          <p className="mt-3 leading-relaxed text-amber-50">
            Thursday is observed as Sai Baba’s special day. Devotees offer flowers, light diyas,
            join bhajans and take part in the Annadanam Seva, where food is served to all.
            [OFFICIAL DETAILS NEEDED: special Thursday aarti/bhajan timings and any weekly satsang details.]
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={() => go('annadanam')} className="rounded-full bg-white px-6 py-3 font-bold text-orange-900 hover:bg-amber-50">Thursday Annadanam</button>
            <button type="button" onClick={() => go('contact')} className="rounded-full border-2 border-white/70 px-6 py-3 font-bold text-white hover:bg-white/10">Plan Your Visit</button>
          </div>
        </div>
      </section>
    </div>
  );
}
