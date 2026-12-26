import React, { useCallback, useEffect, useState } from 'react';
import { Header, Footer } from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Annadanam from './pages/Annadanam.jsx';
import About from './pages/About.jsx';
import Leadership from './pages/Leadership.jsx';
import Gallery from './pages/Gallery.jsx';
import Donate from './pages/Donate.jsx';
import Contact from './pages/Contact.jsx';

const pages = { home: Home, annadanam: Annadanam, about: About, leadership: Leadership, gallery: Gallery, donate: Donate, contact: Contact };
const titles = {
  home: 'Khajaguda Sai Baba Temple | Om Sai Ram',
  annadanam: 'Thursday Annadanam Seva | Khajaguda Sai Baba Temple',
  about: 'About & History | Khajaguda Sai Baba Temple',
  leadership: 'Chairman & Directors | Khajaguda Sai Baba Temple',
  gallery: 'Gallery | Khajaguda Sai Baba Temple',
  donate: 'Donate | Khajaguda Sai Baba Temple',
  contact: 'Contact & Timings | Khajaguda Sai Baba Temple',
};

function pageFromHash() {
  const id = window.location.hash.replace('#/', '').replace('#', '');
  return pages[id] ? id : 'home';
}

export default function App() {
  const [page, setPage] = useState(pageFromHash);

  useEffect(() => {
    const onHash = () => setPage(pageFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.title = titles[page];
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

  const go = useCallback((id) => {
    if (window.location.hash === `#/${id}`) { setPage(id); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    else window.location.hash = `/${id}`;
  }, []);

  const Page = pages[page];
  return (
    <div className="min-h-screen bg-[#fffdf8] font-body text-stone-800 antialiased">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-amber-600 focus:px-4 focus:py-2 focus:text-white">Skip to main content</a>
      <Header page={page} go={go} />
      <main id="main"><Page go={go} /></main>
      <Footer go={go} />
    </div>
  );
}
