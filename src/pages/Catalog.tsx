import React, { useMemo, useState } from 'react';
import { SearchIcon, PlayIcon, XIcon, StarIcon } from 'lucide-react';
import { Navbar, SiteFooter } from '../components/SiteChrome';
import { ListenModal } from '../components/ListenModal';
import { BrandLogo } from '../components/BrandLogo';
import { Song, ServiceId, albums, albumById, songs, services, getPreferredService, setPreferredService } from '../data/music';
import { photos } from '../data/photos';

type SortKey = 'newest' | 'oldest' | 'az';
export function Catalog() {
  const [query, setQuery] = useState('');
  const [albumFilter, setAlbumFilter] = useState<string>('all');
  const [hitsOnly, setHitsOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>('newest');
  const [selected, setSelected] = useState<Song | null>(null);
  const [preferred, setPreferred] = useState<ServiceId>(() => getPreferredService());
  const choose = (id: ServiceId) => {
    setPreferred(id);
    setPreferredService(id);
  };
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = songs.filter(s => {
      if (albumFilter !== 'all' && s.albumId !== albumFilter) return false;
      if (hitsOnly && !s.hit) return false;
      if (!q) return true;
      return [s.title, s.featuring ?? '', albumById(s.albumId).title].some(field => field.toLowerCase().includes(q));
    });
    return [...list].sort((a, b) => sort === 'az' ? a.title.localeCompare(b.title) : sort === 'newest' ? b.year - a.year : a.year - b.year);
  }, [query, albumFilter, hitsOnly, sort]);
  const chip = (id: string, label: string) => <button key={id} onClick={() => setAlbumFilter(id)} className={`shrink-0 px-4 py-2 min-h-[44px] rounded-full text-xs sm:text-sm font-semibold border transition-colors ${albumFilter === id ? 'bg-[#E3D3A3] border-[#E3D3A3] text-[#081112]' : 'border-white/15 text-white/75 hover:border-white/40'}`}>
      {label}
    </button>;
  return <div className="min-h-screen w-full bg-[#081112]">
      <Navbar />

      <section className="relative overflow-hidden">
        <img src={photos.dubuque2019.src} alt="" className="absolute inset-0 w-full h-full object-cover object-center opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#081112]/70 via-[#081112]/85 to-[#081112]" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 pt-12 md:pt-20 pb-10 md:pb-14">
          <p className="text-[#E3D3A3] text-xs md:text-sm font-bold uppercase tracking-[0.25em] mb-3">Song Catalog</p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white uppercase leading-none">
            Find a song. <span className="block text-[#E3D3A3]">Press play.</span>
          </h1>
          <p className="mt-5 text-white/70 text-sm sm:text-base md:text-lg max-w-2xl">
            Search {songs.length} fan-favorite tracks across every album. Tap a song to open it in Spotify,
            Apple Music, Amazon Music or YouTube Music.
          </p>

          <div className="mt-8 relative max-w-2xl">
            <SearchIcon className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search songs or artists" aria-label="Search songs" className="w-full bg-white/10 border border-white/20 focus:border-[#E3D3A3] rounded-full pl-14 pr-12 py-4 text-white placeholder-white/40 text-base outline-none transition-colors" />
            {query && <button onClick={() => setQuery('')} className="absolute right-2 top-1/2 -translate-y-1/2 p-3 text-white/50 hover:text-white" aria-label="Clear search">
                <XIcon className="w-5 h-5" />
              </button>}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-16 md:pb-24">
        {/* Preferred app */}
        <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4 bg-white/5 border border-white/10 rounded-2xl p-4 mb-6">
          <p className="text-white/70 text-sm font-semibold shrink-0">I listen on:</p>
          <div className="grid grid-cols-1 min-[320px]:grid-cols-2 sm:flex sm:flex-wrap gap-2">
            {services.map(s => <button key={s.id} onClick={() => choose(s.id)} className={`flex items-center gap-2 px-3 sm:px-4 py-2 min-h-[44px] rounded-full text-left leading-tight text-sm font-semibold border transition-colors ${preferred === s.id ? 'border-[#E3D3A3] bg-[#E3D3A3]/15 text-white' : 'border-white/15 text-white/70 hover:border-white/40'}`}>
                <BrandLogo brand={s.id} color={s.color} className="w-6 h-6" />
                {s.name}
              </button>)}
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:flex-wrap no-scrollbar">
          {chip('all', 'All albums')}
          {albums.map(a => chip(a.id, a.id === 'collabs' ? 'Collabs' : a.title))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 mt-4 mb-6">
          <label className="flex items-center gap-2 min-h-[44px] pr-2 text-sm text-white/75 cursor-pointer select-none">
            <input type="checkbox" checked={hitsOnly} onChange={e => setHitsOnly(e.target.checked)} className="w-5 h-5 accent-[#E3D3A3]" />
            Hits only
          </label>
          <div className="flex items-center gap-3">
            <span className="text-white/50 text-sm">{results.length} song{results.length === 1 ? '' : 's'}</span>
            <select value={sort} onChange={e => setSort(e.target.value as SortKey)} aria-label="Sort songs" className="bg-white/10 border border-white/20 rounded-full px-4 py-2 min-h-[44px] text-base sm:text-sm text-white outline-none focus:border-[#E3D3A3]">
              <option value="newest" className="bg-[#0d1a1b]">Newest first</option>
              <option value="oldest" className="bg-[#0d1a1b]">Oldest first</option>
              <option value="az" className="bg-[#0d1a1b]">A to Z</option>
            </select>
          </div>
        </div>

        {/* Results */}
        <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2 md:gap-3">
          {results.map(song => {
          const album = albumById(song.albumId);
          return <li key={`${song.albumId}-${song.title}`}>
                <button onClick={() => setSelected(song)} className="group w-full flex items-center gap-3 sm:gap-4 bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 hover:border-[#E3D3A3]/50 rounded-2xl p-3 text-left transition-colors">
                  <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden shrink-0">
                    <img src={album.image} alt="" loading="lazy" className="w-full h-full object-cover object-top" />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 flex items-center justify-center transition-colors">
                      <span className="w-8 h-8 rounded-full bg-[#E3D3A3] flex items-center justify-center">
                        <PlayIcon className="w-4 h-4 text-[#081112] fill-current ml-0.5" />
                      </span>
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-white font-bold text-sm sm:text-base leading-snug">
                      {song.title}
                      {song.hit && <StarIcon className="inline-block align-[-1px] ml-1.5 w-3.5 h-3.5 text-[#E3D3A3] fill-current shrink-0" aria-label="Hit" />}
                    </p>
                    <p className="text-white/50 text-xs sm:text-sm mt-0.5">
                      {song.featuring ? `feat. ${song.featuring} · ` : ''}{album.title}
                    </p>
                  </div>
                  <span className="text-white/35 text-xs shrink-0">{song.year}</span>
                </button>
              </li>;
        })}
        </ul>

        {results.length === 0 && <div className="text-center py-16">
            <p className="text-white text-lg font-bold">No songs match "{query}"</p>
            <p className="text-white/50 text-sm mt-2">Try another title, or search the full catalog on your app:</p>
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {services.map(s => <a key={s.id} href={s.search(`${query} Morgan Wallen`)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-full border border-white/20 text-sm text-white/80 hover:border-[#E3D3A3]">
                  <BrandLogo brand={s.id} color={s.color} className="w-6 h-6" /> {s.name}
                </a>)}
            </div>
          </div>}

        <p className="text-white/35 text-xs mt-8">
          A selection of popular tracks. Each album's full track list is on the streaming services.
        </p>
      </section>

      {selected && <ListenModal song={selected} preferred={preferred} onPreferredChange={choose} onClose={() => setSelected(null)} />}
      <SiteFooter />
    </div>;
}
