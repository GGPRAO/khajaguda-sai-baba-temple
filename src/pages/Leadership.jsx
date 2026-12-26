import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle, PlaceholderNote } from '../components/Layout.jsx';
import Tilt from '../components/Tilt.jsx';
import { leadership } from '../data/siteData.js';

/*
 * 3D animated leadership cards: perspective tilt following the
 * pointer (gentle idle float on touch), layered depth — avatar
 * floats above the card, badge and text sit at different depths —
 * gold edge glow and a shine sweep. Placeholder names/photos stay
 * clearly editable; nothing is invented.
 */
function ProfileCard({ person, featured = false, index = 0 }) {
  return (
    <Tilt className="h-full" max={featured ? 8 : 10} idle>
      <motion.article
        initial={{ opacity: 0, y: 26, rotateX: 10 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.08, type: 'spring', stiffness: 90, damping: 16 }}
        className={`shine-sweep h-full rounded-3xl border bg-gradient-to-b from-white via-[#fffaf0] to-amber-50 text-center ${
          featured ? 'border-amber-400 p-9 ring-2 ring-amber-200' : 'border-amber-200 p-7'
        }`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Avatar placeholder floats above the card (depth layer) */}
        <div className="depth-3">
          <div
            className={`mx-auto grid place-items-center rounded-full bg-gradient-to-br from-amber-300 via-amber-500 to-orange-700 font-display font-black text-white shadow-[0_18px_30px_-10px_rgba(180,83,9,0.7)] ring-4 ring-amber-100 ${
              featured ? 'h-36 w-36 text-4xl' : 'h-28 w-28 text-3xl'
            }`}
            aria-label={`Photograph placeholder for ${person.role}`}
          >
            {person.initials}
          </div>
          <p className="mt-3 text-xs font-semibold text-stone-500">📷 Official photograph to be added</p>
        </div>

        <div className="depth-2">
          <h3 className={`mt-2 font-display font-bold text-orange-950 ${featured ? 'text-2xl' : 'text-xl'}`}>
            {person.name}
          </h3>
          <p className="mt-2 inline-block rounded-full bg-gradient-to-r from-amber-600 to-orange-600 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-md">
            {featured ? '👑 ' : '🙏 '}{person.role}
          </p>
        </div>

        <div className="depth-1">
          <p className="mt-4 text-sm leading-relaxed text-stone-600">{person.bio}</p>
          <p className="mt-4 rounded-xl border border-amber-100 bg-white/80 px-4 py-3 text-sm text-stone-700 shadow-inner">
            <strong className="text-orange-950">Responsibilities:</strong> {person.duties}
          </p>
        </div>
      </motion.article>
    </Tilt>
  );
}

export default function Leadership() {
  const [chairman, ...directors] = leadership;
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <SectionTitle eyebrow="Leadership" title="Chairman & Directors"
        text="The temple is served by its Chairman and Directors, who oversee worship, Annadanam Seva, development and devotee welfare. Move your finger or mouse over a card — it turns in 3D." />
      <div className="mx-auto max-w-xl"><ProfileCard person={chairman} featured /></div>
      <h3 className="mb-6 mt-14 text-center font-display text-2xl font-bold text-orange-950">Directors</h3>
      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {directors.map((d, i) => <ProfileCard key={i} person={d} index={i} />)}
      </div>
      <div className="mx-auto mt-10 max-w-3xl">
        <PlaceholderNote>
          Editable placeholders: no real names or photographs have been invented. Add each leader’s official
          photograph (public/images/leadership/), full name, designation, biography and responsibilities in
          <code> src/data/siteData.js → leadership</code>.
        </PlaceholderNote>
      </div>
    </div>
  );
}
