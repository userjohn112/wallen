import React from 'react';
import { Link } from 'react-router-dom';
import { MapPinIcon, MicIcon, AwardIcon, CalendarIcon } from 'lucide-react';
import { Navbar, SiteFooter, SectionTitle } from '../components/SiteChrome';
import { photos } from '../data/photos';

const quickFacts = [{
  icon: CalendarIcon,
  label: 'Born',
  value: 'May 13, 1993'
}, {
  icon: MapPinIcon,
  label: 'Hometown',
  value: 'Sneedville, Tennessee'
}, {
  icon: MicIcon,
  label: 'Label',
  value: 'Big Loud Records (since 2016)'
}, {
  icon: AwardIcon,
  label: 'High school',
  value: 'Gibbs High School, Corryton, TN'
}];

const chapters = [{
  year: '1993',
  title: 'East Tennessee roots',
  text: 'Morgan Cole Wallen is born on May 13 in Sneedville, Tennessee, to Tommy and Lesli Wallen. He grows up playing baseball and singing, and later attends Gibbs High School outside Knoxville.',
  image: photos.connecticut2018.src
}, {
  year: '2014',
  title: 'The Voice',
  text: 'He competes on season 6 of NBC\'s The Voice. Two years later he signs with Nashville\'s Big Loud Records.',
  image: photos.dubuque2019.src
}, {
  year: '2018',
  title: 'If I Know Me',
  text: 'His debut album lands with "Up Down" featuring Florida Georgia Line and "Whiskey Glasses". It climbs to No. 1 on Top Country Albums after a record 114 weeks on the chart.',
  image: photos.freedomFestWide.src
}, {
  year: '2021',
  title: 'Dangerous',
  text: 'Dangerous: The Double Album debuts at No. 1 on the Billboard 200 and turns "More Than My Hometown", "7 Summers" and "Wasted on You" into staples.',
  image: photos.mobile2021.src
}, {
  year: '2023',
  title: 'One Thing at a Time',
  text: 'The 36-song album spends 19 weeks at No. 1, and "Last Night" tops the Hot 100 for 16 weeks. He takes the One Night at a Time Tour to stadiums.',
  image: photos.oneNightTour.src
}, {
  year: '2025',
  title: "I'm the Problem",
  text: 'His fourth album posts the biggest week of 2025, about 493,000 units, with "Love Somebody" and "What I Want" featuring Tate McRae both debuting at No. 1 on the Hot 100.',
  image: photos.charlotteLoveSomebody.src
}, {
  year: '2026',
  title: 'Still The Problem',
  text: 'He sells out 23 stadium shows in 12 cities and reaches 23 Country Airplay No. 1s, the first artist with four or more No. 1s on that chart in three straight years.',
  image: photos.charlotteStadium.src
}, {
  year: '2027',
  title: 'Last Time I Checked',
  text: 'A 14-date stadium tour runs June through August, plus a headline slot at Sand In My Boots in Gulf Shores, Alabama.',
  image: photos.saltLake2022.src
}];

export function About() {
  return <div className="min-h-screen w-full bg-[#081112]">
      <Navbar />

      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-6 pt-12 md:pt-20 pb-14 md:pb-20 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <p className="text-[#C74545] text-xs md:text-sm font-bold uppercase tracking-[0.25em] mb-4">About Morgan</p>
            <h1 className="text-[clamp(2rem,12vw,3rem)] sm:text-6xl md:text-7xl font-black text-white uppercase leading-[0.9]">
              From <span className="text-[#E3D3A3]">Sneedville</span> to stadiums
            </h1>
            <p className="mt-6 text-white/70 text-base md:text-lg leading-relaxed">
              Morgan Wallen grew up in the hills of East Tennessee playing baseball and writing songs. A decade after
              his turn on The Voice, he is one of the biggest-selling artists in any genre, with three No. 1 albums on
              the Billboard 200 and a record run on country radio.
            </p>
            <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {quickFacts.map(f => <div key={f.label} className="flex items-center gap-3 border border-white/10 p-4">
                  <f.icon className="w-5 h-5 text-[#E3D3A3] shrink-0" />
                  <div>
                    <dt className="text-white/45 text-[11px] uppercase tracking-widest">{f.label}</dt>
                    <dd className="text-white font-semibold text-sm">{f.value}</dd>
                  </div>
                </div>)}
            </dl>
          </div>
          <div className="order-1 lg:order-2 relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute inset-[8%] rounded-full sunset-disc opacity-70 blur-[2px]" />
            <img src={photos.freedomFestPortrait.src} alt={photos.freedomFestPortrait.alt} className="relative w-full aspect-[4/5] object-cover object-top [mask-image:linear-gradient(to_bottom,black_75%,transparent)]" />
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-6 py-14 md:py-24">
        <SectionTitle eyebrow="The story" title="Chapter by" accent="chapter" />
        <ol className="relative space-y-10 md:space-y-16 before:absolute before:left-4 md:before:left-1/2 before:top-0 before:bottom-0 before:w-px before:bg-[#E3D3A3]/20">
          {chapters.map((c, i) => <li key={c.year} className="relative grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-12 pl-12 md:pl-0">
              <span className="absolute left-4 md:left-1/2 top-2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#C74545] ring-4 ring-[#081112]" />
              <div className={`${i % 2 ? 'md:order-2 md:pl-12' : 'md:pr-12 md:text-right'}`}>
                <p className="font-display text-5xl md:text-6xl font-black text-[#E3D3A3]/90 leading-none">{c.year}</p>
                <h3 className="text-xl md:text-2xl font-black text-white uppercase mt-2">{c.title}</h3>
                <p className="text-white/65 text-sm md:text-base leading-relaxed mt-3">{c.text}</p>
              </div>
              <div className={`${i % 2 ? 'md:order-1 md:pr-12' : 'md:pl-12'}`}>
                <img src={c.image} alt="" loading="lazy" className="w-full aspect-video object-cover object-top border border-white/10" />
              </div>
            </li>)}
        </ol>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-16 md:pb-24">
        <div className="relative overflow-hidden bg-[#141819] border border-white/10 px-5 py-8 sm:p-8 md:p-14 text-center">
          <div className="absolute -left-24 -bottom-24 w-72 h-72 rounded-full sunset-disc opacity-25 blur-xl" />
          <h2 className="relative text-3xl md:text-5xl font-black text-white uppercase">Hear it for <span className="text-[#E3D3A3]">yourself</span></h2>
          <div className="relative mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <Link to="/catalog" className="bg-[#E3D3A3] hover:bg-[#D1BE85] text-[#081112] font-black uppercase tracking-wider px-4 sm:px-8 py-4 transition-colors">Browse the songs</Link>
            <Link to="/giving" className="border-2 border-[#E3D3A3] text-[#E3D3A3] font-black uppercase tracking-wider px-4 sm:px-8 py-4 hover:bg-[#E3D3A3]/10 transition-colors">See his giving</Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>;
}
