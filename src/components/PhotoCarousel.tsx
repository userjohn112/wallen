import React, { useRef, useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { Photo } from '../data/photos';

// Swipe on touch screens; arrows and dots everywhere.
export function PhotoCarousel({ photos, label }: { photos: Photo[]; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const next = (i + photos.length) % photos.length;
    el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' });
  };
  const onScroll = () => {
    const el = track.current;
    if (el && el.clientWidth) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };
  const arrow = 'absolute top-1/2 -translate-y-1/2 w-11 h-11 md:w-12 md:h-12 rounded-full bg-[#081112]/75 hover:bg-[#081112] text-[#F2CB7C] flex items-center justify-center transition-colors';
  const current = photos[index] ?? photos[0];
  return <section aria-roledescription="carousel" aria-label={label} className="min-w-0 border border-white/15 rounded-lg p-3 sm:p-4 bg-white/[0.03]">
      <div className="relative">
        <div ref={track} onScroll={onScroll} className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory rounded-md">
          {photos.map((p, i) => <img key={p.src} src={p.src} alt={p.alt} loading={i === 0 ? 'eager' : 'lazy'} className="w-full shrink-0 snap-center aspect-[4/3] object-cover bg-[#141819]" />)}
        </div>
        <button type="button" onClick={() => go(index - 1)} className={`${arrow} left-2 sm:left-3`} aria-label="Previous photo"><ChevronLeftIcon className="w-5 h-5" /></button>
        <button type="button" onClick={() => go(index + 1)} className={`${arrow} right-2 sm:right-3`} aria-label="Next photo"><ChevronRightIcon className="w-5 h-5" /></button>
        <div className="absolute inset-x-0 bottom-3 flex justify-center gap-3 pointer-events-none" aria-hidden="true">
          {photos.map((p, i) => <span key={p.src} className={`w-2.5 h-2.5 rounded-full shadow ${i === index ? 'bg-[#F2CB7C]' : 'bg-white/50'}`} />)}
        </div>
      </div>
      <p className="mt-3 text-white/75 text-sm" aria-live="polite">{current.alt}</p>
      <p className="mt-0.5 text-white/45 text-xs">Photo: <a href={current.page} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">{current.author}</a>, {current.license}</p>
    </section>;
}
