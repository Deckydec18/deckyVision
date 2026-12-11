'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { HiChevronDown } from 'react-icons/hi2';
import VideoBackground from './VideoBackground';
import siteConfig from '@/data/site-config';

export default function Hero() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);

    const timer = setTimeout(() => setIsLoaded(true), 100);

    return () => {
      mediaQuery.removeEventListener('change', handler);
      clearTimeout(timer);
    };
  }, []);

  const animate = !prefersReducedMotion;
  const revealed = !animate || isLoaded;

  return (
    <section className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden">
      <VideoBackground
        src={siteConfig.heroVideoUrl}
        poster={siteConfig.heroPosterUrl}
        overlayOpacity={0.6}
      >
        <div className="flex flex-col items-center justify-center h-full px-4 text-center">
          <div
            className={`max-w-4xl mx-auto space-y-6 ${
              animate ? 'transition-all duration-700 ease-out' : ''
            } ${revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white tracking-wide leading-[0.95]">
              <span className="block">SEE THE</span>
              <span className="block text-gold">WORLD</span>
              <span className="block">FROM ABOVE</span>
            </h1>

            <p className="text-white/75 text-base sm:text-lg max-w-xl mx-auto leading-relaxed font-light">
              Cinematic aerial photography and video, captured across Scotland and beyond.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link href="/gallery" className="btn-primary text-base">
                View My Work
              </Link>
              <Link href="/contact" className="btn-secondary text-base">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </VideoBackground>

      {/* Scroll cue */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 ${
          animate ? 'transition-opacity duration-700 delay-700' : ''
        } ${revealed ? 'opacity-100' : 'opacity-0'}`}
        aria-hidden="true"
      >
        <span className="text-white/60 text-xs tracking-[0.2em] uppercase">Scroll</span>
        <HiChevronDown className="text-gold/60" size={20} />
      </div>
    </section>
  );
}
