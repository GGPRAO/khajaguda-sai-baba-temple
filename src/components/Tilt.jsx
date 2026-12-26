import React, { useEffect, useRef, useState } from 'react';

/*
 * 3D tilt wrapper: card rotates in perspective following the pointer
 * (mouse + touch drag), with a moving gold shine and layered depth
 * for children using .depth-1 / .depth-2. On touch devices without
 * hover it gently idles (float-3d) until touched. Fully disabled
 * for prefers-reduced-motion.
 */
export default function Tilt({ children, className = '', max = 9, idle = false }) {
  const ref = useRef(null);
  const [reduced, setReduced] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  if (reduced) return <div className={className}>{children}</div>;

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.setProperty('--ry', `${(px - 0.5) * 2 * max}deg`);
    el.style.setProperty('--rx', `${(0.5 - py) * 2 * max}deg`);
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
  };
  const reset = () => {
    const el = ref.current;
    setActive(false);
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <div className={`tilt-scene ${className}`}>
      <div
        ref={ref}
        className={`tilt-card ${idle && !active ? 'float-3d' : ''}`}
        onPointerMove={onMove}
        onPointerEnter={() => setActive(true)}
        onPointerDown={() => setActive(true)}
        onPointerLeave={reset}
        onPointerUp={reset}
        onPointerCancel={reset}
      >
        {children}
        <span className="tilt-shine" aria-hidden="true" />
      </div>
    </div>
  );
}
