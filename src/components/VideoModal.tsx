'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { HiXMark, HiMapPin, HiClock, HiPlay, HiPause, HiArrowPath } from 'react-icons/hi2';
import { Clip } from '@/types';
import { cn } from '@/lib/utils';

interface VideoModalProps {
  clip: Clip;
  onClose: () => void;
}

const VIMEO_ORIGIN = 'https://player.vimeo.com';
const VIMEO_PLAYER_ID = 'video-player';

const IDLE_HIDE_MS = 2400;
const PLAY_HIDE_MS = 700;

const VIMEO_EVENTS = [
  'play',
  'pause',
  'ended',
  'bufferstart',
  'bufferend',
  'playProgress',
] as const;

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
  const hideTimer = useRef<number | null>(null);
  const subscribed = useRef(false);

  const [playerReady, setPlayerReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [chromeVisible, setChromeVisible] = useState(true);
  const [flash, setFlash] = useState<{ icon: 'play' | 'pause'; id: number } | null>(null);

  const isPlayingRef = useRef(false);
  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  const reduceMotion = useReducedMotion();
  const isVimeo = isVimeoUrl(clip.videoUrl);
  const vimeoId = isVimeo ? getVimeoId(clip.videoUrl) : null;

  /** Chrome is hidden only while actually playing; paused always keeps it. */
  const chromeHidden = isPlaying && !chromeVisible;
  const showSpinner = isVimeo && !isPlaying && (!playerReady || isBuffering);
  const showPlayButton = isVimeo && playerReady && !isPlaying && !isBuffering;

  const post = useCallback((method: string, value?: unknown) => {
    const target = iframeRef.current?.contentWindow;
    if (!target) return;
    target.postMessage(
      JSON.stringify(value === undefined ? { method } : { method, value }),
      VIMEO_ORIGIN
    );
  }, []);

  const clearHideTimer = useCallback(() => {
    if (hideTimer.current !== null) {
      window.clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
  }, []);

  const scheduleHide = useCallback(
    (delay: number) => {
      clearHideTimer();
      hideTimer.current = window.setTimeout(() => setChromeVisible(false), delay);
    },
    [clearHideTimer]
  );

  /** Reveal chrome and re-arm the idle timer. Any input calls this. */
  const wakeChrome = useCallback(() => {
    setChromeVisible(true);
    if (isPlayingRef.current) scheduleHide(IDLE_HIDE_MS);
    else clearHideTimer();
  }, [clearHideTimer, scheduleHide]);

  const showFlash = useCallback(
    (icon: 'play' | 'pause') => {
      if (reduceMotion) return;
      setFlash((prev) => ({ icon, id: (prev?.id ?? 0) + 1 }));
    },
    [reduceMotion]
  );

  useEffect(() => {
    if (!flash) return;
    const timer = window.setTimeout(() => setFlash(null), 600);
    return () => window.clearTimeout(timer);
  }, [flash]);

  useEffect(() => {
    if (isPlaying) {
      setChromeVisible(true);
      scheduleHide(PLAY_HIDE_MS);
    } else {
      clearHideTimer();
      setChromeVisible(true);
    }
    return clearHideTimer;
  }, [clearHideTimer, isPlaying, scheduleHide]);

  useEffect(() => {
    if (!isVimeo) return;

    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== VIMEO_ORIGIN) return;

      let data: { event?: string; data?: { state?: string } };
      try {
        data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
      } catch {
        return;
      }
      if (!data || typeof data !== 'object') return;

      switch (data.event) {
        case 'ready':
          setPlayerReady(true);
          if (!subscribed.current) {
            subscribed.current = true;
            VIMEO_EVENTS.forEach((name) => post('addEventListener', name));
          }
          break;
        case 'play':
          setIsPlaying(true);
          setIsBuffering(false);
          setHasStarted(true);
          break;
        case 'pause':
          setIsPlaying(false);
          setHasStarted(true);
          break;
        case 'ended':
          setIsPlaying(false);
          setIsBuffering(false);
          break;
        case 'bufferstart':
          setIsBuffering(true);
          break;
        case 'bufferend':
          setIsBuffering(false);
          break;
        case 'playProgress':
          setHasStarted(true);
          break;
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [isVimeo, post]);

  const togglePlayPause = useCallback(() => {
    if (!isVimeo || !playerReady) return;
    const next = !isPlayingRef.current;
    post(next ? 'play' : 'pause');
    setIsPlaying(next);
    setHasStarted(true);
    showFlash(next ? 'play' : 'pause');
    wakeChrome();
  }, [isVimeo, playerReady, post, showFlash, wakeChrome]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (!isVimeo) return;
      if (e.key === ' ' || e.key === 'Enter' || e.key === 'k' || e.key === 'K') {
        e.preventDefault();
        togglePlayPause();
      } else {
        wakeChrome();
      }
    };

    document.addEventListener('keydown', handleKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [isVimeo, onClose, togglePlayPause, wakeChrome]);

  const chromeFade = { duration: reduceMotion ? 0 : 0.2 };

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
        {/* Close button — part of the chrome, so it fades out during playback too */}
        <AnimatePresence>
          {!chromeHidden && (
            <motion.button
              key="close"
              type="button"
              onClick={onClose}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={chromeFade}
              aria-label="Close"
              className="absolute top-4 right-4 z-30 p-2 rounded-full bg-black/50 text-white/80 hover:text-white hover:bg-black/70 transition-colors backdrop-blur-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <HiXMark size={20} />
            </motion.button>
          )}
        </AnimatePresence>

        <div
          className={cn(
            'relative aspect-video bg-black select-none',
            chromeHidden && 'cursor-none'
          )}
          onMouseMove={wakeChrome}
          onMouseEnter={wakeChrome}
          onTouchStart={wakeChrome}
          onFocusCapture={wakeChrome}
        >
          {isVimeo && vimeoId ? (
            <>
              {/* Poster: covers the black frame until the player paints real pixels */}
              <AnimatePresence>
                {!hasStarted && clip.thumbnail && (
                  <motion.div
                    key="poster"
                    className="absolute inset-0 z-[5]"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.4 }}
                  >
                    <Image
                      src={clip.thumbnail}
                      alt=""
                      fill
                      unoptimized
                      priority
                      sizes="(max-width: 1024px) 100vw, 1024px"
                      className="object-cover"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <iframe
                ref={iframeRef}
                id={VIMEO_PLAYER_ID}
                src={`https://player.vimeo.com/video/${vimeoId}?api=1&controls=0&title=0&byline=0&portrait=0&badge=0&dnt=1&player_id=${VIMEO_PLAYER_ID}&app_id=58479`}
                className="absolute inset-0 w-full h-full"
                style={{ pointerEvents: 'none' }}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                title={clip.title}
              />

              <div className="absolute inset-0 z-10" onClick={togglePlayPause} aria-hidden="true" />

              {/* Centred affordance — mounted only while paused, so it never
                  overlays playing footage and leaves no invisible hit target. */}
              <AnimatePresence>
                {showPlayButton && (
                  <motion.button
                    key="play"
                    type="button"
                    onClick={togglePlayPause}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={chromeFade}
                    aria-label="Play video"
                    className="absolute inset-0 z-20 m-auto flex h-20 w-20 items-center justify-center rounded-full bg-gold/90 shadow-2xl shadow-gold/30 transition-colors hover:bg-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light"
                  >
                    <HiPlay className="ml-1 text-4xl text-dark-900" />
                  </motion.button>
                )}
              </AnimatePresence>

              {/* Buffering / initial load */}
              <AnimatePresence>
                {showSpinner && (
                  <motion.div
                    key="spinner"
                    className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={chromeFade}
                    role="status"
                    aria-label="Loading video"
                  >
                    <HiArrowPath className="h-9 w-9 animate-spin text-gold" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Transient confirmation of the last action, then gone */}
              <AnimatePresence>
                {flash && (
                  <motion.div
                    key={flash.id}
                    className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
                    initial={{ opacity: 0.95, scale: 0.9 }}
                    animate={{ opacity: 0, scale: 1.3 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: 'easeOut' }}
                    aria-hidden="true"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm">
                      {flash.icon === 'play' ? (
                        <HiPlay className="ml-0.5 text-3xl text-white" />
                      ) : (
                        <HiPause className="text-3xl text-white" />
                      )}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          ) : (
            <video
              src={clip.videoUrl}
              controls
              autoPlay
              preload="metadata"
              className="h-full w-full object-contain"
              poster={clip.thumbnail}
            >
              Your browser does not support the video tag.
            </video>
          )}
        </div>

        {/* Clip info */}
        <div className="p-6 space-y-3">
          <h2 className="text-white font-display text-2xl tracking-wider">{clip.title}</h2>
          <p className="text-white/70 text-sm leading-relaxed">{clip.description}</p>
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
