import React, { useEffect, useState } from 'react';
import { DiscIcon, PlayCircleIcon, MusicIcon, XIcon, TrophyIcon, ClockIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader, SiteFooter } from '../components/SiteChrome';
import { BrandLogo } from '../components/BrandLogo';
import { albums as sharedAlbums, songs, services } from '../data/music';
type Album = (typeof sharedAlbums)[number] & { tracks: string[] };
const albums: Album[] = sharedAlbums.filter(a => a.id !== 'collabs').map(a => ({
  ...a,
  tracks: songs.filter(s => s.albumId === a.id && s.hit).map(s => s.featuring ? `${s.title} (feat. ${s.featuring})` : s.title)
}));
const hot100Number1s = [{
  title: 'Last Night',
  year: 2023
}, {
  title: 'I Had Some Help (with Post Malone)',
  year: 2024
}, {
  title: 'Love Somebody',
  year: 2024
}, {
  title: 'What I Want (feat. Tate McRae)',
  year: 2025
}];
const timeline = [{
  year: '1993',
  text: 'Born Morgan Cole Wallen on May 13 in Sneedville, Tennessee.'
}, {
  year: '2014',
  text: 'Competes on season 6 of The Voice.'
}, {
  year: '2016',
  text: 'Signs with Big Loud Records in Nashville.'
}, {
  year: '2018',
  text: 'Releases debut album If I Know Me. "Whiskey Glasses" becomes a breakout hit.'
}, {
  year: '2021',
  text: 'Dangerous: The Double Album debuts at No. 1 on the Billboard 200.'
}, {
  year: '2023',
  text: 'One Thing at a Time and "Last Night" dominate the charts all year.'
}, {
  year: '2025',
  text: "I'm the Problem posts the biggest album week of the year."
}, {
  year: '2026',
  text: 'Still The Problem Tour sells out 23 stadium shows. Reaches 23 Country Airplay No. 1s.'
}, {
  year: '2027',
  text: 'Last Time I Checked Tour heads to seven stadiums this summer.'
}];
export function Music() {
  const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null);
  useEffect(() => {
    if (!selectedAlbum) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSelectedAlbum(null);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selectedAlbum]);
  return <div className="min-h-screen w-full bg-gradient-to-b from-[#081112] via-[#0d1a1b] to-[#081112]">
      <PageHeader />

      <section className="relative py-10 md:py-16 px-4 md:px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-[#E3D3A3]/20 border border-[#E3D3A3]/40 rounded-full px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
            <MusicIcon className="w-3 h-3 md:w-4 md:h-4 text-[#E3D3A3]" />
            <span className="text-[#E3D3A3] text-xs md:text-sm font-semibold uppercase tracking-wider">Discography</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-3 md:mb-4">
            THE <span className="text-[#E3D3A3]">MUSIC</span>
          </h1>
          <p className="text-white/70 text-sm md:text-base lg:text-lg max-w-2xl mx-auto mb-6 md:mb-8 px-4">
            Four studio albums, 23 Country Airplay No. 1s and four Hot 100 chart-toppers since his 2018 debut.
          </p>
          <div className="grid grid-cols-3 sm:flex sm:justify-center gap-3 sm:gap-8 lg:gap-16">
            {[['4', 'Studio Albums'], ['23', 'Country Airplay #1s'], ['4', 'Hot 100 #1s']].map(([value, label]) => <div key={label} className="text-center">
                <div className="text-2xl md:text-3xl lg:text-4xl font-black text-[#E3D3A3]">{value}</div>
                <div className="text-white/60 text-xs md:text-sm uppercase tracking-wider">{label}</div>
              </div>)}
          </div>
        </div>
      </section>

      <section className="px-4 md:px-6 pb-12 md:pb-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-lg md:text-2xl font-bold text-white mb-6 md:mb-8 flex items-center gap-2">
            <DiscIcon className="w-4 h-4 md:w-5 md:h-5 text-[#E3D3A3]" />
            Studio Albums
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {albums.map(album => <button key={album.id} onClick={() => setSelectedAlbum(album)} className="group text-left flex flex-col justify-start">
                <div className="relative w-full aspect-square rounded-lg md:rounded-xl overflow-hidden mb-2 md:mb-4">
                  <img src={album.image} alt={album.title} className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <PlayCircleIcon className="w-10 h-10 md:w-16 md:h-16 text-white" />
                  </div>
                  <div className="absolute bottom-2 left-2 bg-[#E3D3A3] text-[#0d1a1b] text-[11px] md:text-xs font-bold px-1.5 md:px-2 py-0.5 md:py-1 rounded">
                    {album.highlight}
                  </div>
                </div>
                <h3 className="text-white font-bold text-sm md:text-lg mb-0.5 md:mb-1 group-hover:text-[#E3D3A3] transition-colors leading-snug">{album.title}</h3>
                <p className="text-white/50 text-xs md:text-sm">{album.year}</p>
              </button>)}
          </div>
        </div>
      </section>

      <section className="px-4 md:px-6 pb-12 md:pb-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          <div className="bg-white/5 rounded-2xl p-5 md:p-8 border border-white/10">
            <h2 className="text-lg md:text-2xl font-bold text-white mb-5 flex items-center gap-2">
              <TrophyIcon className="w-4 h-4 md:w-5 md:h-5 text-[#E3D3A3]" />
              Hot 100 No. 1s
            </h2>
            <ol className="space-y-3">
              {hot100Number1s.map((song, i) => <li key={song.title} className="flex items-center gap-4">
                  <span className="w-8 h-8 rounded-full bg-[#E3D3A3]/20 text-[#E3D3A3] font-black text-sm flex items-center justify-center flex-shrink-0">{i + 1}</span>
                  <span className="text-white font-semibold text-sm md:text-base flex-1">{song.title}</span>
                  <span className="text-white/40 text-xs md:text-sm">{song.year}</span>
                </li>)}
            </ol>
          </div>

          <div className="bg-white/5 rounded-2xl p-5 md:p-8 border border-white/10">
            <h2 className="text-lg md:text-2xl font-bold text-white mb-5 flex items-center gap-2">
              <ClockIcon className="w-4 h-4 md:w-5 md:h-5 text-[#E3D3A3]" />
              The Story So Far
            </h2>
            <ol className="relative border-l border-[#E3D3A3]/30 ml-2 space-y-4">
              {timeline.map(item => <li key={item.year} className="pl-5 relative">
                  <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#E3D3A3]" />
                  <p className="text-[#E3D3A3] font-bold text-xs md:text-sm">{item.year}</p>
                  <p className="text-white/70 text-sm">{item.text}</p>
                </li>)}
            </ol>
          </div>
        </div>
      </section>

      {selectedAlbum && <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={() => setSelectedAlbum(null)} role="dialog" aria-modal="true" aria-label={selectedAlbum.title}>
          <div className="bg-[#0d1a1b] border border-[#E3D3A3]/30 w-full sm:max-w-2xl rounded-t-2xl sm:rounded-2xl max-h-[90vh] supports-[height:1dvh]:max-h-[90dvh] overflow-y-auto overscroll-contain" onClick={e => e.stopPropagation()}>
            <div className="px-4 md:px-6 lg:px-8 pb-6 lg:pb-8">
              <div className="sticky top-0 z-10 bg-[#0d1a1b] flex justify-between items-start gap-3 py-4 md:py-6">
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl md:text-2xl lg:text-3xl font-black text-white mb-1 md:mb-2">{selectedAlbum.title}</h3>
                  <p className="text-[#E3D3A3] font-semibold text-sm md:text-base">Released {selectedAlbum.released}</p>
                </div>
                <button onClick={() => setSelectedAlbum(null)} className="text-white/50 hover:text-white p-2.5 -mr-2 shrink-0" aria-label="Close">
                  <XIcon className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
                <div className="w-full sm:w-48 flex-shrink-0">
                  <img src={selectedAlbum.image} alt={selectedAlbum.title} className="w-full aspect-video sm:aspect-square rounded-xl object-cover object-top" />
                  <span className="inline-block mt-3 bg-[#E3D3A3]/20 text-[#E3D3A3] text-xs md:text-sm font-semibold px-3 py-1 rounded-full">{selectedAlbum.highlight}</span>
                </div>
                <div className="flex-1">
                  <p className="text-white/70 text-sm md:text-base mb-4 md:mb-6">{selectedAlbum.description}</p>
                  <div className="mb-4 md:mb-6">
                    <h4 className="text-white font-semibold mb-2 md:mb-3 text-sm md:text-base">Hit Singles</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedAlbum.tracks.map(track => <span key={track} className="bg-white/10 text-white/80 text-xs md:text-sm px-2 md:px-3 py-1 rounded-full">{track}</span>)}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 min-[320px]:grid-cols-2 gap-2">
                    {services.map(sv => <a key={sv.id} href={sv.search(`${selectedAlbum.title} Morgan Wallen album`)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 font-semibold py-2.5 px-3 text-sm leading-tight min-h-[44px] hover:opacity-90" style={{ backgroundColor: sv.color, color: sv.textColor }}>
                        <BrandLogo brand={sv.id} className="w-6 h-6" /> {sv.name}
                      </a>)}
                  </div>
                  <Link to="/catalog" className="mt-3 flex items-center justify-center min-h-[44px] text-center text-[#E3D3A3] text-sm font-semibold hover:underline">Search every song in the catalog →</Link>
                </div>
              </div>
            </div>
          </div>
        </div>}

      <SiteFooter />
    </div>;
}
