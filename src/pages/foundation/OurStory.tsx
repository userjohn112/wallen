import React from 'react';
import { HeartHandshakeIcon, MusicIcon, TrophyIcon } from 'lucide-react';
import { foundationImage, milestones } from '../../data/foundation';

const icons = { music: MusicIcon, sports: TrophyIcon, community: HeartHandshakeIcon };

export function OurStory() {
  return <>
      <section className="max-w-5xl mx-auto px-4 md:px-6 pt-12 md:pt-16 flex flex-col md:flex-row gap-8 md:gap-12 md:items-center">
        <div className="space-y-5 text-white/75 text-base md:text-lg leading-relaxed">
          <p>Baseball gave Morgan teamwork, commitment and drive. Music gave him joy, from singing in church with his sisters to playing the violin. It was not always easy, but his parents made sure their kids had both.</p>
          <p>In 2021 he created the foundation so other young people could have those same chances. It also helps communities in a crisis with supplies, groceries and meals.</p>
          <p>The work began in his hometown of Sneedville, Tennessee, and has spread across the country: repaired ballfields and sports facilities, equipment, music programs and instruments. On the 2022 Dangerous Tour, the foundation supplied 500,000 meals across the tour stops.</p>
        </div>
        <img src={foundationImage('story-5')} alt="Morgan as a boy, singing into a microphone in a shirt and tie" className="w-full max-w-xs mx-auto md:w-72 shrink-0 border-4 border-[#F6EBD0]" />
      </section>

      <section className="max-w-5xl mx-auto px-4 md:px-6 py-14 md:py-20">
        <h2 className="sr-only">Timeline</h2>
        <ol className="relative space-y-10 md:space-y-4 before:absolute before:left-5 md:before:left-1/2 before:top-0 before:bottom-0 before:w-0.5 before:-translate-x-1/2 before:bg-[#E3D3A3]/30">
          {milestones.map((m, i) => {
          const Icon = icons[m.kind];
          const right = i % 2 === 1;
          return <li key={m.year} className={`relative pl-14 md:w-1/2 ${right ? 'md:ml-auto md:pl-10' : 'md:pl-0 md:pr-10'}`}>
                <span className={`absolute left-0 top-0 w-10 h-10 rounded-full flex items-center justify-center ring-4 ring-[#081112] ${right ? 'md:-left-5 bg-[#C74545] text-white' : 'md:left-auto md:-right-5 bg-[#E3D3A3] text-[#081112]'}`}><Icon className="w-5 h-5" /></span>
                <h3 className={`px-4 py-1.5 text-xl font-black ${right ? 'bg-[#C74545] text-white' : 'bg-[#E3D3A3] text-[#081112] md:text-right'}`}>{m.year}</h3>
                <p className={`mt-3 text-white/75 leading-relaxed ${right ? '' : 'md:text-right'}`}>{m.text}</p>
                {m.images && <div className={`mt-4 flex gap-3 ${right ? '' : 'md:justify-end'}`}>
                    {m.images.map(([file, alt]) => <img key={file} src={foundationImage(file)} alt={alt} loading="lazy" className={`min-w-0 h-auto border-4 border-[#F6EBD0] object-cover ${m.images!.length > 1 ? 'w-[calc(50%-0.375rem)] aspect-square' : 'max-w-full max-h-72'}`} />)}
                  </div>}
              </li>;
        })}
        </ol>
      </section>
    </>;
}
