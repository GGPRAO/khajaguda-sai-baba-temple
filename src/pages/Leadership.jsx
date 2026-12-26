import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle, PlaceholderNote } from '../components/Layout.jsx';
import { leadership } from '../data/siteData.js';

function ProfileCard({ person, featured = false }) {
  return (
    <motion.article initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className={`rounded-3xl border bg-white p-7 text-center shadow-sm hover:shadow-lg ${featured ? 'border-amber-400 ring-2 ring-amber-200' : 'border-amber-100'}`}>
      {/* Avatar placeholder — replace with official photograph */}
      <div className="mx-auto grid h-28 w-28 place-items-center rounded-full bg-gradient-to-br from-amber-400 to-orange-700 font-display text-3xl font-black text-white shadow-inner ring-4 ring-amber-100" aria-label={`Photograph placeholder for ${person.role}`}>
        {person.initials}
      </div>
      <p className="mt-3 text-xs font-semibold text-stone-500">📷 Official photograph to be added</p>
      <h3 className="mt-2 font-display text-xl font-bold text-orange-950">{person.name}</h3>
      <p className="mt-1 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">{person.role}</p>
      <p className="mt-4 text-sm leading-relaxed text-stone-600">{person.bio}</p>
      <p className="mt-3 rounded-xl bg-[#fffaf0] px-4 py-3 text-sm text-stone-700"><strong className="text-orange-950">Responsibilities:</strong> {person.duties}</p>
    </motion.article>
  );
}

export default function Leadership() {
  const [chairman, ...directors] = leadership;
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <SectionTitle eyebrow="Leadership" title="Chairman & Directors"
        text="The temple is served by its Chairman and Directors, who oversee worship, Annadanam Seva, development and devotee welfare." />
      <div className="mx-auto max-w-xl"><ProfileCard person={chairman} featured /></div>
      <h3 className="mb-6 mt-14 text-center font-display text-2xl font-bold text-orange-950">Directors</h3>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {directors.map((d, i) => <ProfileCard key={i} person={d} />)}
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
