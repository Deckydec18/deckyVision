'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { HiXMark, HiMapPin, HiClock, HiPlay } from 'react-icons/hi2';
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
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const isVimeo = isVimeoUrl(clip.videoUrl);
  const vimeoId = isVimeo ? getVimeoId(clip.videoUrl) : null;

  // Listen for play/pause events from Vimeo player
  useEffect(() => {
    if (!isVimeo) return;

    const handleMessage = (event: MessageEvent) => {
      // Only accept messages from Vimeo
      if (!event.origin.includes('vimeo.com')) return;
      try {
        const data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
        if (data.event === 'play') setIsPlaying(true);
        if (data.event === 'pause') setIsPlaying(false);
        if (data.event === 'ended') setIsPlaying(false);
      } catch {
        // ignore non-JSON messages
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [isVimeo]);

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

  // Toggle play/pause via Vimeo postMessage API
  const togglePlayPause = useCallback(() => {
    if (!iframeRef.current) return;
    const method = isPlaying ? 'pause' : 'play';
    iframeRef.current.contentWindow?.postMessage(
      JSON.stringify({ method }),
      'https://player.vimeo.com'
    );
  }, [isPlaying]);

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
            <>
              {/* Vimeo iframe — all native controls stripped */}
              <iframe
                ref={iframeRef}
                src={`https://player.vimeo.com/video/${vimeoId}?api=1&controls=0&title=0&byline=0&portrait=0&badge=0&dnt=1&player_id=0&app_id=58479`}
                className="absolute inset-0 w-full h-full"
                style={{ pointerEvents: 'none' }}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                title={clip.title}
              />

              {/* Custom play/pause click layer */}
              <div
                className="absolute inset-0 z-10 cursor-pointer flex items-center justify-center"
                onClick={togglePlayPause}
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === ' ' || e.key === 'Enter') {
                    e.preventDefault();
                    togglePlayPause();
                  }
                }}
              >
                {/* Play button — visible when paused */}
                <motion.div
                  animate={{
                    opacity: isPlaying ? 0 : 1,
                    scale: isPlaying ? 0.8 : 1,
                  }}
                  transition={{ duration: 0.25 }}
                  className="pointer-events-none"
                >
                  <div className="w-20 h-20 rounded-full bg-gold/90 flex items-center justify-center shadow-2xl shadow-gold/30">
                    <HiPlay className="text-dark-900 text-4xl ml-1" />
                  </div>
                </motion.div>
              </div>
            </>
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
