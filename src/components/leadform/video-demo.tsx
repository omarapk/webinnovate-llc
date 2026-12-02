'use client';

import { Play } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

import { Reveal, RevealGroup } from '@/components/reveal';
import { leadform } from '@/data/leadform';

import { SectionHeading } from './section-heading';

/** Product tour. The file is only requested once the visitor presses play. */
export function VideoDemo() {
  const { video } = leadform;
  const [playing, setPlaying] = useState(false);

  return (
    <section id="demo" className="scroll-mt-24 bg-lf-smoke py-20 lg:py-28">
      <div className="lf-container">
        <SectionHeading eyebrow={video.eyebrow} title={video.title} subtitle={video.text} />

        <RevealGroup className="mx-auto mt-12 max-w-5xl lg:mt-16">
          <Reveal className="rounded-[30px] bg-[linear-gradient(135deg,var(--color-lf-pink),rgba(124,58,237,0.35)_40%,rgba(124,58,237,0.2)_60%,var(--color-lf-violet))] p-[2px] shadow-[0_50px_100px_-40px_rgba(22,11,48,0.7)]">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] bg-lf-night">
              {playing ? (
                <video
                  className="absolute inset-0 size-full"
                  src={video.src}
                  poster={video.poster}
                  controls
                  autoPlay
                  playsInline
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  aria-label={video.play}
                  className="group absolute inset-0 size-full cursor-pointer"
                >
                  <Image
                    src={video.poster}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 1024px, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute inset-0 bg-lf-night/25 transition-colors duration-300 group-hover:bg-lf-night/10" />
                  <span className="absolute start-1/2 top-1/2 inline-flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full lf-bg-gradient text-white shadow-lf-glow transition-transform duration-300 group-hover:scale-110 sm:size-24 rtl:translate-x-1/2">
                    <span className="absolute inset-0 animate-lf-pulse-ring rounded-full border-2 border-white/60" />
                    <Play className="ms-1 size-8 fill-current sm:size-9" />
                  </span>
                  <span className="absolute bottom-4 end-4 rounded-full bg-lf-night/80 px-3 py-1 font-mono text-[12px] text-white backdrop-blur">
                    {video.duration}
                  </span>
                </button>
              )}
            </div>
          </Reveal>
        </RevealGroup>
      </div>
    </section>
  );
}
