import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, BedDoubleIcon, MapPinIcon } from 'lucide-react';
import { Navbar, SiteFooter } from '../components/SiteChrome';
import { TravelVipSection } from '../components/TravelVipSection';
import { cityPhotos } from '../data/cityPhotos';
import { formatShowDate } from '../data/tour';
import { hotelsByCity, tourCities, travelPath } from '../data/travel';

export function Travel() {
  return <div className="min-h-screen w-full bg-[#081112]">
      <Navbar />
      <main>
        <section className="max-w-7xl mx-auto px-4 md:px-6 pt-12 md:pt-20 pb-16 md:pb-24">
          <p className="text-[#E06A5F] text-xs md:text-sm font-bold uppercase tracking-[0.2em] mb-3">2027 tour travel guide</p>
          <h1 className="font-wide text-[clamp(1.6rem,8.4vw,2.25rem)] md:text-5xl font-extrabold text-[#E3D3A3] uppercase leading-tight">Pick your city</h1>
          <p className="mt-5 text-white/70 text-base md:text-lg max-w-2xl leading-relaxed">
            Seven cities, two nights each. Choose a date to see photos, the hotels in the official travel packages and
            where to book.
          </p>

          <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {tourCities.map(({ key, shows }) => {
            const [first] = shows;
            const photo = cityPhotos[key][0];
            return <li key={key} className="flex flex-col border border-white/15 rounded-lg overflow-hidden bg-white/[0.03]">
                  <img src={photo.src} alt={photo.alt} loading="lazy" className="w-full aspect-[16/10] object-cover bg-[#141819]" />
                  <div className="p-4 sm:p-5 flex flex-col flex-1">
                    <h2 className="font-wide text-xl font-extrabold text-white uppercase leading-tight">{first.city}, {first.state}</h2>
                    <p className="mt-2 text-white/60 text-sm flex items-start gap-1.5"><MapPinIcon className="w-4 h-4 shrink-0 mt-0.5" />{first.venue}</p>
                    <p className="mt-1 mb-5 text-white/60 text-sm flex items-start gap-1.5"><BedDoubleIcon className="w-4 h-4 shrink-0 mt-0.5" />{hotelsByCity[key].length} package hotels</p>
                    <div className="mt-auto space-y-2">
                      {shows.map(show => <Link key={show.date} to={travelPath(show)} className="flex items-center justify-between gap-3 min-h-[48px] px-4 py-2 rounded bg-[#F2CB7C] hover:bg-[#E3B965] text-[#081112] font-bold transition-colors">
                          {formatShowDate(show.date)} <ArrowRightIcon className="w-4 h-4 shrink-0" />
                        </Link>)}
                    </div>
                  </div>
                </li>;
          })}
          </ul>
        </section>
        <TravelVipSection />
      </main>
      <SiteFooter />
    </div>;
}
