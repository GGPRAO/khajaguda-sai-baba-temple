# Khajaguda Sai Baba Temple — Animated Website

Premium, fully responsive devotional website for **Khajaguda Sai Baba Temple**, built with
**React + Vite + Tailwind CSS + Framer Motion**. Golden / saffron / cream / white palette,
animated homepage, Thursday Annadanam Seva, gallery with lightbox, leadership, donation and
contact pages. Hash routing (`#/annadanam`, `#/gallery`, …) so it works on GitHub Pages
with no server configuration.

> **Placeholders:** No real names, photographs, phone numbers, addresses or bank details have
> been invented. Everything needing official confirmation is clearly marked
> `[OFFICIAL DETAILS NEEDED]` / `[Confirm]` in the site and listed in the checklist below.

## Features

- **Product-landing redesign (reference-reel approach)** — bold solid saffron/cream/deep-maroon
  sections, huge Archivo display type ("Om Sai Ram" → "Shraddha. Saburi." → "Food is Prayer"
  → "Come for Darshan"), marquee ticker strips (`src/components/Marquee.jsx`, e.g.
  "OM SAI RAM ✦ SHRADDHA ✦ SABURI ✦ ANNADANAM EVERY THURSDAY"), minimal nav (logo left,
  links centre, pill **Donate →** top-right), rounded pill CTAs, generous whitespace.
  Scroll-scrub videos sit in large rounded frames on solid colour; Home flows hero →
  Annadanam big-type section → 3D temple scroll film → teachings → leadership teaser →
  donate band. Annadanam page top uses the same approach.

- **Cinematic scroll homepage** — full-screen AI hero video (`public/videos/hero.mp4`, poster
  `public/images/hero-poster.jpg`): golden temple doors open to reveal Sai Baba blessing as you
  scroll (pinned 340vh section, scroll position drives `video.currentTime` with eased scrubbing).
  Text stages reveal with scroll: “Om Sai Ram” → temple name → Thursday Annadanam + CTAs.
  `prefers-reduced-motion` or a video load failure falls back to a static poster hero.
  To replace the hero, drop a new MP4 at `public/videos/hero.mp4` (16:9, muted, no text,
  ideally ≤5 MB with frequent keyframes for smooth scrubbing) and update the poster image.
- **3D temple building + Annadanam scroll films** — Home has a second pinned scroll section
  (`public/videos/temple-3d.mp4`): a 3D white-and-gold gopuram temple orbits towards its glowing
  entrance. The Annadanam page opens with its own scroll film (`public/videos/annadanam.mp4`):
  Sai Baba stirring steaming prasadam → volunteers serving → devotees in line receiving prasadam.
  Both reuse `src/components/ScrollVideoHero.jsx`; replace the MP4/poster files to update.
- **Site-wide 3D depth** — cards across Home, Annadanam, About, Gallery, Donation and Leadership
  tilt in perspective following mouse/finger (`src/components/Tilt.jsx`), with gold shine, layered
  shadows and depth layers. Leadership cards idle-float in 3D on touch devices; the Chairman card
  is featured larger. All 3D motion is disabled for `prefers-reduced-motion`.
- **Chanting ambience control** — Play/Pause + Mute. Sound is a soft tanpura-style drone + temple
  bell **generated live with WebAudio**, so no copyrighted chanting audio is bundled.
- **Annadanam Seva** — “Every Thursday – Sai Baba Annadanam Seva”, cooking/serving/volunteer
  visuals, step-by-step Thursday flow, video player placeholder, photo gallery,
  previous/upcoming event tabs, sponsor/donate call-to-action. Also featured prominently on Home.
- **About** — About the Temple, Temple History, Sai Baba Life History, Teachings,
  Vision & Mission, Daily Activities, Thursday Special Seva.
- **Leadership** — Chairman + 5 Directors with photograph placeholder (initials avatar),
  name, designation, biography and responsibilities. Editable placeholders only.
- **Gallery** — Categories: Sai Baba Photos, Temple Photos, Thursday Annadanam,
  Devotees & Volunteers, Festivals & Celebrations, Videos. Lightbox with keyboard
  (Esc / ← / →), previous/next, and video playback modal.
- **Donation** — Annadanam / Temple Development / General purposes, amount shortcuts,
  validated form, UPI QR placeholder, bank-details placeholder, payment-gateway placeholder,
  receipt note. **No money is collected** until a gateway is connected.
- **Contact** — Address / phone / email / timings placeholders, Google Maps link,
  Thursday Annadanam info, validated contact form with success state (backend needed for delivery).
