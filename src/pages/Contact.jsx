import React, { useState } from 'react';
import { SectionTitle, PlaceholderNote } from '../components/Layout.jsx';
import { temple } from '../data/siteData.js';

export default function Contact({ go }) {
  const [form, setForm] = useState({ name: '', phone: '', subject: 'General enquiry', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Please enter your name.';
    if (!/^[+\d][\d\s-]{7,14}$/.test(form.phone.trim())) errs.phone = 'Please enter a valid phone number.';
    if (form.message.trim().length < 5) errs.message = 'Please write a short message.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSent(true);
  };

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(temple.mapsQuery)}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <SectionTitle eyebrow="Contact" title="Visit & Contact the Temple"
        text="All devotees are welcome. Official address, phone and email are placeholders until the temple office confirms them." />

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <section className="rounded-3xl border border-amber-200 bg-[#fffaf0] p-7 shadow-sm" aria-label="Temple contact details">
            <ul className="space-y-4">
              <li className="flex gap-3"><span aria-hidden="true">📍</span><span><strong className="text-orange-950">Address</strong><br /><span className="text-sm text-stone-700">{temple.address}</span></span></li>
              <li className="flex gap-3"><span aria-hidden="true">📞</span><span><strong className="text-orange-950">Phone</strong><br /><span className="text-sm text-stone-700">{temple.phone}</span></span></li>
              <li className="flex gap-3"><span aria-hidden="true">✉️</span><span><strong className="text-orange-950">Email</strong><br /><span className="text-sm text-stone-700">{temple.email}</span></span></li>
            </ul>
            <a href={mapsUrl} target="_blank" rel="noreferrer"
              className="mt-6 inline-block rounded-full bg-amber-600 px-6 py-3 font-semibold text-white shadow hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-400">
              🗺️ Open in Google Maps
            </a>
            <p className="mt-2 text-xs text-stone-500">Maps search uses “{temple.mapsQuery}” — replace with the temple’s exact Google Maps pin/link once confirmed.</p>
          </section>

          <section className="rounded-3xl border border-amber-200 bg-white p-7 shadow-sm" aria-label="Temple timings">
            <h3 className="font-display text-xl font-bold text-orange-950">Temple Timings</h3>
            <ul className="mt-4 divide-y divide-amber-50">
              {temple.timings.map((t) => (
                <li key={t.label} className="flex flex-wrap justify-between gap-2 py-3 text-sm">
                  <span className="font-semibold text-stone-700">{t.label}</span><span className="font-semibold text-orange-950">{t.time}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 rounded-2xl bg-amber-50 p-4 text-sm text-stone-700">
              <strong className="text-orange-950">Thursday Annadanam:</strong> Every Thursday, Annadanam Seva is served to all devotees.
              <button type="button" onClick={() => go('annadanam')} className="ml-2 font-bold text-amber-800 underline">See details</button>
            </div>
          </section>
        </div>

        <section className="rounded-3xl border border-amber-200 bg-white p-7 shadow-sm" aria-labelledby="contact-form-h">
          <h3 id="contact-form-h" className="font-display text-2xl font-bold text-orange-950">Send a Message</h3>
          {sent ? (
            <div className="mt-5 rounded-2xl bg-green-50 p-5 text-green-900" role="status">
              <p className="font-bold">🙏 Thank you, {form.name.trim()}!</p>
              <p className="mt-2 text-sm leading-relaxed">Your message about “{form.subject}” has been recorded on this device. Email/backend delivery will be connected by the temple office — until then, please also reach the temple by phone once the official number is published.</p>
              <button type="button" onClick={() => { setSent(false); setForm({ name: '', phone: '', subject: 'General enquiry', message: '' }); }}
                className="mt-4 rounded-full border border-green-300 bg-white px-5 py-2.5 font-semibold text-green-900 hover:bg-green-100">Send Another Message</button>
            </div>
          ) : (
            <form className="mt-5 space-y-4" onSubmit={submit} noValidate>
              <div>
                <label htmlFor="c-name" className="font-semibold text-orange-950">Your name *</label>
                <input id="c-name" value={form.name} onChange={set('name')} autoComplete="name" className="mt-1 w-full rounded-xl border border-amber-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-amber-400" placeholder="Full name" />
                {errors.name && <p className="mt-1 text-sm text-red-700" role="alert">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="c-phone" className="font-semibold text-orange-950">Phone number *</label>
                <input id="c-phone" value={form.phone} onChange={set('phone')} autoComplete="tel" inputMode="tel" className="mt-1 w-full rounded-xl border border-amber-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-amber-400" placeholder="+91 …" />
                {errors.phone && <p className="mt-1 text-sm text-red-700" role="alert">{errors.phone}</p>}
              </div>
              <div>
                <label htmlFor="c-subject" className="font-semibold text-orange-950">Subject</label>
                <select id="c-subject" value={form.subject} onChange={set('subject')} className="mt-1 w-full rounded-xl border border-amber-300 bg-white px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-amber-400">
                  {['General enquiry', 'Thursday Annadanam', 'Volunteering', 'Donation enquiry', 'Festival / special seva', 'Website correction'].map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="c-message" className="font-semibold text-orange-950">Message *</label>
                <textarea id="c-message" value={form.message} onChange={set('message')} rows="5" className="mt-1 w-full rounded-xl border border-amber-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-amber-400" placeholder="Om Sai Ram… your message" />
                {errors.message && <p className="mt-1 text-sm text-red-700" role="alert">{errors.message}</p>}
              </div>
              <button type="submit" className="w-full rounded-full bg-gradient-to-r from-amber-600 to-orange-600 px-6 py-3.5 font-bold text-white shadow hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-amber-400">Send Message</button>
            </form>
          )}
          <div className="mt-5"><PlaceholderNote>Backend needed for real delivery: connect Formspree / Google Forms / a small API, or a mailto once the official email is confirmed. Validation and success state already work.</PlaceholderNote></div>
        </section>
      </div>
    </div>
  );
}
