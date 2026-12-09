import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
import { SectionTitle } from '../../components/SiteChrome';
import { foundationFacts, FOUNDATION_URL } from '../../data/giving';
import { foundationImage, partners, press } from '../../data/foundation';

const explore = [
  { path: '/giving/our-story', title: 'Our Story', text: 'From church harmonies and baseball to starting the foundation.' },
  { path: '/giving/impact', title: 'Impact', text: `The programs, the gifts and ${partners.length} groups the foundation lists.` },
  { path: '/giving/press', title: 'Press', text: `${press.length} stories about the giving, from 2021 to 2026.` }
];

export function FoundationHome() {
  return <>
      <section className="max-w-5xl mx-auto px-4 md:px-6 pt-10 md:pt-14">
        <figure className="flex flex-col md:flex-row items-center gap-6 md:gap-10 bg-[#141819] border border-[#E3D3A3]/40 p-6 md:p-10 text-center md:text-left">
          <img src={foundationImage('quote')} alt="Morgan Wallen in a white cap throwing a baseball" className="w-44 h-44 md:w-60 md:h-60 shrink-0 rounded-full object-cover ring-4 ring-[#E3D3A3]/30" />
          <div>
            <blockquote className="font-display text-2xl md:text-4xl font-black text-white leading-tight">“Without sports and music, I don’t know where I’d be.”</blockquote>
            <figcaption className="mt-4 text-white/70">Morgan Wallen, on the <a href={FOUNDATION_URL} target="_blank" rel="noopener noreferrer" className="text-[#E3D3A3] font-bold underline underline-offset-4">foundation's website</a></figcaption>
          </div>
        </figure>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-6 pt-14 md:pt-20">
        <SectionTitle title="About the" accent="foundation" />
        <div className="space-y-5 text-white/75 text-base md:text-lg leading-relaxed">
          <p>Sports and music have been part of Morgan's life since he was a small boy in East Tennessee. Baseball taught him discipline and hard work. Early music lessons set him on the road to country music.</p>
          <p>He started the Morgan Wallen Foundation in 2021 so more kids get the same chances. It backs youth sports and music programs, and it steps in when communities are struggling, with disaster supplies, meals for first responders and groceries for families.</p>
          <p>Most of the money comes from Morgan himself and from public donations. Three dollars from every concert ticket he sells goes to the foundation.</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-6 pt-14 md:pt-20">
        <SectionTitle title="The" accent="mission" />
        <p className="text-center text-white text-lg md:text-2xl font-semibold leading-relaxed">Give young people a way into sports and music, and help communities in a crisis get food and the supplies they need most.</p>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 py-14 md:py-20">
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 border-y border-white/10 py-8 md:py-12">
          {foundationFacts.map(f => <div key={f.label} className="flex flex-col-reverse justify-end text-center">
              <dt className="text-white/65 text-sm mt-1">{f.label}</dt>
              <dd className="font-display text-4xl md:text-5xl font-black text-[#E3D3A3]">{f.value}</dd>
            </div>)}
        </dl>
        <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-4">
          {explore.map(e => <Link key={e.path} to={e.path} className="group flex flex-col bg-[#0d1a1b] border border-white/10 hover:border-[#E3D3A3]/60 p-6 transition-colors">
              <h2 className="text-2xl font-black text-white uppercase flex items-center justify-between gap-3">{e.title} <ArrowRightIcon className="w-5 h-5 shrink-0 text-[#E3D3A3]" /></h2>
              <p className="mt-2 text-white/65 leading-relaxed">{e.text}</p>
            </Link>)}
        </div>
      </section>
    </>;
}
