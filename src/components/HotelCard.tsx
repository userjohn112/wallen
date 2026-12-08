import React from 'react';
import { ArrowRightIcon, CheckIcon, GemIcon, OctagonIcon } from 'lucide-react';
import { PhotoCarousel, Slide } from './PhotoCarousel';
import { Hotel } from '../data/travel';

type PackageProps = {
  name: string;
  beds: string;
  room: string;
  tone: 'diamond' | 'emerald';
};
function PackagePanel({ name, beds, room, tone }: PackageProps) {
  const diamond = tone === 'diamond';
  const perks = [
    ['Two reserved seats for the show *', 'Sold in pairs, so choose two tickets'],
    ['One hotel room that sleeps two', `One night: ${room}`],
    ['Check in on the day of the show', 'The room is booked for show night only, so plan to arrive that day'],
    ['VIP tour pack', 'A commemorative laminate with a matching lanyard']
  ];
  return <div className="border border-white/20 rounded-md overflow-hidden bg-white/[0.03]">
      <div className={`flex items-center gap-4 px-4 sm:px-5 py-4 ${diamond ? 'bg-[#2B4BA8]' : 'bg-[#1F6B4C]'}`}>
        {diamond ? <GemIcon className="w-8 h-8 shrink-0 text-white" strokeWidth={1.5} /> : <span className="relative w-8 h-8 shrink-0 text-white">
            <OctagonIcon className="absolute inset-0 w-8 h-8" strokeWidth={1.5} />
            <OctagonIcon className="absolute inset-2 w-4 h-4" strokeWidth={2.5} />
          </span>}
        <div className="min-w-0">
          <h4 className="font-wide text-white text-base sm:text-lg font-bold uppercase leading-tight">{name}</h4>
          <p className={`inline-block mt-2 px-2.5 py-1 border border-white/50 text-white text-xs sm:text-sm font-bold uppercase tracking-wider ${diamond ? 'bg-[#1E3479]' : 'bg-[#164B36]'}`}>{beds}</p>
        </div>
      </div>
      <ul className="px-4 sm:px-5 py-5 space-y-4">
        {perks.map(([title, detail]) => <li key={title} className="flex gap-3 sm:gap-4">
            <CheckIcon className="w-5 h-5 shrink-0 mt-0.5 text-[#F2CB7C]" />
            <div className="min-w-0">
              <p className="text-[#F2DCA6] font-bold leading-snug">{title}</p>
              <p className="mt-1 text-[#E3D3A3]/75 text-sm leading-relaxed">{detail}</p>
            </div>
          </li>)}
      </ul>
    </div>;
}

type HotelCardProps = {
  hotel: Hotel;
  position: number;
  total: number;
  cityPhotos: Slide[];
  officialUrl: string;
};
export function HotelCard({ hotel, position, total, cityPhotos, officialUrl }: HotelCardProps) {
  // Hotels without their own photos show the city, starting on a different photo for each card.
  const start = (position - 1) % cityPhotos.length;
  const slides = hotel.photos ?? [...cityPhotos.slice(start), ...cityPhotos.slice(0, start)];
  return <li className="flex flex-col min-w-0 border border-white/20 rounded-lg p-3 sm:p-5 bg-white/[0.03]">
      <PhotoCarousel photos={slides} label={hotel.photos ? `Photos of ${hotel.name}` : 'Photos of the area'} />
      <p className="mt-3 text-[#E06A5F] text-sm font-bold uppercase tracking-[0.18em]">Hotel {position} of {total}</p>
      <h3 className="font-wide mt-2 mb-5 md:min-h-[3.75rem] text-xl sm:text-2xl font-bold uppercase leading-tight text-[#D9574F]">{hotel.name}</h3>
      <div className="flex-1 flex flex-col gap-4">
        <PackagePanel tone="diamond" name="Diamond Travel VIP" beds="1 king bed" room={hotel.king} />
        {hotel.double && <PackagePanel tone="emerald" name="Emerald Travel VIP" beds={/double/i.test(hotel.double) ? '2 double beds' : '2 queen beds'} room={hotel.double} />}
        <a href={officialUrl} target="_blank" rel="noopener noreferrer" aria-label={`Buy travel for ${hotel.name} on the official site`} className="mt-auto flex items-center justify-center gap-3 min-h-[68px] px-4 py-4 rounded-md bg-[#C74545] hover:bg-[#B23A3A] text-white text-center text-sm sm:text-base font-extrabold uppercase tracking-wider transition-colors">
          Buy on official site <ArrowRightIcon className="w-4 h-4 shrink-0" />
        </a>
      </div>
    </li>;
}
