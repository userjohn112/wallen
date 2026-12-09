import React from 'react';
import { ArrowRightIcon } from 'lucide-react';
import { press, pressImage, pressUrl } from '../../data/foundation';
import { formatShowDate } from '../../data/tour';

export function Press() {
  return <section className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
      <p className="mb-8 md:mb-10 text-center text-white/70 md:text-lg">Every story opens on the foundation's website.</p>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {press.map(item => <li key={item.slug} className="min-w-0">
            <a href={pressUrl(item)} target="_blank" rel="noopener noreferrer" className="group flex flex-col h-full bg-[#0d1a1b] border border-white/10 hover:border-[#E3D3A3]/60 transition-colors">
              <div className="overflow-hidden aspect-[3/2] bg-[#141819]"><img src={pressImage(item)} alt="" loading="lazy" className="w-full h-full object-cover object-[50%_25%] transition-transform duration-500 group-hover:scale-105" /></div>
              <div className="flex-1 flex flex-col p-5">
                <p className="text-[#E3D3A3] text-sm font-semibold">{item.category}</p>
                <h2 className="mt-1.5 mb-5 text-white text-lg md:text-xl font-bold leading-snug">{item.title}</h2>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm">
                  <time dateTime={item.date} className="text-white/60">{formatShowDate(item.date, { month: 'short', day: 'numeric', year: 'numeric' })}</time>
                  <span className="inline-flex items-center gap-1.5 text-[#E3D3A3] font-bold">Read more <ArrowRightIcon className="w-4 h-4" /></span>
                </div>
              </div>
            </a>
          </li>)}
      </ul>
    </section>;
}
