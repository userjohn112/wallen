import React, { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { ChevronDownIcon, ExternalLinkIcon, HeartIcon } from 'lucide-react';
import { Navbar, SiteFooter } from './SiteChrome';
import { foundationImage, foundationNav } from '../data/foundation';
import { FOUNDATION_DONATE_URL } from '../data/giving';

// The menu bar under the header: a row of links on wide screens, one drop-down button on phones.
function FoundationNav() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  const current = foundationNav.find(i => i.path === pathname.replace(/\/$/, '')) ?? foundationNav[0];
  return <nav aria-label="Foundation pages" className="relative z-10 bg-[#141819] border-y border-[#E3D3A3]/30">
      <button type="button" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-controls="foundation-menu" className="md:hidden w-full min-h-[52px] px-4 py-2 flex items-center justify-between gap-3 text-sm font-bold uppercase tracking-[0.1em]">
        <span className="text-left text-white">Navigation: <span className="text-[#E3D3A3] whitespace-nowrap">{current.label}</span></span>
        <ChevronDownIcon className={`w-5 h-5 shrink-0 text-[#E3D3A3] transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <ul id="foundation-menu" className={`${open ? 'block border-t border-white/10 pb-4' : 'hidden'} md:flex md:items-center md:justify-center md:py-2 md:border-0 max-w-7xl mx-auto`}>
        {foundationNav.map(item => <li key={item.path}>
            <NavLink to={item.path} end className={({ isActive }) => `flex items-center min-h-[48px] px-4 md:px-3 lg:px-5 text-sm font-bold uppercase tracking-[0.08em] whitespace-nowrap transition-colors ${isActive ? 'text-[#E3D3A3]' : 'text-white/80 hover:text-white'}`}>{item.label}</NavLink>
          </li>)}
        <li className="px-4 pt-2 md:pt-0 md:pr-0 md:pl-3">
          <a href={FOUNDATION_DONATE_URL} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 min-h-[44px] px-5 bg-[#C74545] hover:bg-[#B23A3A] text-white text-sm font-black uppercase tracking-[0.08em] transition-colors">
            Donate <ExternalLinkIcon className="w-4 h-4" />
          </a>
        </li>
      </ul>
    </nav>;
}

const headings: Record<string, [title: string, accent: string]> = {
  '/giving/our-story': ['His path with', 'sports & music'],
  '/giving/impact': ['Where the', 'help goes'],
  '/giving/press': ['In the', 'news'],
  '/giving/faqs': ['Common', 'questions'],
  '/giving/contact': ['Reach the', 'foundation']
};

export function FoundationLayout() {
  const { pathname } = useLocation();
  const heading = headings[pathname.replace(/\/$/, '')];
  const label = <p className="relative text-[#E3D3A3] text-sm md:text-base font-bold">Morgan Wallen Foundation: a fan guide</p>;
  return <div className="min-h-screen w-full bg-[#081112]">
      <Navbar />
      {heading ? <header className="relative overflow-hidden text-center px-4 py-10 md:py-14">
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-72 w-[28rem] h-[28rem] rounded-full sunset-disc opacity-25 blur-xl" />
          {label}
          <h1 className="relative mt-3 text-[clamp(1.75rem,9vw,2.5rem)] md:text-6xl font-black text-white uppercase leading-none">{heading[0]} <span className="text-[#E3D3A3]">{heading[1]}</span></h1>
        </header> : <header className="relative overflow-hidden">
          <div className="absolute left-0 bottom-0 w-[36rem] h-[36rem] -translate-x-1/3 translate-y-1/2 rounded-full sunset-disc opacity-30 blur-xl" />
          <div className="relative max-w-7xl mx-auto flex justify-end">
            <div className="relative w-full md:w-[58%]">
              <img src={foundationImage('header')} alt="Morgan Wallen leaning against a weathered red barn wall" className="w-full h-[440px] md:h-[460px] lg:h-[560px] object-cover object-[35%_0%] md:[mask-image:linear-gradient(to_right,transparent,black_35%,black_85%,transparent)]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081112] via-[#081112]/10 via-60% to-transparent md:hidden" />
            </div>
          </div>
          <div className="absolute inset-0 max-w-7xl mx-auto px-4 md:px-6 pb-6 md:pb-0 flex flex-col justify-end md:justify-center">
            {label}
            <h1 className="mt-2 md:mt-3 text-[clamp(1.75rem,9vw,2.75rem)] md:text-[2.75rem] lg:text-[3.5rem] xl:text-7xl font-black text-white uppercase leading-[0.95] md:max-w-[45%]">Sports, music <span className="text-[#E3D3A3]">& community</span></h1>
          </div>
        </header>}
      <FoundationNav />
      <main><Outlet /></main>
      <p className="max-w-3xl mx-auto px-4 pb-16 text-center text-white/60 text-sm leading-relaxed">
        This is a fan-made guide, not the foundation's website. Donate buttons open the foundation's own donation page.
        This site never takes money.
      </p>
      <SiteFooter />
      {/* Room for the floating button below the last line of the footer. */}
      <div className="h-20 bg-[#050c0d]" />
      <a href={FOUNDATION_DONATE_URL} target="_blank" rel="noopener noreferrer" aria-label="Donate on the foundation's own page" className="fixed right-4 bottom-4 md:right-6 md:bottom-6 z-40 inline-flex items-center gap-2 min-h-[48px] px-5 bg-[#C74545] hover:bg-[#B23A3A] text-white text-sm font-black uppercase tracking-[0.08em] shadow-lg shadow-black/50 transition-colors">
        <HeartIcon className="w-4 h-4 fill-current" /> Donate
      </a>
    </div>;
}
