import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { About } from './pages/About';
import { Music } from './pages/Music';
import { Catalog } from './pages/Catalog';
import { TourDates } from './pages/TourDates';
import { Giving } from './pages/Giving';
import { Credits } from './pages/Credits';

// Start each new page at the top, but keep in-page anchor jumps working.
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export function App() {
  return <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/music" element={<Music />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/tour-dates" element={<TourDates />} />
        <Route path="/giving" element={<Giving />} />
        <Route path="/credits" element={<Credits />} />
        <Route path="*" element={<LandingPage />} />
      </Routes>
    </BrowserRouter>;
}
