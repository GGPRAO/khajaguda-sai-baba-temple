import React, { useState } from 'react';
import { SectionTitle, PlaceholderNote } from '../components/Layout.jsx';
import Tilt from '../components/Tilt.jsx';
import { donationPurposes } from '../data/siteData.js';

export default function Donate({ go }) {
  const [purpose, setPurpose] = useState('annadanam');
  const [amount, setAmount] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!name.trim()) errs.name = 'Please enter your name.';
    if (!amount || Number(amount) <= 0) errs.amount = 'Please enter a valid amount (₹).';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    // No payment gateway is connected yet — this records intent only.
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <SectionTitle eyebrow="Donations" title="Offer Your Seva"
        text="Support Annadanam Seva, temple development or daily worship. Online payment is not connected yet — details below are placeholders for the temple office to complete." />

      <div className="grid gap-6 md:grid-cols-3" role="group" aria-label="Donation purpose">
        {donationPurposes.map((p) => (
          <Tilt key={p.id} className="h-full">
          <button key={p.id} type="button" onClick={() => { setPurpose(p.id); setSubmitted(false); }} aria-pressed={purpose === p.id}
            className={`h-full w-full rounded-3xl border p-6 text-left shadow-sm transition focus:outline-none focus:ring-2 focus:ring-amber-400 ${purpose === p.id ? 'border-amber-500 bg-amber-50 ring-2 ring-amber-200' : 'border-amber-100 bg-white hover:bg-[#fffaf0]'}`}>
            <span className="text-4xl" aria-hidden="true">{p.icon}</span>
            <span className="mt-3 block font-display text-xl font-bold text-orange-950">{p.title}</span>
            <span className="mt-2 block text-sm leading-relaxed text-stone-600">{p.text}</span>
            {purpose === p.id && <span className="mt-3 inline-block rounded-full bg-amber-600 px-3 py-1 text-xs font-bold text-white">Selected</span>}
          </button>
          </Tilt>
        ))}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <section className="rounded-3xl border border-amber-200 bg-white p-7 shadow-sm" aria-labelledby="donate-form-h">
          <h3 id="donate-form-h" className="font-display text-2xl font-bold text-orange-950">Donation Details</h3>
          {submitted ? (
            <div className="mt-5 rounded-2xl bg-green-50 p-5 text-green-900" role="status">
              <p className="font-bold">🙏 Thank you, {name.trim()}!</p>
              <p className="mt-2 text-sm leading-relaxed">
                Your intention to donate ₹{Number(amount).toLocaleString('en-IN')} towards{' '}
                <strong>{donationPurposes.find((p) => p.id === purpose)?.title}</strong> is noted on this device.
                Online payment and automatic receipts will be enabled once the temple connects its payment gateway —
                please complete your donation using the official UPI/bank details once published, or contact the temple office.
              </p>
              <button type="button" onClick={() => go('contact')} className="mt-4 rounded-full bg-amber-600 px-5 py-2.5 font-semibold text-white hover:bg-amber-700">Contact Temple Office</button>
            </div>
          ) : (
            <form className="mt-5 space-y-4" onSubmit={submit} noValidate>
              <div>
                <label htmlFor="donor-name" className="font-semibold text-orange-950">Your name *</label>
                <input id="donor-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name"
                  className="mt-1 w-full rounded-xl border border-amber-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-amber-400" placeholder="Devotee name" />
                {errors.name && <p className="mt-1 text-sm text-red-700" role="alert">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="donor-amount" className="font-semibold text-orange-950">Amount (₹) *</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {[101, 251, 501, 1001, 5001].map((a) => (
                    <button key={a} type="button" onClick={() => setAmount(String(a))}
                      className={`rounded-full px-4 py-1.5 text-sm font-semibold ${amount === String(a) ? 'bg-amber-600 text-white' : 'border border-amber-300 bg-white text-orange-950 hover:bg-amber-50'}`}>
                      ₹{a.toLocaleString('en-IN')}
                    </button>
                  ))}
                </div>
                <input id="donor-amount" type="number" min="1" inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-amber-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-amber-400" placeholder="Enter amount" />
                {errors.amount && <p className="mt-1 text-sm text-red-700" role="alert">{errors.amount}</p>}
              </div>
              <div>
                <label htmlFor="donor-message" className="font-semibold text-orange-950">Message / sankalpam (optional)</label>
                <textarea id="donor-message" value={message} onChange={(e) => setMessage(e.target.value)} rows="3"
                  className="mt-1 w-full rounded-xl border border-amber-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-amber-400" placeholder="In memory of… / for family welfare…" />
              </div>
              <button type="submit" className="w-full rounded-full bg-gradient-to-r from-amber-600 to-orange-600 px-6 py-3.5 font-bold text-white shadow hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-amber-400">
                🪔 Proceed to Donate
              </button>
              <p className="text-xs leading-relaxed text-stone-500">Secure payment gateway integration placeholder: connect Razorpay / PhonePe PG / PayU etc. with the temple’s merchant account. Donation receipts (and 80G, if applicable) will be issued automatically once payment integration is live.</p>
            </form>
          )}
        </section>

        <div className="space-y-6">
          <Tilt><section className="rounded-3xl border border-amber-200 bg-[#fffaf0] p-7 text-center shadow-sm" aria-labelledby="upi-h">
            <h3 id="upi-h" className="font-display text-xl font-bold text-orange-950">UPI QR Code</h3>
            <div className="mx-auto mt-4 grid h-52 w-52 place-items-center rounded-2xl border-2 border-dashed border-amber-400 bg-white p-4" aria-label="UPI QR code placeholder">
              <div>
                <div className="text-6xl" aria-hidden="true">▦</div>
                <p className="mt-2 text-xs font-semibold text-stone-600">[OFFICIAL DETAILS NEEDED]<br />Temple UPI QR code image<br />to be placed here</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-stone-600">UPI ID: <strong>[OFFICIAL DETAILS NEEDED]</strong></p>
          </section></Tilt>

          <Tilt><section className="rounded-3xl border border-amber-200 bg-white p-7 shadow-sm" aria-labelledby="bank-h">
            <h3 id="bank-h" className="font-display text-xl font-bold text-orange-950">Bank Details</h3>
            <dl className="mt-4 space-y-2 text-sm">
              {['Account Name', 'Account Number', 'IFSC Code', 'Bank & Branch'].map((k) => (
                <div key={k} className="flex justify-between gap-4 border-b border-amber-50 pb-2">
                  <dt className="font-semibold text-stone-600">{k}</dt><dd className="text-right font-semibold text-orange-950">[OFFICIAL DETAILS NEEDED]</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-stone-500">No banking information has been invented. Publish only verified details provided by the temple trust.</p>
          </section></Tilt>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-3xl">
        <PlaceholderNote>Future backend/payment work: payment gateway + webhook verification, automatic PDF receipts, donor records and (if registered) 80G certificates. The form above works client-side today and clearly does not collect money.</PlaceholderNote>
      </div>
    </div>
  );
}
