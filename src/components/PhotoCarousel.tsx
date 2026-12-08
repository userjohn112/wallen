import React, { useRef, useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';

export type Slide = {
  src: string;
  alt: string;
  author?: string;
  license?: string;
  page?: string;
};

// Swipe on touch screens; arrows and dots everywhere. The caption says what each photo really shows.
export function PhotoCarousel({ photos, label }: { photos: Slide[]; label: string }) {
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
  const arrow = 'absolute top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#141a1b]/80 hover:bg-[#141a1b] text-[#F2DCA6] flex items-center justify-center transition-colors';
  const current = photos[index] ?? photos[0];
  return <section aria-roledescription="carousel" aria-label={label} className="min-w-0">
      <div className="relative">
        <div ref={track} onScroll={onScroll} className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory rounded-md">
          {photos.map(p => <img key={p.src} src={p.src} alt={p.alt} loading="lazy" className="w-full shrink-0 snap-center aspect-[16/10] object-cover bg-[#141819]" />)}
        </div>
        <button type="button" onClick={() => go(index - 1)} className={`${arrow} left-2 sm:left-3`} aria-label="Previous photo"><ChevronLeftIcon className="w-5 h-5" /></button>
        <button type="button" onClick={() => go(index + 1)} className={`${arrow} right-2 sm:right-3`} aria-label="Next photo"><ChevronRightIcon className="w-5 h-5" /></button>
        <div className="absolute inset-x-0 bottom-3 flex justify-center gap-4 pointer-events-none" aria-hidden="true">
          {photos.map((p, i) => <span key={p.src} className={`w-2 h-2 rounded-full shadow ${i === index ? 'bg-[#F2DCA6]' : 'bg-[#F2DCA6]/50'}`} />)}
        </div>
      </div>
      <p className="mt-2 text-white/55 text-xs leading-relaxed min-h-[2.5rem]" aria-live="polite">
        {current.alt}
        {current.author && <>. Photo: <a href={current.page} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">{current.author}</a>, {current.license}</>}
      </p>
    </section>;
}
