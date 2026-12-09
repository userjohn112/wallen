import React from 'react';
import { Link } from 'react-router-dom';
import { FOUNDATION_DONATE_URL } from '../../data/giving';
import { FOUNDATION_INSTAGRAM } from '../../data/foundation';

const link = 'text-[#E3D3A3] font-bold underline underline-offset-4';
function Out({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={link}>{children}</a>;
}

const faqs: { q: string; a: React.ReactNode }[] = [
  { q: 'What does the foundation do?', a: 'It supports youth sports, youth music and communities in a crisis. That includes disaster supplies, groceries and meals for families who need them.' },
  { q: 'Can I ask for a meet and greet for a child with an illness?', a: <>The foundation works only with <Out href="https://wish.org/">Make-A-Wish</Out> for this. Requests have to come from the Make-A-Wish team.</> },
  { q: 'How can I donate?', a: <>Use the <Out href={FOUNDATION_DONATE_URL}>foundation's own donation page</Out>. Morgan provides most of the funding, and three dollars from every concert ticket he sells goes to it too.</> },
  { q: 'How can I apply for a grant?', a: <>Applications are closed right now. The foundation posts any new dates on <Out href={FOUNDATION_INSTAGRAM}>its Instagram</Out>.</> },
  { q: 'Does it help groups outside Tennessee?', a: 'Yes. Location does not matter.' },
  { q: 'Is a donation tax deductible?', a: 'The foundation says yes. When you donate through its website, it emails you a confirmation to keep for your records.' },
  { q: 'How is the foundation set up legally?', a: 'It is a fiscally sponsored project of the Edward Charles Foundation, a 501(c)(3) public nonprofit (tax ID 26-4245043).' },
  { q: "Where can I find Morgan's music and tour dates?", a: <>See the <Link to="/music" className={link}>music</Link> and <Link to="/tour-dates" className={link}>tour</Link> pages here, or visit <Out href="https://morganwallen.com">morganwallen.com</Out>.</> }
];

export function Faqs() {
  return <section className="max-w-4xl mx-auto px-4 md:px-6 py-12 md:py-16">
      <dl className="space-y-8">
        {faqs.map(f => <div key={f.q}>
            <dt className="bg-[#141819] border-y border-[#E3D3A3]/40 px-4 py-3.5 text-center text-white md:text-lg font-bold">{f.q}</dt>
            <dd className="mt-4 px-2 md:px-8 text-center text-white/75 md:text-lg leading-relaxed">{f.a}</dd>
          </div>)}
      </dl>
      <p className="mt-12 text-center text-white/60 text-sm">Answers summarized from the foundation's website in December 2026.</p>
    </section>;
}
