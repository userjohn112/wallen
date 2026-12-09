import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLinkIcon } from 'lucide-react';
import { BrandLogo } from '../../components/BrandLogo';
import { FOUNDATION_CONTACT_URL, FOUNDATION_FACEBOOK, FOUNDATION_INSTAGRAM } from '../../data/foundation';

const link = 'text-[#E3D3A3] font-bold underline underline-offset-4';
const social = 'inline-flex items-center justify-center gap-3 min-h-[52px] px-6 border border-white/20 hover:border-[#E3D3A3] text-white font-bold transition-colors';
const fields = ['Your name and email', 'Your role or title', 'The type of organization, such as a school or team', "The organization's name, city and state", 'Its website, if it has one', 'Your request, in 500 characters or fewer'];

// No form here on purpose: messages must go to the foundation, not to a fan site.
export function FoundationContact() {
  return <section className="max-w-5xl mx-auto px-4 md:px-6 py-12 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 text-white/75 leading-relaxed">
        <div className="min-w-0">
          <h2 className="text-2xl font-black text-white uppercase">Before you write</h2>
          <ul className="mt-4 space-y-3 list-disc pl-5 marker:text-[#E3D3A3]">
            <li>Check the <Link to="/giving/faqs" className={link}>FAQs</Link> first.</li>
            <li>The foundation gets a lot of messages and cannot answer them all.</li>
            <li>Grants are not open. New dates are posted on <a href={FOUNDATION_INSTAGRAM} target="_blank" rel="noopener noreferrer" className={link}>Instagram</a>.</li>
            <li>Requests for children with illnesses go through <a href="https://wish.org/" target="_blank" rel="noopener noreferrer" className={link}>Make-A-Wish</a>.</li>
          </ul>
          <h2 className="mt-10 text-2xl font-black text-white uppercase">What gets deleted</h2>
          <ul className="mt-4 space-y-3 list-disc pl-5 marker:text-[#C74545]">
            <li>Requests for tickets, meet and greets, appearances or signed items</li>
            <li>Letters to Morgan</li>
            <li>The same request sent twice</li>
          </ul>
        </div>
        <div className="min-w-0 bg-[#141819] border border-[#E3D3A3]/40 p-5 md:p-8 self-start">
          <h2 className="text-2xl font-black text-white uppercase">What the form asks for</h2>
          <ul className="mt-4 divide-y divide-white/10">
            {fields.map(f => <li key={f} className="py-3">{f}</li>)}
          </ul>
          <a href={FOUNDATION_CONTACT_URL} target="_blank" rel="noopener noreferrer" className="mt-6 flex items-center justify-center gap-2 min-h-[56px] px-4 py-2 bg-[#E3D3A3] hover:bg-[#D1BE85] text-[#081112] text-center font-black uppercase tracking-wider transition-colors">
            Open the official form <ExternalLinkIcon className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </div>
      <div className="mt-12 flex flex-col sm:flex-row justify-center gap-3">
        <a href={FOUNDATION_INSTAGRAM} target="_blank" rel="noopener noreferrer" className={social}><BrandLogo brand="Instagram" /> Foundation Instagram</a>
        <a href={FOUNDATION_FACEBOOK} target="_blank" rel="noopener noreferrer" className={social}><BrandLogo brand="Facebook" /> Foundation Facebook</a>
      </div>
    </section>;
}
