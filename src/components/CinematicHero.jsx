import React, { useEffect, useRef, useState } from 'react';
import ChantControl from './ChantControl.jsx';
import Marquee from './Marquee.jsx';

/*
 * Cinematic scroll-scrubbed hero (like the reference reel):
 * a tall scroll section pins a full-screen video; scrolling drives
 * video.currentTime so the golden temple doors open and Sai Baba's
 * blessing is revealed as you scroll. Text stages fade in/out with
 * scroll progress. Falls back to a static poster hero for
 * prefers-reduced-motion or if the video cannot load.
 */

const clamp01 = (v) => Math.min(1, Math.max(0, v));
// fade in between a-b, hold, fade out between c-d
const stageOpacity = (p, a, b, c, d) => {
  if (p <= a) return 0;
  if (p < b) return clamp01((p - a) / (b - a));
  if (p <= c) return 1;
  if (p < d) return 1 - clamp01((p - c) / (d - c));
  return 0;
};

function CtaButtons({ go }) {
  return (
    <div className="mt-7 flex flex-wrap justify-center gap-3">
      <button type="button" onClick={() => go('annadanam')} className="pill-btn pill-saffron">
        Thursday Annadanam →
      </button>
      <button type="button" onClick={() => go('donate')} className="pill-btn pill-dark">
        Donate →
      </button>
      <button type="button" onClick={() => go('contact')} className="pill-btn pill-outline-cream">
        Visit the Temple
      </button>
    </div>
  );
}

