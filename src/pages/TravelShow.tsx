import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, ExternalLinkIcon, ShieldAlertIcon, TicketIcon } from 'lucide-react';
import { Navbar, SiteFooter } from '../components/SiteChrome';
import { PhotoCarousel } from '../components/PhotoCarousel';
import { cityPhotos } from '../data/cityPhotos';
import { formatShowDate, tour2027, travelPackages, VIP_FINE_PRINT } from '../data/tour';
import { cityKey, hotelsByCity, showBySlug, travelPath } from '../data/travel';

export function TravelShow() {
  const { slug } = useParams();
  const show = showBySlug(slug);
  if (!show) return <Navigate to="/travel" replace />;
  const key = cityKey(show);
  const hotels = hotelsByCity[key];
  const otherNight = tour2027.find(s => s.city === show.city && s.date !== show.date);
  const position = tour2027.indexOf(show);
  const previous = tour2027[position - 1];
  const next = tour2027[position + 1];
  const sectionTitle = 'font-wide text-[clamp(1.25rem,6.4vw,1.5rem)] md:text-3xl font-extrabold text-white uppercase leading-tight';
  const pager = 'flex items-center gap-2 sm:gap-3 min-h-[64px] border border-white/15 hover:border-[#F2CB7C] rounded-lg p-3 sm:p-4 text-white transition-colors';
  return <div className="min-h-screen w-full bg-[#081112]">
      <Navbar />
      <main className="bg-gradient-to-b from-[#1a2437] via-[#10191b] to-[#081112] bg-no-repeat [background-size:100%_900px]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 pt-8 md:pt-12 pb-16 md:pb-24">
          <Link to="/travel" className="group inline-flex items-center gap-3 min-h-[44px] text-[#F2CB7C] font-bold">
            <span className="w-10 h-10 rounded-full border-2 border-[#F2CB7C] flex items-center justify-center group-hover:bg-[#F2CB7C]/15 transition-colors"><ArrowLeftIcon className="w-4 h-4" /></span>
            <span className="underline underline-offset-4 decoration-2">Back to all cities</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 lg:items-start">
            <div className="min-w-0">
              <p className="inline-flex items-baseline gap-3 bg-[#F2CB7C] text-[#081112] rounded px-4 py-2 font-bold uppercase">
                <span className="text-sm tracking-widest">{formatShowDate(show.date, { weekday: 'short' })}</span>
                <span className="font-wide text-xl font-extrabold">{formatShowDate(show.date, { month: 'short', day: 'numeric' })}</span>
                <span className="text-sm tracking-widest">2027</span>
              </p>
              <p className="mt-6 text-[#E06A5F] text-xs sm:text-sm font-bold uppercase tracking-[0.2em]">Fan travel guide</p>
              <h1 className="font-wide mt-2 text-[clamp(1.3rem,7vw,1.9rem)] sm:text-4xl xl:text-5xl font-extrabold uppercase leading-[1.1] text-[#E3D3A3]">
                <span className="block text-[#D9574F]">{show.city}, {show.state}</span>
                {show.venue}
              </h1>
              <p className="mt-6 text-[#E3D3A3]/85 text-base md:text-lg leading-relaxed">
                Coming to {show.city} for the show? The official travel packages pair two reserved seats with a hotel
                room for the night. Compare the {hotels.length} hotels below, then book on the official site.
              </p>
              <p className="mt-4 text-white/60">With {show.support}</p>
              {otherNight && <p className="mt-2 text-white/60">
                  Also in {show.city}:{' '}
                  <Link to={travelPath(otherNight)} className="inline-block py-2 text-[#F2CB7C] font-bold underline underline-offset-4">
                    {formatShowDate(otherNight.date, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                  </Link>
                </p>}
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a href={show.travel} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 min-h-[52px] px-5 py-3 rounded bg-[#F2CB7C] hover:bg-[#E3B965] text-[#081112] text-center font-extrabold transition-colors">
                  Book on the official site <ExternalLinkIcon className="w-4 h-4 shrink-0" />
                </a>
                <a href={show.tickets} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 min-h-[52px] px-5 py-3 rounded border-2 border-[#F2CB7C] text-[#F2CB7C] hover:bg-[#F2CB7C]/10 text-center font-extrabold transition-colors">
                  <TicketIcon className="w-4 h-4 shrink-0" /> Tickets on {show.seller}
                </a>
              </div>
            </div>
            <PhotoCarousel key={key} photos={cityPhotos[key]} label={`Photos of ${show.city}`} />
          </div>

          <section className="mt-14 md:mt-20">
            <h2 className={sectionTitle}>Every package includes</h2>
            <ul className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3">
              {travelPackages[0].perks.map(perk => <li key={perk} className="flex gap-3 border border-white/15 rounded-lg p-4 text-white/80 bg-white/[0.03]"><CheckIcon className="w-5 h-5 text-[#F2CB7C] shrink-0 mt-0.5" />{perk}</li>)}
            </ul>
          </section>

          <section className="mt-14 md:mt-20">
            <h2 className={sectionTitle}>Hotels for this show</h2>
            <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
              {hotels.map((hotel, i) => <li key={hotel.name} className="flex flex-col border border-white/15 rounded-lg p-5 md:p-6 bg-[#081112]/60">
                  <p className="text-[#E06A5F] text-xs font-bold uppercase tracking-[0.2em]">Hotel {i + 1} of {hotels.length}</p>
                  <h3 className="mt-2 mb-5 text-xl font-extrabold text-[#E3D3A3] leading-snug">{hotel.name}</h3>
                  <dl className="mt-auto divide-y divide-white/10 border-y border-white/10">
                    <div className="py-3">
                      <dt className="text-white font-bold">Diamond Travel VIP</dt>
                      <dd className="text-white/65 text-sm mt-0.5">{hotel.king}</dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-white font-bold">Emerald Travel VIP</dt>
                      <dd className="text-white/65 text-sm mt-0.5">{hotel.double ?? 'Not offered at this hotel'}</dd>
                    </div>
                  </dl>
                  <a href={show.travel} target="_blank" rel="noopener noreferrer" aria-label={`Hotel photos and booking for ${hotel.name} on the official site`} className="mt-4 inline-flex items-center gap-2 min-h-[44px] text-[#F2CB7C] font-bold hover:underline">
                    Hotel photos & booking <ExternalLinkIcon className="w-4 h-4 shrink-0" />
                  </a>
                </li>)}
            </ul>
          </section>

          <p className="mt-8 flex items-start gap-3 border border-[#C74545]/40 bg-[#C74545]/10 rounded-lg p-4 text-white/75 text-sm leading-relaxed">
            <ShieldAlertIcon className="w-5 h-5 text-[#E06A5F] shrink-0 mt-0.5" />
            <span>This is an unofficial fan guide. We don't sell or book anything. Hotels were listed on the official site in December 2026 and can change. {VIP_FINE_PRINT}</span>
          </p>

          <nav aria-label="Other shows" className="mt-10 grid grid-cols-2 gap-3">
            {previous ? <Link to={travelPath(previous)} className={pager}>
                <ArrowLeftIcon className="w-4 h-4 shrink-0 text-[#F2CB7C]" />
                <span className="min-w-0"><span className="block font-bold text-sm sm:text-base">{previous.city}</span><span className="block text-white/55 text-sm">{formatShowDate(previous.date, { month: 'short', day: 'numeric' })}</span></span>
              </Link> : <span />}
            {next && <Link to={travelPath(next)} className={`${pager} justify-end text-right`}>
                <span className="min-w-0"><span className="block font-bold text-sm sm:text-base">{next.city}</span><span className="block text-white/55 text-sm">{formatShowDate(next.date, { month: 'short', day: 'numeric' })}</span></span>
                <ArrowRightIcon className="w-4 h-4 shrink-0 text-[#F2CB7C]" />
              </Link>}
          </nav>
        </div>
      </main>
      <SiteFooter />
    </div>;
}
