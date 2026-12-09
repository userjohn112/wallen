import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { TicketIcon, PlayIcon, ArrowRightIcon, MapPinIcon, ChevronDownIcon, StarIcon, ShieldCheckIcon, HeartHandshakeIcon, SunIcon, DiscIcon, ExternalLinkIcon } from 'lucide-react';
import { Navbar, SiteFooter, SectionTitle } from '../components/SiteChrome';
import { TravelVipSection } from '../components/TravelVipSection';
import { ListenModal } from '../components/ListenModal';
import { VideoSection } from '../components/VideoSection';
import { BrandLogo } from '../components/BrandLogo';
import { photos } from '../data/photos';
import { albums, songs, services, Song, ServiceId, getPreferredService, setPreferredService, albumById } from '../data/music';
import { tour2027, formatShowDate, TOUR_SITE } from '../data/tour';
import { gifts, foundationFacts } from '../data/giving';

const stats = [{
  value: '23',
  label: 'Country Airplay #1s'
}, {
  value: '4',
  label: 'Hot 100 #1s'
}, {
  value: '3',
  label: 'Billboard 200 #1 albums'
}, {
  value: '23',
  label: 'Sold-out stadiums in 2026'
}];
const marqueeSongs = ['Last Night', 'Whiskey Glasses', 'Love Somebody', 'Wasted on You', "I'm the Problem", 'Sand in My Boots', 'You Proof', 'What I Want', 'More Than My Hometown', '7 Summers', "Thinkin' Bout Me", "Chasin' You"];
const hits = songs.filter(s => s.hit).slice(0, 8);
const giftHighlights = gifts.filter(g => ['Gibbs High School (his alma mater)', 'American Red Cross', 'One Instrument at a Time'].includes(g.recipient));
const gallery = [photos.freedomFestPortrait, photos.charlotteStadium, photos.mobile2021, photos.saltLake2022, photos.bristol2021, photos.dubuque2019];
const safety = ['Morgan will never DM you asking for money, gift cards or crypto.', 'Official VIP packages never include a meet & greet with him.', 'Buy only from the official sellers linked on the tour site.', 'Report impersonator accounts to the platform.'];

