import React from 'react';
import { ExternalLinkIcon } from 'lucide-react';
import { Navbar, SiteFooter, SectionTitle, DISCLAIMER } from '../components/SiteChrome';
import { allPhotos } from '../data/photos';
import { allCityPhotos } from '../data/cityPhotos';

const sources = [{
  label: 'Official tour VIP site: dates, packages and hotels',
  url: 'https://vip.lasttimeicheckedtour.com/'
}, {
  label: 'Morgan Wallen Foundation press page',
  url: 'https://morganwallenfoundation.org/press/'
}, {
  label: 'Billboard: Morgan Wallen chart history',
  url: 'https://www.billboard.com/artist/morgan-wallen/chart-history/'
}, {
  label: 'Wikipedia: Morgan Wallen',
  url: 'https://en.wikipedia.org/wiki/Morgan_Wallen'
}, {
  label: "Wikipedia: I'm the Problem",
  url: "https://en.wikipedia.org/wiki/I%27m_the_Problem_(Morgan_Wallen_album)"
}, {
  label: 'Holler: 2027 Last Time I Checked Tour announcement',
  url: 'https://holler.country/news/breaking/morgan-wallen-announces-2027-last-time-i-checked-tour-with-thomas-rhett-hardy-and-more/'
}, {
  label: 'Whiskey Riff: 2027 tour dates',
  url: 'https://www.whiskeyriff.com/2026/11/12/morgan-wallen-announces-2027-last-time-i-checked-tour/'
}, {
  label: 'Whiskey Riff: Sand In My Boots 2027',
  url: 'https://www.whiskeyriff.com/2026/11/02/morgan-wallen-ella-langley-koe-wetzel-many-more-to-perform-at-2027-sand-in-my-boots-festival/'
}, {
  label: 'Billboard: $500,000 to Red Cross for Hurricane Helene',
  url: 'https://www.billboard.com/music/country/morgan-wallen-donates-red-cross-hurricane-helene-relief-efforts-1235789228/'
}];

export function Credits() {
  return <div className="min-h-screen w-full bg-[#081112]">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 md:px-6 py-14 md:py-20">
        <SectionTitle eyebrow="Credits" title="Photos &" accent="Sources" text={DISCLAIMER} />

        <h2 className="text-xl font-black text-white uppercase mb-4">Photos</h2>
        <p className="text-white/60 text-sm mb-6">The photos listed below come from Wikimedia Commons under the licenses shown. Some are cropped to fit. Hotel photos on the travel pages belong to the hotels or their photographers and are not covered by these licenses. The same goes for the photos and partner logos on the foundation pages, which come from morganwallenfoundation.org and belong to the foundation, the photographers or the organizations shown. The wall in the main foundation photo was extended to fill the page, and the logo on it removed.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-14">
          {[...allPhotos, ...allCityPhotos].map(p => <div key={p.page} className="flex gap-4 bg-white/[0.04] border border-white/10 p-3">
              <img src={p.src} alt={p.alt} loading="lazy" className="w-20 h-20 object-cover object-top shrink-0" />
              <div className="min-w-0 text-sm">
                <p className="text-white font-semibold leading-snug">{p.alt}</p>
                <p className="text-white/55 mt-1">By {p.author}</p>
                <p className="mt-1">
                  {p.licenseUrl ? <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer" className="text-[#E3D3A3] hover:underline">{p.license}</a> : <span className="text-[#E3D3A3]">{p.license}</span>}
                  {' · '}
                  <a href={p.page} target="_blank" rel="noopener noreferrer" className="text-white/55 hover:text-white underline">Wikimedia Commons</a>
                </p>
              </div>
            </div>)}
        </div>

        <h2 className="text-xl font-black text-white uppercase mb-4">Fact sources</h2>
        <ul>
          {sources.map(s => <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-[44px] text-white/75 hover:text-[#E3D3A3] text-sm">
                {s.label} <ExternalLinkIcon className="w-3.5 h-3.5 shrink-0" />
              </a>
            </li>)}
        </ul>
      </main>
      <SiteFooter />
    </div>;
}
