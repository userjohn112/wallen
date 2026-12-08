import React from 'react';
import { SectionTitle } from './SiteChrome';
import { BrandLogo } from './BrandLogo';
import { Video, videoImage, videos, videoUrl, YOUTUBE_CHANNEL } from '../data/videos';

function VideoCard({ video, large = false }: { video: Video; large?: boolean }) {
  return <a href={videoUrl(video.id)} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${video.title} on YouTube`} className="group block min-w-0">
      <div className="relative aspect-video overflow-hidden bg-[#141819] border border-white/10 group-hover:border-[#E3D3A3]/60 transition-colors">
        <img src={videoImage(video.id)} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <span className="absolute inset-0 bg-black/15 group-hover:bg-black/0 transition-colors" />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="relative flex items-center justify-center">
            <span className="absolute w-1/2 h-1/2 bg-white" />
            <BrandLogo brand="YouTube" color="#FF0000" className={`relative drop-shadow-lg transition-transform group-hover:scale-110 ${large ? 'w-14 h-14 md:w-24 md:h-24' : 'w-8 h-8 sm:w-11 sm:h-11 md:w-14 md:h-14'}`} />
          </span>
        </span>
        <span className="absolute right-2 bottom-2 bg-black/80 text-white text-xs font-semibold px-1.5 py-0.5 rounded">{video.length}</span>
      </div>
      <h3 className={`mt-3 text-white font-black uppercase leading-tight group-hover:text-[#E3D3A3] transition-colors ${large ? 'text-2xl md:text-4xl' : 'text-sm sm:text-lg'}`}>{video.title}</h3>
      <p className={`mt-1 text-white/55 ${large ? 'text-sm md:text-base' : 'text-xs sm:text-sm'}`}>{video.kind}</p>
    </a>;
}

// Thumbnails only: every video opens on YouTube.
export function VideoSection() {
  const [main, ...rest] = videos;
  return <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24">
      <SectionTitle eyebrow="Watch" title="Music" accent="videos" text="Tap a video to watch it on Morgan's YouTube channel." />
      <div className="max-w-5xl mx-auto"><VideoCard video={main} large /></div>
      <ul className="mt-8 md:mt-12 grid grid-cols-2 lg:grid-cols-3 gap-x-3 gap-y-6 sm:gap-x-5 md:gap-y-10">
        {rest.map(v => <li key={v.id} className="min-w-0"><VideoCard video={v} /></li>)}
      </ul>
      <div className="text-center mt-10 md:mt-12">
        <a href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto inline-flex items-center justify-center gap-3 border-2 border-[#E3D3A3] text-[#E3D3A3] hover:bg-[#E3D3A3]/10 font-black uppercase tracking-wider px-5 sm:px-8 py-4 transition-colors">
          <BrandLogo brand="YouTube" color="#FF0000" className="w-7 h-7" /> More on YouTube
        </a>
      </div>
    </section>;
}
