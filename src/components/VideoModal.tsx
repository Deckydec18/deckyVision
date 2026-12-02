'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Clip } from '@/types';

interface VideoModalProps {
  clip: Clip | null;
  onClose: () => void;
}

function isVimeoUrl(url: string): boolean {
  return url.includes('vimeo.com/video/');
}

function getVimeoId(url: string): string | null {
  const match = url.match(/vimeo\.com\/video\/(\d+)/);
  return match ? match[1] : null;
}

function getYouTubeId(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/);
  return match ? match[1] : null;
}

function isYouTubeUrl(url: string): boolean {
  return url.includes('youtube.com/watch') || url.includes('youtu.be/');
}

export default function VideoModal({ clip, onClose }: VideoModalProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (clip) {
      setMounted(true);
      setIsPlaying(false);
      setShowControls(true);
      
      // Hide controls after 3 seconds
      const timer = setTimeout(() => setShowControls(false), 3000);
      
      // Show controls on mouse move
      const handleMouseMove = () => {
        setShowControls(true);
        clearTimeout(timer);
        setTimeout(() => setShowControls(false), 3000);
      };
      
      window.addEventListener('mousemove', handleMouseMove);
      
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        clearTimeout(timer);
      };
    }
  }, [clip]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    
    if (clip) {
      window.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
      
      return () => {
        window.removeEventListener('keydown', handleEscape);
        document.body.style.overflow = '';
      };
    }
  }, [clip, onClose]);

  const handleClose = () => {
    setMounted(false);
    setTimeout(onClose, 300);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  if (!clip || typeof window === 'undefined') return null;

  const vimeoId = getVimeoId(clip.videoUrl);
  const youtubeId = getYouTubeId(clip.videoUrl);

  const modalContent = (
    <div
      className={cn(
        'fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm transition-opacity duration-300',
        mounted ? 'opacity-100' : 'opacity-0 pointer-events-none'
      )}
      onClick={handleClose}
    >
      <div
        className={cn(
          'relative w-full max-w-5xl mx-4 aspect-video bg-dark-900 rounded-lg overflow-hidden shadow-2xl transition-all duration-300',
          mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={handleClose}
          className={cn(
            'absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white/80 hover:text-white hover:bg-black/70 transition-all duration-300',
            showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
          )}
          aria-label="Close modal"
        >
          <X size={24} />
        </button>

        {/* Video container */}
        <div className="relative w-full h-full">
          {isVimeoUrl(clip.videoUrl) && vimeoId ? (
            <iframe
              src={`https://player.vimeo.com/video/${vimeoId}?autoplay=1&title=0&byline=0&portrait=0&api=1`}
              className="absolute inset-0 w-full h-full"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              title={clip.title}
            />
          ) : isYouTubeUrl(clip.videoUrl) && youtubeId ? (
            <iframe
              src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title={clip.title}
            />
          ) : (
            <video
              src={clip.videoUrl}
              controls={false}
              autoPlay={false}
              className="w-full h-full object-contain"
              poster={clip.thumbnail}
            >
              Your browser does not support the video tag.
            </video>
          )}

          {/* Play/pause overlay for embedded videos */}
          {(isVimeoUrl(clip.videoUrl) || isYouTubeUrl(clip.videoUrl)) && (
            <div
              className={cn(
                'absolute inset-0 flex items-center justify-center transition-opacity duration-300',
                showControls && !isPlaying ? 'opacity-100' : 'opacity-0 pointer-events-none'
              )}
              onClick={togglePlayPause}
            >
              <button
                className="p-6 rounded-full bg-black/50 text-white hover:bg-black/70 transition-all duration-300 backdrop-blur-sm"
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
              >
                <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            </div>
          )}
        </div>

        {/* Clip info */}
        {clip.title && (
          <div className={cn(
            'absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent transition-opacity duration-300',
            showControls ? 'opacity-100' : 'opacity-0'
          )}>
            <h3 className="text-white font-display text-xl tracking-wider">
              {clip.title}
            </h3>
            {clip.location && (
              <p className="text-white/70 text-sm mt-1">{clip.location}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