export function LandingPage() {
  const [selected, setSelected] = useState<Song | null>(null);
  const [preferred, setPreferred] = useState<ServiceId>(() => getPreferredService());
  const choose = (id: ServiceId) => {
    setPreferred(id);
    setPreferredService(id);
  };
  const latest = albums[0];
  return <div className="min-h-screen w-full bg-[#081112] overflow-x-hidden">
      {/* ============ HERO ============ */}
      <div className="relative min-h-[100svh] flex flex-col">
        <img src={photos.freedomFestWide.src} alt={photos.freedomFestWide.alt} className="absolute inset-0 w-full h-full object-cover object-[50%_30%]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#081112]/70 via-[#081112]/55 to-[#081112]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#081112]/80 via-transparent to-transparent" />
        <div className="absolute right-[-30%] sm:right-[-10%] lg:right-[6%] top-[18%] w-[90vw] sm:w-[60vw] lg:w-[34rem] aspect-square rounded-full sunset-disc opacity-40 lg:opacity-25 mix-blend-screen pointer-events-none" />

        <Navbar transparent />

        <div className="relative z-10 flex-1 flex items-center">
          <div className="max-w-7xl mx-auto w-full px-4 md:px-6 pt-28 md:pt-32 pb-16">
            <Link to="/tour-dates" className="inline-flex items-center gap-2 bg-[#C74545] hover:bg-[#B23A3A] text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-[0.2em] px-3 py-2 min-h-[44px] mb-6 transition-colors">
              <TicketIcon className="w-4 h-4" /> 2027 stadium tour announced <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
            <h1 className="font-script text-neon text-[clamp(3.5rem,20vw,4.5rem)] leading-[0.85] sm:text-8xl md:text-9xl lg:text-[10rem]">
              Morgan
              <span className="block pl-8 sm:pl-16">Wallen</span>
            </h1>
            <p className="mt-6 max-w-xl text-white/80 text-base sm:text-lg md:text-xl leading-relaxed">
              From Sneedville, Tennessee to sold-out football stadiums. A fan-made home for the music, the tour and
              the giving.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md sm:max-w-none">
              <Link to="/catalog" className="inline-flex items-center justify-center gap-2 bg-[#E3D3A3] hover:bg-[#D1BE85] text-[#081112] font-black uppercase tracking-[0.15em] px-8 py-4 transition-colors">
                <PlayIcon className="w-4 h-4 fill-current" /> Listen now
              </Link>
              <Link to="/tour-dates" className="inline-flex items-center justify-center gap-2 border-2 border-[#E3D3A3] text-[#E3D3A3] hover:bg-[#E3D3A3]/10 font-black uppercase tracking-[0.15em] px-8 py-4 transition-colors">
                Tour dates
              </Link>
            </div>
          </div>
        </div>
        <a href="#marquee" className="relative z-10 mx-auto mb-4 p-2 text-white/50 hover:text-white animate-bounce" aria-label="Scroll down">
          <ChevronDownIcon className="w-7 h-7" />
        </a>
      </div>

      {/* ============ MARQUEE ============ */}
      <div id="marquee" className="bg-[#E3D3A3] text-[#081112] py-3 md:py-4 overflow-hidden border-y border-[#081112]">
        <div className="flex w-max animate-marquee">
          {[...marqueeSongs, ...marqueeSongs].map((t, i) => <span key={i} className="font-display font-black uppercase text-lg md:text-2xl tracking-wide px-5 md:px-8 flex items-center gap-5 md:gap-8 whitespace-nowrap">
              {t} <StarIcon className="w-4 h-4 fill-current text-[#C74545]" />
            </span>)}
        </div>
      </div>

      {/* ============ STATS ============ */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-14 md:py-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
          {stats.map(s => <div key={s.label} className="bg-[#081112] px-3 py-6 sm:p-6 md:p-10 text-center">
              <p className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-[#E3D3A3]">{s.value}</p>
              <p className="text-white/55 text-[11px] sm:text-xs md:text-sm uppercase tracking-wider sm:tracking-widest mt-2">{s.label}</p>
            </div>)}
        </div>
        <p className="text-white/30 text-[11px] text-center mt-3">Chart figures as of November 2026.</p>
      </section>

      {/* ============ TOUR PREVIEW ============ */}
      <section className="relative bg-[#0d1a1b] border-y border-white/10 overflow-hidden">
        <div className="absolute -left-32 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full sunset-disc opacity-15 blur-2xl" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-[1fr,1.3fr] gap-10 lg:gap-16">
          <div>
            <p className="text-[#C74545] text-xs md:text-sm font-bold uppercase tracking-[0.25em] mb-3">On tour 2027</p>
            <h2 className="font-script text-neon text-6xl md:text-7xl leading-none">Last Time I Checked</h2>
            <p className="mt-6 text-white/70 text-base md:text-lg leading-relaxed">
              Seven football stadiums, two nights each. With special guests Brooks & Dunn, HARDY and Thomas Rhett, plus
              Cole Swindell and Stella Lefty every night.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link to="/tour-dates" className="inline-flex items-center justify-center gap-2 bg-[#C74545] hover:bg-[#B23A3A] text-white font-black uppercase tracking-[0.15em] px-7 py-4 transition-colors">
                All 14 dates <ArrowRightIcon className="w-4 h-4" />
              </Link>
              <a href={TOUR_SITE} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 border border-white/25 text-white hover:border-white font-bold uppercase tracking-wider px-7 py-4 transition-colors">
                Official site <ExternalLinkIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {tour2027.filter((_, i) => i % 2 === 0).map(show => <li key={show.date}>
                <a href={show.tickets} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 bg-[#081112] border border-white/10 hover:border-[#E3D3A3]/60 p-4 transition-colors">
                  <div className="text-center w-14 shrink-0">
                    <p className="text-[#C74545] text-xs font-bold uppercase">{formatShowDate(show.date, { month: 'short' })}</p>
                    <p className="font-display text-white text-2xl font-black leading-none">{formatShowDate(show.date, { day: 'numeric' })}</p>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-white font-black uppercase leading-tight">{show.city}, {show.state}</p>
                    <p className="text-white/50 text-xs flex items-center gap-1 mt-1"><MapPinIcon className="w-3 h-3 shrink-0" />{show.venue}</p>
                  </div>
                  <ArrowRightIcon className="w-4 h-4 text-white/30 group-hover:text-[#E3D3A3] shrink-0" />
                </a>
              </li>)}
          </ul>
        </div>
      </section>

      {/* ============ TRAVEL & VIP ============ */}
      <TravelVipSection showCities />

      {/* ============ LATEST ALBUM ============ */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div className="relative m-4 md:m-6">
          <div className="absolute -inset-4 md:-inset-6 border border-[#E3D3A3]/20" />
          <img src={latest.image} alt={photos.charlotteLoveSomebody.alt} loading="lazy" className="relative w-full aspect-square object-cover object-top" />
          <span className="absolute top-4 left-4 bg-[#C74545] text-white text-xs font-black uppercase tracking-widest px-3 py-1.5">Latest album</span>
        </div>
        <div>
          <p className="text-[#C74545] text-xs md:text-sm font-bold uppercase tracking-[0.25em] mb-3">Released {latest.released}</p>
          <h2 className="text-5xl md:text-7xl font-black text-white uppercase leading-[0.9]">I'm the <span className="text-[#E3D3A3]">Problem</span></h2>
          <p className="mt-6 text-white/70 text-base md:text-lg leading-relaxed">{latest.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {songs.filter(s => s.albumId === 'problem' && s.hit).map(s => <button key={s.title} onClick={() => setSelected(s)} className="px-3 py-2 min-h-[44px] border border-white/15 hover:border-[#E3D3A3] text-white/80 hover:text-white text-sm font-semibold transition-colors">
                ▶ {s.title}
              </button>)}
          </div>
          <div className="mt-8 grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
            {services.map(s => <a key={s.id} href={s.search("I'm the Problem Morgan Wallen album")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-3 min-h-[44px] text-sm font-bold transition-opacity hover:opacity-90" style={{
            backgroundColor: s.color,
            color: s.textColor
          }}>
                <BrandLogo brand={s.id} className="w-6 h-6" /> {s.name}
              </a>)}
          </div>
        </div>
      </section>

      {/* ============ POPULAR SONGS ============ */}
      <section className="bg-[#0d1a1b] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-2 md:gap-6">
            <SectionTitle eyebrow="Press play" title="The" accent="Hits" align="left" text="Tap a song to open it in Spotify, Apple Music, Amazon Music or YouTube Music." />
            <Link to="/catalog" className="shrink-0 inline-flex items-center gap-2 text-[#E3D3A3] font-bold uppercase tracking-wider text-sm hover:underline min-h-[44px] -mt-6 md:mt-0 mb-4 md:mb-12">
              Search all songs <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
            {hits.map((song, i) => <li key={song.title}>
                <button onClick={() => setSelected(song)} className="group w-full flex items-center gap-3 sm:gap-4 py-4 border-b border-white/10 text-left">
                  <span className="font-display text-2xl md:text-3xl font-black text-white/20 group-hover:text-[#C74545] w-9 sm:w-10 shrink-0 transition-colors">{String(i + 1).padStart(2, '0')}</span>
                  <img src={albumById(song.albumId).image} alt="" loading="lazy" className="w-12 h-12 object-cover object-top shrink-0" />
                  <span className="flex-1 min-w-0">
                    <span className="block text-white font-bold leading-snug group-hover:text-[#E3D3A3] transition-colors">{song.title}</span>
                    <span className="block text-white/45 text-xs mt-0.5">{song.featuring ? `feat. ${song.featuring} · ` : ''}{albumById(song.albumId).title}</span>
                  </span>
                  <span className="w-10 h-10 rounded-full border border-white/20 group-hover:bg-[#E3D3A3] group-hover:border-[#E3D3A3] flex items-center justify-center shrink-0 transition-colors">
                    <PlayIcon className="w-4 h-4 text-white group-hover:text-[#081112] fill-current ml-0.5" />
                  </span>
                </button>
              </li>)}
          </ol>
        </div>
      </section>

      {/* ============ VIDEOS ============ */}
      <VideoSection />

      {/* ============ DISCOGRAPHY ============ */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <SectionTitle eyebrow="Discography" title="Four albums." accent="Zero skips." />
        <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-px-4 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-4 md:overflow-visible">
          {albums.filter(a => a.id !== 'collabs').map(a => <Link key={a.id} to="/music" className="group snap-start shrink-0 w-[70%] sm:w-[45%] md:w-auto">
              <div className="relative aspect-square overflow-hidden">
                <img src={a.image} alt="" loading="lazy" className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <span className="absolute bottom-3 left-3 bg-[#E3D3A3] text-[#081112] text-[11px] font-black uppercase px-2 py-1">{a.highlight}</span>
              </div>
              <h3 className="mt-3 text-white font-black uppercase leading-tight group-hover:text-[#E3D3A3] transition-colors">{a.title}</h3>
              <p className="text-white/45 text-sm">{a.year}</p>
            </Link>)}
        </div>
        <div className="text-center mt-10">
          <Link to="/music" className="inline-flex items-center gap-2 border-2 border-[#E3D3A3] text-[#E3D3A3] hover:bg-[#E3D3A3]/10 font-black uppercase tracking-[0.15em] px-8 py-4 transition-colors">
            <DiscIcon className="w-4 h-4" /> Explore the music
          </Link>
        </div>
      </section>

      {/* ============ ABOUT TEASER ============ */}
      <section className="relative overflow-hidden bg-[#141819] border-y border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2">
          <div className="relative min-h-[22rem] lg:min-h-full">
            <img src={photos.connecticut2018.src} alt={photos.connecticut2018.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover object-top" />
            <div className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-transparent via-transparent to-[#141819]" />
          </div>
          <div className="px-4 md:px-10 lg:px-14 py-14 md:py-20">
            <p className="text-[#C74545] text-xs md:text-sm font-bold uppercase tracking-[0.25em] mb-3">The story</p>
            <h2 className="text-4xl md:text-6xl font-black text-white uppercase leading-[0.95]">Small town. <span className="text-[#E3D3A3]">Big sound.</span></h2>
            <p className="mt-6 text-white/70 text-base md:text-lg leading-relaxed">
              Born May 13, 1993, in Sneedville, Tennessee, Morgan played baseball at Gibbs High School before music
              took over. After season 6 of The Voice in 2014, he signed with Big Loud Records in 2016, and his 2018
              debut If I Know Me set a chart record that still stands.
            </p>
            <ul className="mt-8 space-y-3">
              {[['2014', 'The Voice, season 6'], ['2018', '"Whiskey Glasses" breaks through'], ['2023', '"Last Night" tops the Hot 100 for 16 weeks'], ['2025', "I'm the Problem: biggest album week of the year"]].map(([y, t]) => <li key={y} className="flex items-baseline gap-4 border-b border-white/10 pb-3">
                  <span className="font-display text-[#E3D3A3] font-black text-xl w-14 shrink-0">{y}</span>
                  <span className="text-white/80">{t}</span>
                </li>)}
            </ul>
            <Link to="/about" className="mt-6 min-h-[44px] inline-flex items-center gap-2 text-[#E3D3A3] font-bold uppercase tracking-wider hover:underline">
              Read the full story <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ GIVING BACK ============ */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <SectionTitle eyebrow="Morgan Wallen Foundation" title="Giving" accent="back" text="Since 2021 the foundation has built ballfields, bought instruments for school bands and sent relief when disaster hits. Three dollars from every ticket goes to it." />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {foundationFacts.map(f => <div key={f.label} className="border border-white/10 p-4 sm:p-5 text-center">
              <p className="font-display text-3xl md:text-4xl font-black text-[#E3D3A3]">{f.value}</p>
              <p className="text-white/55 text-xs uppercase tracking-wider mt-1">{f.label}</p>
            </div>)}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {giftHighlights.map(g => <a key={g.recipient} href={g.source} target="_blank" rel="noopener noreferrer" className="group bg-[#0d1a1b] border border-white/10 hover:border-[#E3D3A3]/60 p-6 transition-colors">
              <p className="text-[#C74545] text-xs font-bold uppercase tracking-widest">{g.category} · {g.date}</p>
              <p className="font-display text-3xl font-black text-white mt-3">{g.amount}</p>
              <p className="text-white font-bold mt-1">{g.recipient}</p>
              <p className="text-white/60 text-sm mt-2 leading-relaxed">{g.what}</p>
            </a>)}
        </div>
        <div className="text-center mt-10">
          <Link to="/giving/impact" className="inline-flex items-center gap-2 bg-[#E3D3A3] hover:bg-[#D1BE85] text-[#081112] font-black uppercase tracking-[0.15em] px-8 py-4 transition-colors">
            <HeartHandshakeIcon className="w-4 h-4" /> See all {gifts.length} gifts
          </Link>
        </div>
      </section>

      {/* ============ GALLERY ============ */}
      <section className="bg-[#0d1a1b] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24">
          <SectionTitle eyebrow="On stage" title="Live &" accent="loud" />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
            {gallery.map((p, i) => <figure key={p.src} className={`relative overflow-hidden group ${i === 0 ? 'row-span-2 md:row-span-1' : i === gallery.length - 1 ? 'col-span-2 md:col-span-1' : ''}`}>
                <img src={p.src} alt={p.alt} loading="lazy" className={`w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105 ${i === 0 ? 'md:aspect-square' : i === gallery.length - 1 ? 'aspect-[2/1] md:aspect-square' : 'aspect-square'}`} />
                <figcaption className="hidden md:block absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/90 to-transparent text-white/80 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                  {p.alt} · {p.author} ({p.license})
                </figcaption>
              </figure>)}
          </div>
          <p className="text-white/30 text-xs text-center mt-4"><Link to="/credits" className="underline hover:text-white">Photo credits</Link> · Wikimedia Commons</p>
        </div>
      </section>

      {/* ============ SAND IN MY BOOTS ============ */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#2B4FA8] via-[#8F3B6E] to-[#F7B544]" />
        <div className="absolute inset-0 bg-[#081112]/40" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24 text-center">
          <SunIcon className="w-10 h-10 text-[#F7D9A0] mx-auto mb-4" />
          <p className="text-white/90 text-xs md:text-sm font-bold uppercase tracking-[0.25em]">May 21–23, 2027 · Gulf Shores, Alabama</p>
          <h2 className="font-script text-6xl sm:text-7xl md:text-8xl text-white mt-3 leading-none">Sand In My Boots</h2>
          <p className="mt-6 text-white/85 max-w-2xl mx-auto text-base md:text-lg">
            The beach festival named after his hit returns with Morgan headlining, alongside Kings of Leon, Ella
            Langley, Kygo, Nelly, Koe Wetzel and more.
          </p>
        </div>
      </section>

      {/* ============ SAFETY ============ */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <div className="border border-[#C74545]/40 bg-[#C74545]/10 p-6 md:p-10 grid grid-cols-1 md:grid-cols-[auto,1fr] gap-6 items-start">
          <ShieldCheckIcon className="w-12 h-12 text-[#C74545]" />
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-white uppercase">Stay scam-safe</h2>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {safety.map(t => <li key={t} className="flex gap-2 text-white/75 text-sm md:text-base"><StarIcon className="w-4 h-4 text-[#E3D3A3] shrink-0 mt-1" />{t}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* ============ LISTEN EVERYWHERE ============ */}
      <section className="bg-[#E3D3A3] text-[#081112]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
          <h2 className="text-3xl md:text-4xl font-black uppercase">Listen everywhere</h2>
          <div className="grid grid-cols-2 sm:flex gap-2 w-full sm:w-auto">
            {services.map(s => <a key={s.id} href={s.artist} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2.5 px-3 sm:px-5 py-3 min-h-[56px] bg-[#081112] text-white font-bold text-sm hover:bg-[#16292b] transition-colors">
                <BrandLogo brand={s.id} color={s.color} className="w-7 h-7" /> {s.name}
              </a>)}
          </div>
        </div>
      </section>

      {selected && <ListenModal song={selected} preferred={preferred} onPreferredChange={choose} onClose={() => setSelected(null)} />}
      <SiteFooter />
    </div>;
}
