import React from 'react';
import { Link } from 'react-router-dom';
import { MapPinIcon, TicketIcon, BedDoubleIcon, ShieldAlertIcon, SunIcon } from 'lucide-react';
import { Navbar, SiteFooter, SectionTitle } from '../components/SiteChrome';
import { travelPath } from '../data/travel';
import { tour2027, formatShowDate, TOUR_SITE } from '../data/tour';
import { photos } from '../data/photos';

const pastShows = [{
  date: '2026-08-01', city: 'Philadelphia', state: 'PA', venue: 'Lincoln Financial Field', note: 'Tour finale (also Jul 31)'
}, {
  date: '2026-07-18', city: 'Baltimore', state: 'MD', venue: 'M&T Bank Stadium', note: 'Also Jul 17'
}, {
  date: '2026-04-10', city: 'Minneapolis', state: 'MN', venue: 'U.S. Bank Stadium', note: 'Opening night'
}];

export function TourDates() {
  return <div className="min-h-screen w-full bg-[#081112]">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-2">
          <div className="hidden md:block" />
          <div className="relative">
            <img src={photos.freedomFestPortrait.src} alt="" className="absolute inset-0 w-full h-full object-cover object-top opacity-40 md:opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#081112] via-[#081112]/60 to-transparent" />
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#081112] via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 pt-14 md:pt-24 pb-14 md:pb-24">
          <p className="text-[#C74545] text-xs md:text-sm font-bold uppercase tracking-[0.25em] mb-4">7 cities · 14 stadium dates</p>
          <h1 className="font-script text-neon text-6xl sm:text-7xl md:text-8xl leading-none">Last Time I Checked</h1>
          <p className="font-display text-[#E3D3A3] text-2xl md:text-3xl font-black uppercase tracking-wider mt-2">Tour 2027</p>
          <p className="mt-6 text-white/70 text-base md:text-lg max-w-xl leading-relaxed">
            Two nights in every city, June 11 in Tampa through August 28 at Nashville's Nissan Stadium. Special guests
            Brooks & Dunn, HARDY and Thomas Rhett rotate, with Cole Swindell and Stella Lefty at every show.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a href="#dates" className="inline-flex items-center justify-center gap-2 bg-[#C74545] hover:bg-[#B23A3A] text-white font-black uppercase tracking-[0.15em] px-8 py-4 transition-colors">
              See all dates →
            </a>
            <a href={TOUR_SITE} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 border-2 border-[#E3D3A3] text-[#E3D3A3] font-black uppercase tracking-[0.15em] px-8 py-4 hover:bg-[#E3D3A3]/10 transition-colors">
              Official tour site
            </a>
          </div>
        </div>
      </section>

      {/* Safety */}
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-start gap-3 bg-[#C74545]/10 border border-[#C74545]/40 p-4">
          <ShieldAlertIcon className="w-5 h-5 text-[#C74545] shrink-0 mt-0.5" />
          <p className="text-white/75 text-xs md:text-sm leading-relaxed">
            This fan site does not sell tickets. Every ticket button opens the official seller listed on the
            tour's own site. Travel buttons open our guide for that show. Never pay someone who messages you offering tickets or meet & greets.
          </p>
        </div>
      </div>

      {/* Dates */}
      <section id="dates" className="max-w-7xl mx-auto px-4 md:px-6 py-14 md:py-20 scroll-mt-24">
        <SectionTitle eyebrow="Choose your show" title="2027" accent="Dates" align="left" />
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {tour2027.map(show => <li key={show.date} className="py-5 md:py-6 grid grid-cols-[auto,minmax(0,1fr)] lg:grid-cols-[140px,minmax(0,1fr),auto] gap-x-4 sm:gap-x-5 gap-y-4 items-center">
              <div className="text-center w-16 md:w-20 lg:w-auto lg:text-left">
                <p className="text-[#C74545] text-xs font-bold uppercase">{formatShowDate(show.date, { weekday: 'short' })}</p>
                <p className="text-white text-2xl md:text-3xl font-black leading-none font-display">{formatShowDate(show.date, { month: 'short', day: 'numeric' })}</p>
                <p className="text-white/40 text-xs mt-1">2027</p>
              </div>
              <div className="min-w-0">
                <h3 className="text-white font-black text-lg md:text-xl uppercase">{show.city}, {show.state}</h3>
                <p className="text-white/60 text-sm flex items-center gap-1"><MapPinIcon className="w-3.5 h-3.5 shrink-0" /> <span>{show.venue}</span></p>
                <p className="text-white/40 text-xs mt-1">With {show.support}</p>
              </div>
              <div className="col-span-2 lg:col-span-1 grid grid-cols-2 gap-2 lg:flex">
                <a href={show.tickets} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-1.5 bg-[#E3D3A3] hover:bg-[#D1BE85] text-[#081112] font-black text-xs md:text-sm uppercase tracking-wide sm:tracking-wider px-2 sm:px-4 py-3 min-h-[44px] transition-colors">
                  <TicketIcon className="w-4 h-4" /> Tickets & VIP
                </a>
                <Link to={travelPath(show)} className="inline-flex items-center justify-center gap-1.5 border border-[#E3D3A3]/50 hover:border-[#E3D3A3] text-[#E3D3A3] font-black text-xs md:text-sm uppercase tracking-wide sm:tracking-wider px-2 sm:px-4 py-3 min-h-[44px] transition-colors">
                  <BedDoubleIcon className="w-4 h-4" /> Travel
                </Link>
                <p className="col-span-2 lg:hidden text-white/35 text-[11px] text-center">Sold via {show.seller}</p>
              </div>
            </li>)}
        </ul>
      </section>

      {/* Travel */}
      <section className="bg-[#141819] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-[#E3D3A3] uppercase">Travel & VIP</h2>
            <p className="mt-3 text-white/70 max-w-xl">See hotels, city photos and what each official package includes, for all seven cities.</p>
          </div>
          <Link to="/travel" className="inline-flex items-center justify-center gap-2 bg-[#E3D3A3] hover:bg-[#D1BE85] text-[#081112] font-black uppercase tracking-wider px-7 py-4 transition-colors">
            <BedDoubleIcon className="w-4 h-4 shrink-0" /> Travel guide
          </Link>
        </div>
      </section>

      {/* Festival + past */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="relative overflow-hidden border border-white/10 p-6 md:p-8 bg-gradient-to-br from-[#2B4FA8]/30 via-[#8F3B6E]/20 to-[#F7B544]/20">
          <SunIcon className="w-8 h-8 text-[#F7B544] mb-4" />
          <p className="text-[#E3D3A3] text-xs font-bold uppercase tracking-widest">May 21–23, 2027 · Gulf Shores, AL</p>
          <h3 className="text-3xl md:text-4xl font-black text-white uppercase mt-2">Sand In My Boots</h3>
          <p className="text-white/70 text-sm md:text-base mt-3 leading-relaxed">
            Morgan headlines the beach festival named after his song, with Kings of Leon, Ella Langley, Kygo, Nelly,
            Koe Wetzel, Cole Swindell, Third Eye Blind, Midland and many more.
          </p>
        </div>
        <div className="border border-white/10 p-6 md:p-8">
          <p className="text-[#E3D3A3] text-xs font-bold uppercase tracking-widest">2026 · Completed</p>
          <h3 className="text-3xl md:text-4xl font-black text-white uppercase mt-2">Still The Problem Tour</h3>
          <p className="text-white/60 text-sm mt-3">23 sold-out stadium shows across 12 North American cities.</p>
          <ul className="mt-5 space-y-3">
            {pastShows.map(s => <li key={s.date} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-x-4 gap-y-0.5 text-sm">
                <span className="text-white font-semibold">{s.city}, {s.state} <span className="text-white/40 font-normal">· {s.venue}</span></span>
                <span className="text-white/40 text-xs sm:text-right sm:shrink-0">{s.note}</span>
              </li>)}
          </ul>
        </div>
      </section>

      <SiteFooter />
    </div>;
}
