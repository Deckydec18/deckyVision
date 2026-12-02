'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { HiPlay, HiMapPin, HiClock } from 'react-icons/hi2';
import { Clip } from '@/types';

interface GalleryCardProps {
  clip: Clip;
  galleryId: string;
  onPlay: (clip: Clip) => void;
  index?: number;
}

export default function GalleryCard({ clip, galleryId, onPlay, index = 0 }: GalleryCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleClick = () => onPlay(clip);
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onPlay(clip);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group relative rounded-lg overflow-hidden bg-dark-600 card-hover cursor-pointer"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`Play ${clip.title}`}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden">
        <div className="absolute inset-0 bg-dark-500 animate-pulse" />
        <Image
          src={clip.thumbnail}
          alt={clip.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={`object-cover transition-all duration-700 group-hover:scale-110 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
          unoptimized
        />

        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/40 transition-all duration-500">
          <div className="w-14 h-14 rounded-full bg-gold/90 flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-500 shadow-lg shadow-gold/20">
            <HiPlay className="text-dark-900 text-2xl ml-0.5" />
          </div>
        </div>

        {/* Duration badge - only show for local videos */}
        {!clip.videoUrl.includes('vimeo.com') && clip.duration && clip.duration !== '—' && (
          <div className="absolute top-3 right-3 px-2 py-1 rounded bg-black/60 text-white text-xs font-medium backdrop-blur-sm flex items-center gap-1">
            <HiClock size={12} />
            {clip.duration}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4 space-y-2">
        <h3 className="text-white font-semibold text-sm group-hover:text-gold transition-colors duration-300 line-clamp-2">
          {clip.title}
        </h3>
        <p className="text-white/65 text-xs line-clamp-2">
          {clip.description}
        </p>
        {clip.location && (
          <div className="flex items-center gap-1 text-white/30 text-xs">
            <HiMapPin size={12} />
            <span>{clip.location}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
