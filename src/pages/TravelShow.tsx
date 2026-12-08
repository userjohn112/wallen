import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeftIcon } from 'lucide-react';
import { Navbar, SiteFooter } from '../components/SiteChrome';
import { HotelCard } from '../components/HotelCard';
import { cityPhotos } from '../data/cityPhotos';
import { formatShowDate, tour2027, VIP_FINE_PRINT } from '../data/tour';
import { cityKey, hotelsByCity, showBySlug, travelPath } from '../data/travel';

function BackLink() {
  return <Link to="/travel" className="group inline-flex items-center gap-3 min-h-[44px] text-[#F2CB7C] font-bold">
      <span className="w-10 h-10 rounded-full border-2 border-[#F2CB7C] flex items-center justify-center group-hover:bg-[#F2CB7C]/15 transition-colors"><ArrowLeftIcon className="w-4 h-4" /></span>
      <span className="underline underline-offset-[6px] decoration-2">Back to all dates</span>
    </Link>;
}

export function TravelShow() {
  const { slug } = useParams();
  const show = showBySlug(slug);
  if (!show) return <Navigate to="/travel" replace />;
  const key = cityKey(show);
  const hotels = hotelsByCity[key];
  const otherNight = tour2027.find(s => s.city === show.city && s.date !== show.date);
  const link = 'inline-block py-1.5 text-[#F2CB7C] font-bold underline underline-offset-4';
  return <div className="min-h-screen w-full bg-[#1b2122]">
      <Navbar />
      <main className="font-travel bg-gradient-to-bl from-[#1c2740] via-[#1b2122] to-[#1b2122] bg-no-repeat [background-size:100%_700px]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 pt-8 md:pt-12 pb-16 md:pb-20">
          <BackLink />

          <div className="mt-6 flex flex-col md:flex-row items-start gap-5 md:gap-7">
            <p className="inline-flex md:flex-col items-baseline md:items-center gap-3 md:gap-1 shrink-0 bg-[#F2CB7C] text-[#141a1b] rounded px-4 md:px-6 py-2 md:py-5 font-bold uppercase">
              <span className="text-sm tracking-widest">{formatShowDate(show.date, { weekday: 'short' })}</span>
              <span className="font-wide text-xl md:text-2xl font-bold whitespace-nowrap">{formatShowDate(show.date, { month: 'short', day: 'numeric' })}</span>
              <span className="text-sm tracking-widest">2027</span>
            </p>
            <div className="min-w-0">
              <p className="text-[#E06A5F] text-xs sm:text-sm font-bold uppercase tracking-[0.18em]">Travel VIP packages: fan guide</p>
              <h1 className="font-wide mt-2 text-[clamp(1.3rem,7vw,1.9rem)] sm:text-4xl lg:text-5xl font-bold uppercase leading-[1.1] text-[#F2DCA6]">
                <span className="text-[#D9574F]">{show.city}, {show.state} ·</span> {show.venue}
              </h1>
            </div>
          </div>

          <p className="mt-6 max-w-4xl text-[#F2DCA6] text-base md:text-lg leading-relaxed">
            Travel packages for this show combine two reserved seats, a hotel room for the night and a VIP tour pack.
            Pick a hotel below, and its button takes you to the official site to buy. This fan site sells nothing.
          </p>
          <div className="mt-4 text-[#E3D3A3]/75">
            {otherNight && <p>Also in {show.city}: <Link to={travelPath(otherNight)} className={link}>{formatShowDate(otherNight.date, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</Link></p>}
            <p>Only need tickets? <a href={show.tickets} target="_blank" rel="noopener noreferrer" className={link}>See this show on {show.seller}</a></p>
          </div>

          <h2 className="sr-only">Hotels for this show</h2>
          <ul className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {hotels.map((hotel, i) => <HotelCard key={`${slug}-${hotel.name}`} hotel={hotel} position={i + 1} total={hotels.length} cityPhotos={cityPhotos[key]} officialUrl={show.travel} />)}
          </ul>

          <div className="mt-8 mb-8 max-w-4xl space-y-3 text-[#E3D3A3]/75 text-sm leading-relaxed">
            <p>* Seat locations vary by stadium. Packages cover one hotel night and are sold in pairs. Hotels were listed on the official site in December 2026 and can change.</p>
            <p>{VIP_FINE_PRINT} Unofficial fan guide, not connected to Morgan Wallen, the tour or the hotels.</p>
          </div>
          <BackLink />
        </div>
      </main>
      <SiteFooter />
    </div>;
}
