'use client';

import { useState, useEffect, useRef } from 'react';

interface VideoBackgroundProps {
  src: string;
  poster?: string;
  children: React.ReactNode;
  overlay?: boolean;
  overlayOpacity?: number;
}

export default function VideoBackground({
  src,
  poster,
  children,
  overlay = true,
  overlayOpacity = 0.5,
}: VideoBackgroundProps) {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.8;
    }
  }, [videoLoaded]);

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Gradient fallback (always visible behind video) */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-700 via-dark-800 to-dark-950" />
      <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-dark-900/30" />

      {/* Poster image - always show as fallback when video isn't loaded */}
      {poster && !videoLoaded && (
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1000"
          style={{ backgroundImage: `url(${poster})` }}
        />
      )}

      {/* Video element */}
      {!videoError && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          poster={poster}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[2000ms] ${
            videoLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoadedData={() => setVideoLoaded(true)}
          onError={() => setVideoError(true)}
        >
          <source src={src} type="video/mp4" />
        </video>
      )}

      {/* Dark overlay */}
      {overlay && (
        <div
          className="absolute inset-0 hero-overlay"
          style={{ opacity: overlayOpacity }}
        />
      )}

      {/* Content */}
      <div className="relative z-10 h-full">
        {children}
      </div>
    </div>
  );
}
