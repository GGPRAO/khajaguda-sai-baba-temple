import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SceneArt } from '../components/Artwork.jsx';
import { SectionTitle, PlaceholderNote } from '../components/Layout.jsx';
import Tilt from '../components/Tilt.jsx';
import { galleryCategories, galleryItems } from '../data/siteData.js';

export default function Gallery() {
  const [category, setCategory] = useState('All');
  const [lightbox, setLightbox] = useState(null); // index into filtered
  const filtered = useMemo(() => (category === 'All' ? galleryItems : galleryItems.filter((g) => g.category === category)), [category]);

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback((dir) => setLightbox((i) => (i === null ? i : (i + dir + filtered.length) % filtered.length)), [filtered.length]);

  useEffect(() => {
    if (lightbox === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, close, step]);

  const current = lightbox !== null ? filtered[lightbox] : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <SectionTitle eyebrow="Gallery" title="Photos & Videos"
        text="Sai Baba, the temple, Thursday Annadanam, devotees, volunteers and festivals. Tap any item to view it larger." />

      <div className="mb-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Gallery categories">
        {galleryCategories.map((c) => (
          <button key={c} type="button" onClick={() => { setCategory(c); setLightbox(null); }} aria-pressed={category === c}
            className={`rounded-full px-4 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-400 ${category === c ? 'bg-amber-600 text-white shadow' : 'border border-amber-300 bg-white text-orange-950 hover:bg-amber-50'}`}>
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((item, i) => (
            <Tilt key={item.id} className="h-full">
            <motion.figure key={item.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
              className="h-full overflow-hidden rounded-3xl border border-amber-200 bg-white shadow-sm">
              <button type="button" onClick={() => setLightbox(i)} className="relative block w-full focus:outline-none focus:ring-2 focus:ring-amber-400"
                aria-label={`Open ${item.title} (${item.category})${item.type === 'video' ? ' video' : ''}`}>
                <div className="aspect-[4/3]"><SceneArt scene={item.scene} title={item.title} /></div>
                {item.type === 'video' && (
                  <span className="absolute inset-0 grid place-items-center bg-black/20 text-white">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-amber-500 text-xl shadow-xl">▶</span>
                  </span>
                )}
              </button>
              <figcaption className="p-3">
                <span className="block font-semibold text-orange-950">{item.title}</span>
                <span className="text-xs font-semibold uppercase tracking-wide text-amber-700">{item.category}</span>
              </figcaption>
            </motion.figure>
            </Tilt>
          ))}
        </AnimatePresence>
      </div>
      {filtered.length === 0 && <p className="text-center text-stone-600">No items in this category yet.</p>}

      <div className="mx-auto mt-10 max-w-3xl">
        <PlaceholderNote>Artwork placeholders shown until official photographs/videos are added. Put photos in <code>public/images/</code> and videos in <code>public/videos/</code>, then list them in <code>src/data/siteData.js → galleryItems</code> (see README).</PlaceholderNote>
      </div>

      {current && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4" role="dialog" aria-modal="true" aria-label={`${current.title} lightbox`}>
          <div className="w-full max-w-4xl rounded-3xl bg-white p-4 shadow-2xl">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-orange-950">{current.title}</h3>
                <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">{current.category} · {(lightbox ?? 0) + 1} / {filtered.length}</p>
              </div>
              <button type="button" onClick={close} aria-label="Close lightbox" className="rounded-full bg-amber-100 px-3 py-1.5 font-bold text-orange-950">✕</button>
            </div>
            {current.type === 'video' ? (
              <>
                <video className="mt-3 aspect-video w-full rounded-2xl bg-black" controls aria-label={`${current.title} video player`}>
                  <source src="videos/annadanam.mp4" type="video/mp4" />
                  Your browser does not support video playback.
                </video>
                <p className="mt-2 text-sm text-stone-600">Video placeholder — official recording to be placed at <code>public/videos/</code>.</p>
              </>
            ) : (
              <div className="mt-3 aspect-[4/3] overflow-hidden rounded-2xl"><SceneArt scene={current.scene} title={current.title} /></div>
            )}
            <div className="mt-4 flex justify-between">
              <button type="button" onClick={() => step(-1)} className="rounded-full border border-amber-300 px-5 py-2 font-semibold text-orange-950 hover:bg-amber-50" aria-label="Previous item">← Previous</button>
              <button type="button" onClick={() => step(1)} className="rounded-full bg-amber-600 px-5 py-2 font-semibold text-white hover:bg-amber-700" aria-label="Next item">Next →</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
