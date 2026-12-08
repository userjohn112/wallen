import React from 'react';
import { Link } from 'react-router-dom';
import { tourCities, travelPath } from '../data/travel';
import { cityPhotos } from '../data/cityPhotos';
import { ExternalLinkIcon, BedDoubleIcon, CrownIcon, CheckIcon, ShieldAlertIcon } from 'lucide-react';
import { travelPackages, vipPackages, VIP_SITE, VIP_FINE_PRINT } from '../data/tour';

// Points fans to the official Travel & VIP packages. Nothing is sold on this fan site.
export function TravelVipSection({ showCities = false }: { showCities?: boolean }) {
  return <section className="relative overflow-hidden bg-[#141819] border-y border-white/10">
      <div className="absolute -right-40 -top-40 w-[28rem] h-[28rem] rounded-full sunset-disc opacity-20 blur-2xl pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14">
          <p className="text-[#C74545] text-xs md:text-sm font-bold uppercase tracking-[0.25em] mb-3">Last Time I Checked Tour 2027</p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#E3D3A3] uppercase leading-none">Travel & VIP</h2>
          <p className="mt-5 text-[#E3D3A3]/80 text-base md:text-lg leading-relaxed">
            A limited number of official Travel VIP and Morgan Wallen VIP packages are on sale for every 2027 stadium
            date. Here's what's on offer. Buy only on the official site.
          </p>
        </div>

        {showCities && <ul className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-10 md:mb-14">
            {tourCities.map(({ key, shows }) => <li key={key}>
                <Link to={travelPath(shows[0])} className="group relative block aspect-[4/3] overflow-hidden">
                  <img src={cityPhotos[key][0].src} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  <span className="absolute left-3 right-3 bottom-3 text-white text-sm sm:text-base font-black uppercase leading-tight">{shows[0].city}</span>
                </Link>
              </li>)}
            <li><Link to="/travel" className="flex items-center justify-center text-center h-full min-h-[96px] p-3 border border-[#E3D3A3]/40 hover:bg-[#E3D3A3]/10 text-[#E3D3A3] font-black uppercase leading-tight transition-colors">All cities & dates</Link></li>
          </ul>}

        {/* Travel packages */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
          {travelPackages.map(p => <div key={p.name} className="bg-[#081112] border border-[#E3D3A3]/25 p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3 mb-4">
                <div>
                  <p className="text-[#C74545] text-xs font-bold uppercase tracking-widest flex items-center gap-1.5"><BedDoubleIcon className="w-4 h-4" /> Travel package</p>
                  <h3 className="text-2xl md:text-3xl font-black text-white uppercase mt-1">{p.name}</h3>
                </div>
                <span className="shrink-0 border border-[#E3D3A3]/40 text-[#E3D3A3] text-[11px] font-bold uppercase px-2 py-1">{p.room}</span>
              </div>
              <ul className="space-y-2">
                {p.perks.map(perk => <li key={perk} className="flex gap-2 text-white/75 text-sm"><CheckIcon className="w-4 h-4 text-[#E3D3A3] shrink-0 mt-0.5" />{perk}</li>)}
              </ul>
            </div>)}
        </div>

        {/* VIP tiers */}
        <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-px-4 pb-2 -mx-4 px-4 lg:mx-0 lg:px-0 lg:grid lg:grid-cols-5 lg:overflow-visible">
            {vipPackages.map(p => <div key={p.name} className={`snap-start shrink-0 w-[78%] sm:w-[45%] lg:w-auto flex flex-col p-5 border ${p.top ? 'bg-[#C74545]/15 border-[#C74545]' : 'bg-[#081112] border-white/10'}`}>
                <CrownIcon className={`w-6 h-6 mb-3 ${p.top ? 'text-[#C74545]' : 'text-[#E3D3A3]/70'}`} />
                <h3 className="text-lg font-black text-white uppercase leading-tight">{p.name}</h3>
                <p className="text-[#E3D3A3] text-xs font-semibold mt-1 mb-3">{p.ticket}</p>
                <ul className="space-y-1.5 text-white/65 text-sm lg:text-xs leading-relaxed flex-1">
                  {p.perks.map(perk => <li key={perk}>• {perk}</li>)}
                </ul>
              </div>)}
          </div>

        <div className="mt-8 md:mt-10 flex flex-col items-center gap-4 text-center">
          <a href={VIP_SITE} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#E3D3A3] hover:bg-[#D1BE85] text-[#081112] font-black uppercase tracking-wider sm:tracking-[0.15em] px-5 sm:px-8 md:px-10 py-4 md:py-5 transition-colors">
            Learn more on the official site <ExternalLinkIcon className="w-4 h-4 shrink-0" />
          </a>
          <p className="flex items-start gap-2 text-white/55 text-xs md:text-sm max-w-2xl text-left sm:text-center">
            <ShieldAlertIcon className="w-4 h-4 text-[#C74545] shrink-0 mt-0.5" />
            <span>{VIP_FINE_PRINT} This fan site doesn't sell packages. Anyone offering a "meet & greet" for money is running a scam.</span>
          </p>
        </div>
      </div>
    </section>;
}
