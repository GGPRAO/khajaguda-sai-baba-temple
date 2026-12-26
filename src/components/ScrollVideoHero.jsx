import React, { useEffect, useRef, useState } from 'react';
import Marquee from './Marquee.jsx';

/*
 * Reusable cinematic scroll-scrubbed video section.
 * A tall scroll section pins a full-screen video; scrolling drives
 * video.currentTime (lerp-smoothed). Three text stages fade with
 * scroll progress. Falls back to a static poster hero for
 * prefers-reduced-motion or if the video cannot load.
 *
 * Props:
 *  video, poster   – paths relative to base, e.g. "videos/annadanam.mp4"
 *  ariaLabel       – section label; videoLabel – video aria-label
 *  heightVh        – scroll length (default 320)
 *  stages          – [stage1, stage2, stage3] JSX (stage 3 holds CTAs)
 *  fallback        – JSX shown over poster in reduced-motion / error mode
 */

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const stageOpacity = (p, a, b, c, d) => {
  if (p <= a) return 0;
  if (p < b) return clamp01((p - a) / (b - a));
  if (p <= c) return 1;
  if (p < d) return 1 - clamp01((p - c) / (d - c));
  return 0;
};

export default function ScrollVideoHero({
  video, poster, ariaLabel, videoLabel, heightVh = 320, stages = [], fallback,
  marqueeItems, marqueeClassName = 'bg-[#431407] text-amber-300',
  frameClassName = 'bg-[#f5a800]',
}) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const stageRefs = [useRef(null), useRef(null), useRef(null)];
  const scrollHintRef = useRef(null);
  const progressBarRef = useRef(null);
  const [reduced, setReduced] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const videoSrc = `${import.meta.env.BASE_URL}${video}`;
  const posterSrc = `${import.meta.env.BASE_URL}${poster}`;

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
    const vid = videoRef.current;
    if (!section || !vid) return undefined;

    let raf = 0;
    let displayed = 0;
    let primed = false;

    const prime = () => {
      if (primed) return;
      primed = true;
      const p = vid.play();
      if (p && p.then) p.then(() => { vid.pause(); }).catch(() => {});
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
      displayed += (target - displayed) * 0.14;
      if (Math.abs(target - displayed) < 0.0004) displayed = target;
      const p = displayed;

      if (vid.duration && Number.isFinite(vid.duration)) {
        const t = p * Math.max(0, vid.duration - 0.05);
        if (Math.abs(vid.currentTime - t) > 0.03) {
          try { vid.currentTime = t; } catch { /* not ready */ }
        }
      }
      vid.style.transform = `scale(${1.1 - p * 0.1})`;

      applyStage(stageRefs[0].current, 1 - clamp01((p - 0.2) / 0.13), 26);
      applyStage(stageRefs[1].current, stageOpacity(p, 0.36, 0.48, 0.58, 0.68), 30);
      applyStage(stageRefs[2].current, clamp01((p - 0.72) / 0.13), 30);
      if (scrollHintRef.current) scrollHintRef.current.style.opacity = String(1 - clamp01(p / 0.06));
      if (progressBarRef.current) progressBarRef.current.style.transform = `scaleX(${p})`;
      raf = requestAnimationFrame(tick);
    };

    const onLoaded = () => prime();
    vid.addEventListener('loadedmetadata', onLoaded);
    window.addEventListener('touchstart', prime, { passive: true, once: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      vid.removeEventListener('loadedmetadata', onLoaded);
      window.removeEventListener('touchstart', prime);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, videoFailed]);

  if (reduced || videoFailed) {
    return (
      <section className={`relative overflow-hidden ${frameClassName}`} aria-label={ariaLabel}>
        <div className="relative m-3 flex min-h-[86svh] items-center justify-center overflow-hidden rounded-[2rem] bg-orange-950 sm:m-5">
          <img src={posterSrc} alt="" className="absolute inset-0 h-full w-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/65" aria-hidden="true" />
          <div className="relative px-4 py-20 text-center text-white">{fallback}</div>
        </div>
        {marqueeItems && <Marquee items={marqueeItems} className={marqueeClassName} />}
      </section>
    );
  }

  const stageClass = [
    'absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white will-change-transform',
    'absolute inset-0 flex flex-col items-center justify-end px-4 pb-[20svh] text-center text-white will-change-transform',
    'absolute inset-0 flex flex-col items-center justify-end px-4 pb-[15svh] text-center text-white will-change-transform',
  ];

  return (
    <section ref={sectionRef} className="relative" style={{ height: `${heightVh}vh` }} aria-label={ariaLabel}>
      <div className={`sticky top-0 flex h-[100svh] flex-col overflow-hidden ${frameClassName}`}>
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
          aria-label={videoLabel}
          onError={() => setVideoFailed(true)}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/70" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.45)_100%)]" aria-hidden="true" />

        {stages.map((content, i) => (
          <div key={i} ref={stageRefs[i]} style={i > 0 ? { opacity: 0 } : undefined} className={stageClass[i]}>
            {content}
          </div>
        ))}

        <div ref={scrollHintRef} className="pointer-events-none absolute inset-x-0 bottom-6 flex flex-col items-center gap-2 text-amber-100" aria-hidden="true">
          <span className="text-[11px] font-bold tracking-[0.35em]">SCROLL</span>
          <span className="scroll-hint-arrow block h-9 w-6 rounded-full border-2 border-amber-200/80">
            <span className="mx-auto mt-1.5 block h-2 w-1 rounded-full bg-amber-200" />
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1 bg-white/15" aria-hidden="true">
          <div ref={progressBarRef} className="h-full origin-left bg-amber-400" style={{ transform: 'scaleX(0)' }} />
        </div>
       </div>
       {marqueeItems
         ? <div className="shrink-0"><Marquee items={marqueeItems} className={marqueeClassName} /></div>
         : <div className="h-3 shrink-0 sm:h-5" aria-hidden="true" />}
      </div>
    </section>
  );
}
