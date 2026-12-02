'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { HiChevronDown } from 'react-icons/hi2';
import VideoBackground from './VideoBackground';
import siteConfig from '@/data/site-config';

export default function Hero() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  };

  // If user prefers reduced motion, render without animations
  if (prefersReducedMotion) {
    return (
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        <VideoBackground
          src={siteConfig.heroVideoUrl}
          poster={siteConfig.heroPosterUrl}
          overlayOpacity={0.6}
        >
          <div className="flex flex-col items-center justify-center h-full px-4 text-center max-w-4xl mx-auto space-y-6">
            <div className="flex justify-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/30 bg-gold/5 text-gold text-xs sm:text-sm font-medium tracking-wider uppercase">
                DJI Mini 4K Aerial Cinematography
              </span>
            </div>
            <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white tracking-wider leading-[0.9]">
              <span className="block">SEE THE</span>
              <span className="block text-gradient-gold">WORLD</span>
              <span className="block">FROM ABOVE</span>
            </h1>
            <p className="text-white/70 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light">
              Aspiring drone photographer building my portfolio and gaining experience.
              Capturing breathtaking perspectives at affordable rates for landscapes, small businesses, and private sessions.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/gallery" className="btn-primary text-base">
                View My Work
              </Link>
              <Link href="/contact" className="btn-secondary text-base">
                Hire Me
              </Link>
            </div>
          </div>
        </VideoBackground>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
          <span className="text-white/60 text-xs tracking-[0.3em] uppercase">Scroll</span>
          <HiChevronDown className="text-gold/50" size={20} />
        </div>
        <div className="absolute top-24 left-8 w-px h-20 bg-gradient-to-b from-gold/30 to-transparent z-20 hidden lg:block" />
        <div className="absolute top-24 right-8 w-px h-20 bg-gradient-to-b from-gold/30 to-transparent z-20 hidden lg:block" />
      </section>
    );
  }

  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <VideoBackground
        src={siteConfig.heroVideoUrl}
        poster={siteConfig.heroPosterUrl}
        overlayOpacity={0.6}
      >
        {/* Hero Content */}
        <div className="flex flex-col items-center justify-center h-full px-4 text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto space-y-6"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="flex justify-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/30 bg-gold/5 text-gold text-xs sm:text-sm font-medium tracking-wider uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                DJI Mini 4K Aerial Cinematography
              </span>
            </motion.div>

            {/* Main Title */}
            <motion.h1
              variants={itemVariants}
              className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white tracking-wider leading-[0.9]"
            >
              <span className="block">SEE THE</span>
              <span className="block text-gradient-gold">WORLD</span>
              <span className="block">FROM ABOVE</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="text-white/70 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light"
            >
              Aspiring drone photographer building my portfolio and gaining experience.
              Capturing breathtaking perspectives at affordable rates for landscapes, small businesses, and private sessions.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <Link href="/gallery" className="btn-primary text-base">
                View My Work
              </Link>
              <Link href="/contact" className="btn-secondary text-base">
                Hire Me
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </VideoBackground>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-white/60 text-xs tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <HiChevronDown className="text-gold/50" size={20} />
        </motion.div>
      </motion.div>

      {/* Corner accents */}
      <div className="absolute top-24 left-8 w-px h-20 bg-gradient-to-b from-gold/30 to-transparent z-20 hidden lg:block" />
      <div className="absolute top-24 right-8 w-px h-20 bg-gradient-to-b from-gold/30 to-transparent z-20 hidden lg:block" />
    </section>
  );
}
