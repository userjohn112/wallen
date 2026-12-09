import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Routes, Route, useLocation } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { About } from './pages/About';
import { Music } from './pages/Music';
import { Catalog } from './pages/Catalog';
import { TourDates } from './pages/TourDates';
import { Travel } from './pages/Travel';
import { TravelShow } from './pages/TravelShow';
import { showBySlug } from './data/travel';
import { formatShowDate } from './data/tour';
import { FoundationLayout } from './components/FoundationLayout';
import { FoundationHome } from './pages/foundation/FoundationHome';
import { OurStory } from './pages/foundation/OurStory';
import { Impact } from './pages/foundation/Impact';
import { Press } from './pages/foundation/Press';
import { Faqs } from './pages/foundation/Faqs';
import { FoundationContact } from './pages/foundation/FoundationContact';
import { Credits } from './pages/Credits';

const pageTitles: Record<string, string> = {
  '/about': 'About',
  '/music': 'Music',
  '/catalog': 'Song Catalog',
  '/tour-dates': 'Tour Dates 2027',
  '/travel': 'Tour Travel Guide',
  '/giving': 'Giving Back',
  '/giving/our-story': 'Foundation Story',
  '/giving/impact': 'Foundation Impact',
  '/giving/press': 'Foundation Press',
  '/giving/faqs': 'Foundation FAQs',
  '/giving/contact': 'Foundation Contact',
  '/credits': 'Credits'
};
function pageTitle(pathname: string) {
  const path = pathname.replace(/\/$/, '');
  const show = showBySlug(path.split('/travel/')[1]);
  const name = show ? `${show.city} Travel, ${formatShowDate(show.date, { month: 'short', day: 'numeric' })}` : pageTitles[path];
  return name ? `${name} | Morgan Wallen Fans` : 'Morgan Wallen Fans | Unofficial Fan Site';
}

// Start each new page at the top, but keep in-page anchor jumps working.
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  useEffect(() => {
    document.title = pageTitle(pathname);
  }, [pathname]);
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
        <Route path="/travel" element={<Travel />} />
        <Route path="/travel/:slug" element={<TravelShow />} />
        <Route path="/giving" element={<FoundationLayout />}>
          <Route index element={<FoundationHome />} />
          <Route path="our-story" element={<OurStory />} />
          <Route path="impact" element={<Impact />} />
          <Route path="press" element={<Press />} />
          <Route path="faqs" element={<Faqs />} />
          <Route path="contact" element={<FoundationContact />} />
          <Route path="*" element={<Navigate to="/giving" replace />} />
        </Route>
        <Route path="/credits" element={<Credits />} />
        <Route path="*" element={<LandingPage />} />
      </Routes>
    </BrowserRouter>;
}