- **Quality** — Mobile-first responsive, accessible navigation (aria labels, focus rings,
  skip link, `prefers-reduced-motion`), SEO + Open Graph meta in `index.html`, per-page titles.
- **No dead buttons** — every nav item, CTA, tab, filter and form works client-side;
  backend/payment-dependent items are clearly labelled as such.

### Technical choices / deviations

- **Tailwind CSS v4** via `@tailwindcss/vite`, **Framer Motion** for reveals/page animation.
- **Three.js intentionally not bundled** (it was “optional” in the brief): the divine-light,
  flower, diya and blessing effects are done with CSS/SVG/canvas-free animation, keeping the
  site fast on devotees’ phones. A Three.js hero can be added later as a lazy-loaded component.
- **Audio:** WebAudio-generated ambience instead of a chanting MP3 (copyright-safe). See below
  to swap in an official recording.
- **Images:** respectful SVG devotional artwork placeholders instead of hotlinked/copyrighted
  photos. Replace with official temple photographs as described below.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # preview the production build
```

Requires Node.js 18+.

## Deploy to GitHub Pages

1. Create a GitHub repository (e.g. `khajaguda-sai-baba-temple`) and push this project:
   ```bash
   git init && git add . && git commit -m "Khajaguda Sai Baba Temple website v1"
   git branch -M main
   git remote add origin https://github.com/<username>/khajaguda-sai-baba-temple.git
   git push -u origin main
   ```
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) builds with Vite and deploys
   `dist/` via `actions/deploy-pages` on every push to `main`.
4. `vite.config.js` uses `base: './'`, so the site works under any repository name
   (`https://<username>.github.io/khajaguda-sai-baba-temple/`) with no changes.

## Updating content, images and videos

Almost all editable content lives in **`src/data/siteData.js`** (temple details, timings,
teachings, daily activities, Annadanam events, leadership, gallery items, donation purposes).

- **Photos:** put official photos in `public/images/` (e.g. `public/images/annadanam-1.jpg`),
  then in `galleryItems` replace the artwork `scene` with your image, or simply swap the
  `SceneArt` usage in `src/pages/Gallery.jsx` for `<img src={item.image} …>`. Keep images
  compressed (≤ ~300 KB, WebP/JPG, max 1600px wide) for fast loading.
- **Leadership photos:** `public/images/leadership/chairman.jpg` etc.; add name/bio in
  `siteData.js → leadership` and render the photo in `src/pages/Leadership.jsx`.
- **Videos:** put MP4s in `public/videos/` (e.g. `public/videos/annadanam.mp4`) — the
  Annadanam and Gallery video players already point there. For large videos, prefer a
  YouTube embed to keep the repo small.
- **Chanting audio:** place an official/licensed recording at `public/audio/om-sai-ram.mp3`
  and replace the WebAudio drone in `src/components/ChantControl.jsx` with an `<audio>` element.
- **UPI QR:** save the temple’s QR as `public/images/upi-qr.png` and show it in
  `src/pages/Donate.jsx` where the placeholder box is.

## Placeholder checklist — official details needed

- [ ] Temple address, phone, email, exact Google Maps pin
- [ ] Confirmed darshan / aarti / Thursday Annadanam serving timings
- [ ] Temple history (founding, consecration date, milestones) and trust details, if public
- [ ] Chairman & Directors: photographs, full names, biographies
- [ ] Official Sai Baba / temple / Annadanam / festival photographs and videos
- [ ] Previous Thursday dates & devotees-served counts; upcoming special events
- [ ] Annadanam menu, typical devotee count, one-Thursday sponsorship amount
- [ ] UPI ID + QR image; bank account name/number/IFSC/branch (verified only)
- [ ] Payment gateway merchant account (Razorpay/PhonePe PG/PayU…) + receipt/80G setup
- [ ] Contact-form backend (Formspree / Google Forms / API) for real message delivery
- [ ] Official chanting recording, if replacing the generated ambience

## Project structure

```
├── index.html                  # SEO / OG meta, fonts
├── vite.config.js              # base './' for GitHub Pages
├── .github/workflows/deploy.yml
├── public/
│   └── images/                 # favicon, OG image, (official photos go here)
│   └── videos/                 # (official MP4s go here)
└── src/
    ├── main.jsx  App.jsx       # hash routing, page titles
    ├── index.css               # Tailwind + devotional animations
    ├── data/siteData.js        # ALL editable content & placeholders
    ├── components/             # Layout (header/footer), Artwork (SVG), ChantControl
    └── pages/                  # Home, Annadanam, About, Leadership, Gallery, Donate, Contact
```

Om Sai Ram 🙏
