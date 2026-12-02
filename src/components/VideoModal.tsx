'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { HiXMark, HiMapPin, HiClock } from 'react-icons/hi2';
import { Clip } from '@/types';

interface VideoModalProps {
  clip: Clip;
  onClose: () => void;
}

function isVimeoUrl(url: string): boolean {
  return url.includes('vimeo.com');
}

function getVimeoId(url: string): string | null {
  const match = url.match(/video\/(\d+)/);
  return match ? match[1] : null;
}

export default function VideoModal({ clip, onClose }: VideoModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const isVimeo = isVimeoUrl(clip.videoUrl);
  const vimeoId = isVimeo ? getVimeoId(clip.videoUrl) : null;

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <motion.div
      ref={overlayRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="relative w-full max-w-5xl bg-dark-700 rounded-lg overflow-hidden shadow-2xl"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 text-white/80 hover:text-white hover:bg-black/70 transition-all backdrop-blur-sm"
          aria-label="Close"
        >
          <HiXMark size={20} />
        </button>

        {/* Video player */}
        <div className="relative aspect-video bg-black">
          {isVimeo && vimeoId ? (
            <iframe
              src={`https://player.vimeo.com/video/${vimeoId}?badge=0&autopause=0&player_id=0&app_id=58479`}
              className="absolute inset-0 w-full h-full"
              allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              title={clip.title}
            />
          ) : (
            <video
              src={clip.videoUrl}
              controls
              autoPlay
              className="w-full h-full object-contain"
              poster={clip.thumbnail}
            >
              Your browser does not support the video tag.
            </video>
          )}
        </div>

        {/* Clip info */}
        <div className="p-6 space-y-3">
          <h2 className="text-white font-display text-2xl tracking-wider">
            {clip.title}
          </h2>
          <p className="text-white/70 text-sm leading-relaxed">
            {clip.description}
          </p>
          <div className="flex items-center gap-4 pt-1">
            {clip.location && (
              <span className="flex items-center gap-1.5 text-white/60 text-xs">
                <HiMapPin size={14} className="text-gold" />
                {clip.location}
              </span>
            )}
            {clip.duration && clip.duration !== '—' && (
              <span className="flex items-center gap-1.5 text-white/60 text-xs">
                <HiClock size={14} className="text-gold" />
                {clip.duration}
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
