import React, { useEffect } from 'react';
import { XIcon, ExternalLinkIcon, CheckIcon } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { Song, ServiceId, albumById, services, serviceById, songQuery } from '../data/music';

type Props = {
  song: Song;
  preferred: ServiceId;
  onPreferredChange: (id: ServiceId) => void;
  onClose: () => void;
};

// Lets the fan open a song in the streaming service they use. Their pick is remembered.
export function ListenModal({ song, preferred, onPreferredChange, onClose }: Props) {
  const album = albumById(song.albumId);
  const main = serviceById(preferred);
  const query = songQuery(song);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);
  return <div className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label={`Listen to ${song.title}`}>
      <div className="w-full sm:max-w-md bg-[#0d1a1b] border border-[#E3D3A3]/30 rounded-t-3xl sm:rounded-3xl max-h-[92vh] supports-[height:1dvh]:max-h-[92dvh] overflow-y-auto overscroll-contain" onClick={e => e.stopPropagation()}>
        <div className="relative h-36 sm:h-44">
          <img src={album.image} alt="" className="absolute inset-0 w-full h-full object-cover object-top" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1a1b] via-[#0d1a1b]/60 to-transparent" />
          <button onClick={onClose} className="absolute top-3 right-3 w-11 h-11 rounded-full bg-black/60 text-white flex items-center justify-center" aria-label="Close">
            <XIcon className="w-5 h-5" />
          </button>
        </div>
        <div className="px-5 sm:px-6 pb-6 -mt-8 relative">
          <p className="text-[#E3D3A3] text-xs font-bold uppercase tracking-widest">{album.title} · {song.year}</p>
          <h3 className="text-2xl sm:text-3xl font-black text-white mt-1 break-words">{song.title}</h3>
          {song.featuring && <p className="text-white/60 text-sm mt-1">feat. {song.featuring}</p>}

          <a href={main.search(query)} target="_blank" rel="noopener noreferrer" className="mt-6 flex items-center justify-center gap-2 w-full font-bold py-4 rounded-full text-base transition-transform hover:scale-[1.02]" style={{
          backgroundColor: main.color,
          color: main.textColor
        }}>
            <BrandLogo brand={main.id} className="w-6 h-6" /> Play on {main.name}
            <ExternalLinkIcon className="w-4 h-4" />
          </a>

          <p className="text-white/50 text-xs uppercase tracking-widest mt-6 mb-3">Or choose your app</p>
          <div className="grid grid-cols-1 min-[320px]:grid-cols-2 gap-2">
            {services.map(s => <a key={s.id} href={s.search(query)} target="_blank" rel="noopener noreferrer" onClick={() => onPreferredChange(s.id)} className={`flex items-center justify-between gap-1.5 min-h-[48px] px-3 sm:px-4 py-2 rounded-xl border text-sm font-semibold transition-colors ${s.id === preferred ? 'border-[#E3D3A3] bg-[#E3D3A3]/10 text-white' : 'border-white/15 text-white/80 hover:border-white/40'}`}>
                <span className="flex items-center gap-2 min-w-0">
                  <BrandLogo brand={s.id} color={s.color} className="w-6 h-6" />
                  <span className="leading-tight">{s.name}</span>
                </span>
                {s.id === preferred && <CheckIcon className="w-4 h-4 text-[#E3D3A3] shrink-0" />}
              </a>)}
          </div>
          <p className="text-white/35 text-[11px] mt-4 leading-relaxed">
            Opens a search for this song in the app you pick. We remember your choice on this device.
          </p>
        </div>
      </div>
    </div>;
}
