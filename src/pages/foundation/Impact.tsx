import React, { useMemo, useState } from 'react';
import { MusicIcon, TrophyIcon, LifeBuoyIcon, UsersIcon, SparklesIcon, ExternalLinkIcon, MapPinIcon } from 'lucide-react';
import { SectionTitle } from '../../components/SiteChrome';
import { gifts, programs, GivingCategory } from '../../data/giving';
import { partners } from '../../data/foundation';

const categoryIcon: Record<GivingCategory, React.ElementType> = {
  Music: MusicIcon,
  Sports: TrophyIcon,
  Relief: LifeBuoyIcon,
  Community: UsersIcon,
  Wishes: SparklesIcon
};
const categories: ('All' | GivingCategory)[] = ['All', 'Music', 'Sports', 'Relief', 'Community', 'Wishes'];

export function Impact() {
  const [category, setCategory] = useState<'All' | GivingCategory>('All');
  const [year, setYear] = useState<number | 'All'>('All');
  const years = useMemo(() => Array.from(new Set(gifts.map(g => g.year))).sort((a, b) => b - a), []);
  const visible = gifts.filter(g => (category === 'All' || g.category === category) && (year === 'All' || g.year === year));
  return <>
      {/* Partners */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 pt-12 md:pt-16">
        <SectionTitle title="Who it" accent="works with" text={`${partners.length} schools, charities and teams listed by the foundation. Tap one to visit its page.`} />
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
          {partners.map(p => <li key={p.name} className="min-w-0">
              <a href={p.url} target={p.url && '_blank'} rel="noopener noreferrer" className={`group flex flex-col h-full bg-[#0d1a1b] border border-white/10 transition-colors ${p.url ? 'hover:border-[#E3D3A3]/60' : ''}`}>
                <span className="flex items-center justify-center h-24 md:h-28 bg-white p-3"><img src={p.logo} alt="" loading="lazy" className="max-w-full max-h-full object-contain" /></span>
                <span className="flex-1 flex items-center justify-center px-2 py-3 text-center text-white/80 text-sm font-semibold leading-snug">{p.name}</span>
              </a>
            </li>)}
        </ul>
      </section>

      {/* Programs */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <SectionTitle eyebrow="How it works" title="The" accent="Programs" text="Three dollars from every concert ticket Morgan sells goes to the foundation. Here is where it goes." />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {programs.map((p, i) => <div key={p.name} className="relative bg-white/[0.04] border border-white/10 p-6 md:p-8 overflow-hidden">
              <span className="absolute -top-4 right-4 text-8xl font-black text-white/[0.04] select-none">0{i + 1}</span>
              <h3 className="text-xl md:text-2xl font-black text-white uppercase mb-3">{p.name}</h3>
              <p className="text-white/65 text-sm md:text-base leading-relaxed">{p.text}</p>
            </div>)}
        </div>
      </section>

      {/* Record */}
      <section className="bg-[#0d1a1b] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24">
          <SectionTitle eyebrow="The record" title="Every gift" accent="we could find" text={`${gifts.length} donations and programs from 2021 to 2026, compiled from the foundation's press page and news reports. Tap any card for the source.`} />

          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:flex-wrap md:justify-center">
            {categories.map(c => <button key={c} onClick={() => setCategory(c)} className={`shrink-0 px-4 py-2 min-h-[44px] text-xs sm:text-sm font-bold uppercase tracking-wider border transition-colors ${category === c ? 'bg-[#E3D3A3] border-[#E3D3A3] text-[#081112]' : 'border-white/20 text-white/70 hover:border-white/50'}`}>
                {c}
              </button>)}
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mt-3 mb-8 -mx-4 px-4 md:mx-0 md:px-0 md:justify-center">
            {(['All', ...years] as const).map(y => <button key={y} onClick={() => setYear(y)} className={`shrink-0 px-4 py-1.5 min-h-[44px] lg:min-h-[36px] text-xs font-semibold rounded-full border transition-colors ${year === y ? 'border-[#E3D3A3] text-[#E3D3A3]' : 'border-white/10 text-white/50 hover:text-white'}`}>
                {y === 'All' ? 'All years' : y}
              </button>)}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visible.map(g => {
            const Icon = categoryIcon[g.category];
            return <a key={`${g.date}-${g.recipient}`} href={g.source} target="_blank" rel="noopener noreferrer" className="group flex flex-col bg-[#081112] border border-white/10 hover:border-[#E3D3A3]/60 p-5 transition-colors">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="inline-flex items-center gap-1.5 text-[#E3D3A3] text-[11px] font-bold uppercase tracking-wider">
                      <Icon className="w-4 h-4" /> {g.category}
                    </span>
                    <span className="text-white/40 text-xs">{g.date}</span>
                  </div>
                  {g.amount && <p className="text-2xl md:text-3xl font-black text-white mb-1">{g.amount}</p>}
                  <h3 className="text-white font-bold text-base leading-snug">{g.recipient}</h3>
                  <p className="text-white/45 text-xs flex items-center gap-1 mt-1"><MapPinIcon className="w-3 h-3 shrink-0" /> {g.location}</p>
                  <p className="text-white/65 text-sm leading-relaxed mt-3 flex-1">{g.what}</p>
                  <span className="mt-4 text-[#E3D3A3]/70 group-hover:text-[#E3D3A3] text-xs font-semibold inline-flex items-center gap-1">
                    Source <ExternalLinkIcon className="w-3 h-3" />
                  </span>
                </a>;
          })}
          </div>
          {visible.length === 0 && <p className="text-center text-white/50 py-12">No gifts match these filters.</p>}
          <p className="text-white/35 text-xs mt-8 text-center max-w-3xl mx-auto">
            Sources differ on the Hurricane Helene total: news reports cite a $500,000 Red Cross gift, while a 2026
            foundation article cites $1.2 million in Helene relief overall. Amounts are listed only where a source states them.
          </p>
        </div>
      </section>
      <div className="h-14 md:h-16" />
    </>;
}
