import React, { useMemo, useState } from 'react';
import { HeartHandshakeIcon, MusicIcon, TrophyIcon, LifeBuoyIcon, UsersIcon, SparklesIcon, ExternalLinkIcon, MapPinIcon } from 'lucide-react';
import { Navbar, SiteFooter, SectionTitle } from '../components/SiteChrome';
import { gifts, programs, partners, foundationFacts, GivingCategory, FOUNDATION_URL, FOUNDATION_DONATE_URL } from '../data/giving';
import { photos } from '../data/photos';

const categoryIcon: Record<GivingCategory, React.ElementType> = {
  Music: MusicIcon,
  Sports: TrophyIcon,
  Relief: LifeBuoyIcon,
  Community: UsersIcon,
  Wishes: SparklesIcon
};
const categories: ('All' | GivingCategory)[] = ['All', 'Music', 'Sports', 'Relief', 'Community', 'Wishes'];

export function Giving() {
  const [category, setCategory] = useState<'All' | GivingCategory>('All');
  const [year, setYear] = useState<number | 'All'>('All');
  const years = useMemo(() => Array.from(new Set(gifts.map(g => g.year))).sort((a, b) => b - a), []);
  const visible = gifts.filter(g => (category === 'All' || g.category === category) && (year === 'All' || g.year === year));
  return <div className="min-h-screen w-full bg-[#081112]">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <img src={photos.bristol2021.src} alt="" className="absolute inset-0 w-full h-full object-cover object-top opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#081112]/60 via-[#081112]/85 to-[#081112]" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 pt-14 md:pt-24 pb-14 md:pb-20">
          <div className="inline-flex items-center gap-2 border border-[#E3D3A3]/40 px-3 py-1.5 mb-5">
            <HeartHandshakeIcon className="w-4 h-4 text-[#E3D3A3]" />
            <span className="text-[#E3D3A3] text-xs md:text-sm font-bold uppercase tracking-[0.2em]">Giving Back</span>
          </div>
          <h1 className="text-[clamp(1.75rem,10vw,2.25rem)] sm:text-5xl md:text-7xl font-black text-white uppercase leading-[0.95] max-w-4xl">
            Fields, instruments <span className="text-[#E3D3A3]">& a helping hand</span>
          </h1>
          <p className="mt-6 text-white/70 text-base md:text-lg max-w-2xl leading-relaxed">
            Through the Morgan Wallen Foundation, started in 2021, Morgan gives kids access to the things that shaped
            him, sports and music, and shows up for communities in crisis.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a href={FOUNDATION_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#E3D3A3] hover:bg-[#D1BE85] text-[#081112] font-black uppercase tracking-wider px-7 py-4 transition-colors">
              Visit the Foundation <ExternalLinkIcon className="w-4 h-4" />
            </a>
            <a href={FOUNDATION_DONATE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 border-2 border-[#E3D3A3] text-[#E3D3A3] hover:bg-[#E3D3A3]/10 font-black uppercase tracking-wider px-7 py-4 transition-colors">
              Donate officially <ExternalLinkIcon className="w-4 h-4" />
            </a>
          </div>
          <p className="mt-3 text-white/40 text-xs">Donations go straight to the foundation's own page. This fan site never takes money.</p>
        </div>
      </section>

      {/* Facts */}
      <section className="border-y border-white/10 bg-[#0d1a1b]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-14 grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
          {foundationFacts.map(f => <div key={f.label}>
              <p className="text-3xl sm:text-4xl md:text-5xl font-black text-[#E3D3A3]">{f.value}</p>
              <p className="text-white/60 text-xs sm:text-sm uppercase tracking-wider mt-1">{f.label}</p>
            </div>)}
        </div>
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

      {/* Partners */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <SectionTitle eyebrow="Working together" title="Partner" accent="Organizations" />
        <ul className="flex flex-wrap justify-center gap-2 md:gap-3">
          {partners.map(p => <li key={p} className="border border-white/15 px-4 py-2.5 text-white/80 text-sm font-semibold">{p}</li>)}
        </ul>
      </section>

      <SiteFooter />
    </div>;
}
