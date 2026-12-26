import React, { useRef, useState } from 'react';

/**
 * Soft devotional ambience generated live with WebAudio (tanpura-like drone
 * + gentle bell) — no copyrighted chanting audio is bundled.
 * To use a real recording instead, place it at public/audio/om-sai-ram.mp3
 * and replace startDrone() with an <audio> element (see README).
 */
export default function ChantControl() {
  const ctxRef = useRef(null);
  const nodesRef = useRef([]);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const stop = () => {
    nodesRef.current.forEach((n) => { try { n.stop(); } catch { /* already stopped */ } });
    nodesRef.current = [];
    if (ctxRef.current) ctxRef.current.close().catch(() => {});
    ctxRef.current = null;
    setPlaying(false);
  };

  const start = () => {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    ctxRef.current = ctx;
    const master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.12;
    master.connect(ctx.destination);
    ctxRef.current.master = master;
    // Sa–Pa–Sa drone with slow breathing LFO
    [130.81, 196.0, 261.63, 392.0].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = i < 2 ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      const g = ctx.createGain(); g.gain.value = i < 2 ? 0.5 : 0.12;
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.08 + i * 0.03;
      const lfoGain = ctx.createGain(); lfoGain.gain.value = 0.08;
      lfo.connect(lfoGain); lfoGain.connect(g.gain);
      osc.connect(g); g.connect(master);
      osc.start(); lfo.start();
      nodesRef.current.push(osc, lfo);
    });
    // Gentle temple bell every 6 seconds
    const bell = () => {
      if (!ctxRef.current) return;
      const osc = ctx.createOscillator(); osc.type = 'sine'; osc.frequency.value = 880;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.25, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.5);
      osc.connect(g); g.connect(master); osc.start(); osc.stop(ctx.currentTime + 2.6);
    };
    bell();
    const timer = setInterval(bell, 6000);
    nodesRef.current.push({ stop: () => clearInterval(timer) });
    setPlaying(true);
  };

  const toggleMute = () => {
    const next = !muted; setMuted(next);
    if (ctxRef.current?.master) ctxRef.current.master.gain.value = next ? 0 : 0.12;
  };

  return (
    <div className="flex items-center gap-2" role="group" aria-label="Devotional chanting ambience controls">
      <button type="button" onClick={playing ? stop : start} aria-pressed={playing}
        className="rounded-full bg-amber-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-300">
        {playing ? '⏸ Pause Chanting' : '▶ Play Om Sai Ram Ambience'}
      </button>
      <button type="button" onClick={toggleMute} aria-pressed={muted} aria-label={muted ? 'Unmute chanting' : 'Mute chanting'}
        className="rounded-full border border-amber-300 bg-white/80 px-3 py-2 text-sm font-semibold text-amber-900 hover:bg-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-300">
        {muted ? '🔇 Unmute' : '🔊 Mute'}
      </button>
    </div>
  );
}