export default function CinematicHero({ go }) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const stage1Ref = useRef(null);
  const stage2Ref = useRef(null);
  const stage3Ref = useRef(null);
  const scrollHintRef = useRef(null);
  const progressBarRef = useRef(null);
  const [reduced, setReduced] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const videoSrc = `${import.meta.env.BASE_URL}videos/hero.mp4`;
  const posterSrc = `${import.meta.env.BASE_URL}images/hero-poster.jpg`;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    if (reduced || videoFailed) return undefined;
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return undefined;

    let raf = 0;
    let displayed = 0; // lerped progress actually shown
    let primed = false;

    const prime = () => {
      // iOS/Safari: a muted play()+pause() primes the decoder so that
      // setting currentTime while paused actually paints frames.
      if (primed) return;
      primed = true;
      const p = video.play();
      if (p && p.then) p.then(() => { video.pause(); }).catch(() => {});
    };

    const applyStage = (el, opacity, lift) => {
      if (!el) return;
      el.style.opacity = String(opacity);
      el.style.transform = `translateY(${(1 - opacity) * lift}px)`;
      el.style.pointerEvents = opacity > 0.6 ? 'auto' : 'none';
      el.setAttribute('aria-hidden', opacity > 0.6 ? 'false' : 'true');
    };

    const tick = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const target = clamp01(-rect.top / scrollable);
      // Smooth scrub: ease the displayed progress toward the target.
      displayed += (target - displayed) * 0.14;
      if (Math.abs(target - displayed) < 0.0004) displayed = target;
      const p = displayed;

      if (video.duration && Number.isFinite(video.duration)) {
        const t = p * Math.max(0, video.duration - 0.05);
        if (Math.abs(video.currentTime - t) > 0.03) {
          try { video.currentTime = t; } catch { /* seeking not ready yet */ }
        }
      }
      // Gentle cinematic push-in as the doors open.
      video.style.transform = `scale(${1.1 - p * 0.1})`;

      applyStage(stage1Ref.current, 1 - clamp01((p - 0.2) / 0.13), 26);
      applyStage(stage2Ref.current, stageOpacity(p, 0.36, 0.48, 0.58, 0.68), 30);
      applyStage(stage3Ref.current, clamp01((p - 0.72) / 0.13), 30);
      if (scrollHintRef.current) {
        scrollHintRef.current.style.opacity = String(1 - clamp01(p / 0.06));
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${p})`;
      }
      raf = requestAnimationFrame(tick);
    };

    const onLoaded = () => { prime(); };
    video.addEventListener('loadedmetadata', onLoaded);
    window.addEventListener('touchstart', prime, { passive: true, once: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      video.removeEventListener('loadedmetadata', onLoaded);
      window.removeEventListener('touchstart', prime);
    };
  }, [reduced, videoFailed]);

  // ---- Static fallback: reduced motion or video unavailable ----
  if (reduced || videoFailed) {
    return (
      <section className="relative overflow-hidden bg-[#f5a800]" aria-label="Welcome to Khajaguda Sai Baba Temple">
       <div className="relative m-3 flex min-h-[86svh] items-center justify-center overflow-hidden rounded-[2rem] bg-orange-950 sm:m-5">
        <img src={posterSrc} alt="Golden temple doors with diyas and marigold garlands" className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/65" aria-hidden="true" />
        <div className="relative px-4 py-20 text-center text-white">
          <p className="eyebrow-pill bg-[#431407] text-amber-300">Khajaguda · Om Sai Ram</p>
          <h1 className="mega mega-hero cinematic-shadow mt-5">
            Om<br />Sai Ram
          </h1>
          <p className="mt-3 font-display text-xl font-bold tracking-wide text-amber-100 sm:text-2xl">Khajaguda Sai Baba Temple</p>
          <p className="mx-auto mt-5 max-w-xl text-lg text-amber-50">
            A sacred place of Shraddha and Saburi — faith and patience.
            Join the Annadanam Seva every Thursday.
          </p>
          <CtaButtons go={go} />
          <div className="mt-6 flex justify-center"><ChantControl /></div>
        </div>
       </div>
       <Marquee items={['Om Sai Ram', 'Shraddha', 'Saburi', 'Annadanam Every Thursday', 'Sabka Malik Ek']} />
      </section>
    );
  }

  // ---- Cinematic scroll-scrubbed hero ----
  return (
    <section ref={sectionRef} className="relative h-[340vh]" aria-label="Welcome to Khajaguda Sai Baba Temple">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden bg-[#f5a800]">
       <div className="relative m-3 mb-0 flex-1 overflow-hidden rounded-[2rem] bg-orange-950 shadow-2xl sm:m-5 sm:mb-0">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
          src={videoSrc}
          poster={posterSrc}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-label="Golden temple doors opening to reveal Sai Baba blessing devotees"
          onError={() => setVideoFailed(true)}
        />
        {/* Readability gradients */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/60" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.45)_100%)]" aria-hidden="true" />

        {/* Stage 1 — Om Sai Ram over the closed doors */}
        <div ref={stage1Ref} className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white will-change-transform">
          <p className="eyebrow-pill bg-[#431407] text-amber-300">Khajaguda Sai Baba Temple</p>
          <p className="mega mega-hero cinematic-shadow mt-5 text-[#fff6e5]" aria-label="Om Sai Ram">
            Om<br />Sai <span className="text-[#f5a800]">Ram</span>
          </p>
          <p className="mt-5 text-base font-bold uppercase tracking-[0.25em] text-amber-100 sm:text-lg">Sabka Malik Ek</p>
        </div>

        {/* Stage 2 — Temple name as the doors open */}
        <div ref={stage2Ref} style={{ opacity: 0 }} className="absolute inset-0 flex flex-col items-center justify-end px-4 pb-[12svh] text-center text-white will-change-transform">
          <h1 className="mega mega-section cinematic-shadow text-[#fff6e5]">
            Shraddha.<br /><span className="text-[#f5a800]">Saburi.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base font-medium text-amber-50 sm:text-lg">
            Khajaguda Sai Baba Temple — faith and patience.
            Come for darshan, stay for blessings.
          </p>
        </div>

        {/* Stage 3 — Annadanam + CTAs at the blessing */}
        <div ref={stage3Ref} style={{ opacity: 0 }} className="absolute inset-0 flex flex-col items-center justify-end px-4 pb-[7svh] text-center text-white will-change-transform">
          <p className="eyebrow-pill bg-[#f5a800] text-[#431407]">Every Thursday</p>
          <h2 className="mega mega-section cinematic-shadow mt-4 text-[#fff6e5]">
            Food is<br /><span className="text-[#f5a800]">Prayer</span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-amber-50 sm:text-base">
            In Baba’s name, food is lovingly cooked and served to every devotee who comes.
          </p>
          <CtaButtons go={go} />
          <div className="mt-5 flex justify-center"><ChantControl /></div>
        </div>

        {/* Scroll indicator */}
        <div ref={scrollHintRef} className="pointer-events-none absolute inset-x-0 bottom-5 flex flex-col items-center gap-2 text-amber-100" aria-hidden="true">
          <span className="text-[11px] font-bold tracking-[0.35em]">SCROLL</span>
          <span className="scroll-hint-arrow block h-9 w-6 rounded-full border-2 border-amber-200/80">
            <span className="mx-auto mt-1.5 block h-2 w-1 rounded-full bg-amber-200" />
          </span>
        </div>

        {/* Scroll progress */}
        <div className="absolute inset-x-0 bottom-0 h-1 bg-white/15" aria-hidden="true">
          <div ref={progressBarRef} className="h-full origin-left bg-amber-400" style={{ transform: 'scaleX(0)' }} />
        </div>
       </div>
       <div className="shrink-0">
         <Marquee items={['Om Sai Ram', 'Shraddha', 'Saburi', 'Annadanam Every Thursday', 'Sabka Malik Ek']} />
       </div>
      </div>
    </section>
  );
}
