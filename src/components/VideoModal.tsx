'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { HiXMark, HiMapPin, HiPlay, HiPause } from 'react-icons/hi2';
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
  const playerRef = useRef<HTMLIFrameElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showControls, setShowControls] = useState(true);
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

  // Hide controls after 3 seconds of inactivity
  useEffect(() => {
    if (!showControls) return;
    
    const timer = setTimeout(() => {
      setShowControls(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [showControls]);

  const togglePlayPause = () => {
    if (!playerRef.current || !vimeoId) return;
    
    // Send message to Vimeo player
    const action = isPlaying ? 'pause' : 'play';
    playerRef.current.contentWindow?.postMessage(
      JSON.stringify({ method: action }),
      '*'
    );
    setIsPlaying(!isPlaying);
  };

  const handleMouseMove = () => {
    setShowControls(true);
  };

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
        onMouseMove={handleMouseMove}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 text-white/80 hover:text-white hover:bg-black/70 transition-all duration-300 backdrop-blur-sm ${
            showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          aria-label="Close"
        >
          <HiXMark size={20} />
        </button>

        {/* Video player */}
        <div 
          className="relative aspect-video bg-black cursor-pointer"
          onClick={togglePlayPause}
        >
          {isVimeo && vimeoId ? (
            <iframe
              ref={playerRef}
              src={`https://player.vimeo.com/video/${vimeoId}?badge=0&autopause=0&player_id=0&app_id=58479&controls=0&quality=1080p&playsinline=0`}
              className="absolute inset-0 w-full h-full pointer-events-none"
              allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              title={clip.title}
            />
          ) : (
            <video
              src={clip.videoUrl}
              controls={false}
              autoPlay={false}
              className="w-full h-full object-contain"
              poster={clip.thumbnail}
              onClick={togglePlayPause}
            >
              Your browser does not support the video tag.
            </video>
          )}

          {/* Custom play/pause overlay */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: showControls && !isPlaying ? 1 : 0,
              scale: showControls && !isPlaying ? 1 : 0.8
            }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <div className="w-20 h-20 rounded-full bg-gold/90 flex items-center justify-center shadow-2xl shadow-gold/30">
              <HiPlay className="text-dark-900 text-4xl ml-1" />
            </div>
          </motion.div>

          {/* Pause indicator (shows briefly when pausing) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: showControls && isPlaying ? 1 : 0,
              scale: showControls && isPlaying ? 1 : 0.8
            }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <div className="w-16 h-16 rounded-full bg-black/50 flex items-center justify-center backdrop-blur-sm">
              <HiPause className="text-white text-3xl" />
            </div>
          </motion.div>
        </div>

        {/* Clip info */}
        <div className={`p-6 space-y-3 transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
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
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
