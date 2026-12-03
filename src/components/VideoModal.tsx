'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  HiXMark,
  HiMapPin,
  HiClock,
  HiPlay,
  HiPause,
  HiArrowPath,
  HiBackward,
  HiForward,
  HiSpeakerWave,
  HiSpeakerXMark,
  HiArrowsPointingOut,
  HiArrowsPointingIn,
  HiArrowDownTray,
} from 'react-icons/hi2';
import { Clip } from '@/types';
import { cn, formatTimecode } from '@/lib/utils';
import { downloadAnchorProps, suggestFilename } from '@/lib/downloads';

interface VideoModalProps {
  clip: Clip;
  onClose: () => void;
}

const VIMEO_ORIGIN = 'https://player.vimeo.com';
const VIMEO_PLAYER_ID = 'video-player';

const IDLE_HIDE_MS = 2400;
const PLAY_HIDE_MS = 700;
const SKIP_SECONDS = 10;
const KEY_SKIP_SECONDS = 5;

const VIMEO_EVENTS = [
  'play',
  'pause',
  'ended',
  'finish',
  'seek',
  'bufferstart',
  'bufferend',
  'playProgress',
  'loadProgress',
] as const;

/** Shape of both legacy Vimeo events ({event, data}) and method replies ({method, value}). */
interface VimeoMessage {
  event?: string;
  method?: string;
  value?: unknown;
  data?: {
    duration?: number;
    seconds?: number;
    percent?: number;
    secondsLoaded?: number;
    state?: string;
  } | null;
  player_id?: string;
}

function isVimeoUrl(url: string): boolean {
  return url.includes('vimeo.com');
}

function getVimeoId(url: string): string | null {
  const match = url.match(/video\/(\d+)/);
  return match ? match[1] : null;
}

interface ControlButtonProps {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
}

/** Round icon button used across the player chrome. */
function ControlButton({ label, onClick, children, className, disabled }: ControlButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      disabled={disabled}
      className={cn(
        'flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/85 transition-colors',
        'hover:bg-white/10 hover:text-white disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent',
        'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
        className
      )}
    >
      {children}
    </button>
  );
}

export default function VideoModal({ clip, onClose }: VideoModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<number | null>(null);
  const subscribed = useRef(false);

  const [playerReady, setPlayerReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [chromeVisible, setChromeVisible] = useState(true);
  const [flash, setFlash] = useState<{ icon: 'play' | 'pause'; id: number } | null>(null);

  // Playback position / seek state
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const [isScrubbing, setIsScrubbing] = useState(false);

  // Audio + presentation
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [canFullscreen, setCanFullscreen] = useState(false);

  // Refs mirror state for use inside event handlers and pointer drags.
  const isPlayingRef = useRef(false);
  const isScrubbingRef = useRef(false);
  const durationRef = useRef(0);
  const currentTimeRef = useRef(0);
  const hasEndedRef = useRef(false);
  const lastVolumeRef = useRef(1);

  const reduceMotion = useReducedMotion();
  const isVimeo = isVimeoUrl(clip.videoUrl);
  const vimeoId = isVimeo ? getVimeoId(clip.videoUrl) : null;

  /** Chrome is hidden only while actually playing; paused always keeps it. */
  const chromeHidden = isPlaying && !chromeVisible && !isScrubbing;
  const showSpinner = isVimeo && !isPlaying && (!playerReady || isBuffering);
  const showPlayButton = isVimeo && playerReady && !isPlaying && !isBuffering;
  const seekable = isVimeo && playerReady && duration > 0;

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);
  useEffect(() => {
    hasEndedRef.current = hasEnded;
  }, [hasEnded]);

  const post = useCallback((method: string, value?: unknown) => {
    const target = iframeRef.current?.contentWindow;
    if (!target) return;
    target.postMessage(
      JSON.stringify(value === undefined ? { method } : { method, value }),
      VIMEO_ORIGIN
    );
  }, []);

  /** Keep ref + state in sync in one step, so drags never read a stale value. */
  const updateTime = useCallback((seconds: number) => {
    const safe = Number.isFinite(seconds) && seconds > 0 ? seconds : 0;
    currentTimeRef.current = safe;
    setCurrentTime(safe);
  }, []);

  const updateDuration = useCallback((seconds: number) => {
    if (!Number.isFinite(seconds) || seconds <= 0) return;
    durationRef.current = seconds;
    setDuration(seconds);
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

  const seekTo = useCallback(
    (seconds: number) => {
      if (!isVimeo || !playerReady) return;
      const total = durationRef.current;
      const clamped = Math.max(0, total > 0 ? Math.min(seconds, total) : seconds);
      updateTime(clamped);
      setHasEnded(false);
      post('seekTo', clamped);
      wakeChrome();
    },
    [isVimeo, playerReady, post, updateTime, wakeChrome]
  );

  const skipBy = useCallback(
    (delta: number) => {
      seekTo(currentTimeRef.current + delta);
    },
    [seekTo]
  );

  const togglePlayPause = useCallback(() => {
    if (!isVimeo || !playerReady) return;
    const next = !isPlayingRef.current;
    // After `finish` the player sits at the end — rewind so play restarts.
    if (next && hasEndedRef.current) post('seekTo', 0);
    post(next ? 'play' : 'pause');
    if (next) {
      setHasEnded(false);
      updateTime(0);
    }
    setIsPlaying(next);
    setHasStarted(true);
    showFlash(next ? 'play' : 'pause');
    wakeChrome();
  }, [isVimeo, playerReady, post, showFlash, updateTime, wakeChrome]);

  const applyVolume = useCallback(
    (value: number) => {
      const clamped = Math.min(1, Math.max(0, value));
      setVolume(clamped);
      setIsMuted(clamped === 0);
      if (clamped > 0) lastVolumeRef.current = clamped;
      post('setVolume', clamped);
      wakeChrome();
    },
    [post, wakeChrome]
  );

  const toggleMute = useCallback(() => {
    applyVolume(isMuted || volume === 0 ? lastVolumeRef.current || 0.8 : 0);
  }, [applyVolume, isMuted, volume]);

  const toggleFullscreen = useCallback(() => {
    const stage = stageRef.current;
    if (!stage || typeof document === 'undefined') return;
    if (document.fullscreenElement) {
      void document.exitFullscreen?.();
      return;
    }
    void stage.requestFullscreen?.().catch(() => setCanFullscreen(false));
  }, []);

  /* ---------- Vimeo player messages ---------- */
  useEffect(() => {
    if (!isVimeo) return;

    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== VIMEO_ORIGIN) return;

      let message: VimeoMessage;
      try {
        message = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
      } catch {
        return;
      }
      if (!message || typeof message !== 'object') return;

      // Replies to getDuration / getVolume arrive as { method, value }.
      if (message.method) {
        const value = Number(message.value);
        if (!Number.isFinite(value)) return;
        if (message.method === 'getDuration') updateDuration(value);
        if (message.method === 'getVolume') {
          setVolume(value);
          setIsMuted(value === 0);
          if (value > 0) lastVolumeRef.current = value;
        }
        return;
      }

      const payload = message.data ?? {};

      switch (message.event) {
        case 'ready':
          setPlayerReady(true);
          if (!subscribed.current) {
            subscribed.current = true;
            VIMEO_EVENTS.forEach((name) => post('addEventListener', name));
          }
          post('getDuration');
          post('getVolume');
          break;
        case 'play':
          setIsPlaying(true);
          setIsBuffering(false);
          setHasStarted(true);
          setHasEnded(false);
          break;
        case 'pause':
          setIsPlaying(false);
          setHasStarted(true);
          break;
        case 'ended':
        case 'finish':
          setIsPlaying(false);
          setIsBuffering(false);
          setHasEnded(true);
          if (durationRef.current > 0) updateTime(durationRef.current);
          break;
        case 'bufferstart':
          setIsBuffering(true);
          break;
        case 'bufferend':
          setIsBuffering(false);
          break;
        case 'seek':
          if (typeof payload.seconds === 'number' && !isScrubbingRef.current) {
            updateTime(payload.seconds);
          }
          break;
        case 'playProgress':
          setHasStarted(true);
          setHasEnded(false);
          if (typeof payload.duration === 'number') updateDuration(payload.duration);
          // Never fight the user's finger/mouse while they are dragging.
          if (typeof payload.seconds === 'number' && !isScrubbingRef.current) {
            updateTime(payload.seconds);
          }
          break;
        case 'loadProgress': {
          const total = durationRef.current;
          if (typeof payload.seconds === 'number') setBuffered(payload.seconds);
          else if (typeof payload.percent === 'number' && total > 0) setBuffered(total * payload.percent);
          break;
        }
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [isVimeo, post, updateDuration, updateTime]);

  /* ---------- Fullscreen support detection + state ---------- */
  useEffect(() => {
    if (typeof document === 'undefined') return;
    setCanFullscreen(!!document.fullscreenEnabled);
    const onChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  /* ---------- Keyboard ---------- */
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (!isVimeo || !playerReady) return;

      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      // Let native widgets (volume slider, focused buttons/links) handle their keys.
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      switch (e.key) {
        case ' ':
        case 'Enter':
          // A focused control already reacts to these — don't toggle twice.
          if (tag === 'BUTTON' || tag === 'A') return;
          e.preventDefault();
          togglePlayPause();
          break;
        case 'k':
        case 'K':
          e.preventDefault();
          togglePlayPause();
          break;
        case 'ArrowRight':
          e.preventDefault();
          skipBy(KEY_SKIP_SECONDS);
          break;
        case 'ArrowLeft':
          e.preventDefault();
          skipBy(-KEY_SKIP_SECONDS);
          break;
        case 'ArrowUp':
          e.preventDefault();
          applyVolume(volume + 0.1);
          break;
        case 'ArrowDown':
          e.preventDefault();
          applyVolume(volume - 0.1);
          break;
        case 'Home':
          e.preventDefault();
          seekTo(0);
          break;
        case 'End':
          e.preventDefault();
          seekTo(duration);
          break;
        case 'm':
        case 'M':
          e.preventDefault();
          toggleMute();
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          toggleFullscreen();
          break;
        default:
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
  }, [
    applyVolume,
    duration,
    isVimeo,
    onClose,
    playerReady,
    seekTo,
    skipBy,
    toggleFullscreen,
    toggleMute,
    togglePlayPause,
    volume,
    wakeChrome,
  ]);

  /* ---------- Scrubbing ---------- */
  const ratioFromClientX = useCallback((clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return 0;
    return Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
  }, []);

  const handleScrubStart = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!seekable) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    isScrubbingRef.current = true;
    setIsScrubbing(true);
    clearHideTimer();
    updateTime(ratioFromClientX(e.clientX) * durationRef.current);
  };

  const handleScrubMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbingRef.current) return;
    updateTime(ratioFromClientX(e.clientX) * durationRef.current);
  };

  const handleScrubEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbingRef.current) return;
    isScrubbingRef.current = false;
    setIsScrubbing(false);
    const seconds = ratioFromClientX(e.clientX) * durationRef.current;
    updateTime(seconds);
    post('seekTo', seconds);
    wakeChrome();
  };

  const percent = (seconds: number) => {
    if (!duration || duration <= 0 || !Number.isFinite(seconds)) return '0%';
    return `${Math.min(100, Math.max(0, (seconds / duration) * 100))}%`;
  };

  const chromeFade = { duration: reduceMotion ? 0 : 0.2 };
  const downloadProps = clip.downloadUrl
    ? downloadAnchorProps(clip.downloadUrl, clip.downloadFilename || suggestFilename(clip.downloadUrl, clip.title))
    : null;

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
              className="absolute top-4 right-4 z-40 p-2 rounded-full bg-black/50 text-white/80 hover:text-white hover:bg-black/70 transition-colors backdrop-blur-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <HiXMark size={20} />
            </motion.button>
          )}
        </AnimatePresence>

        <div
          ref={stageRef}
          className={cn(
            'relative bg-black select-none',
            isFullscreen ? 'h-full w-full' : 'aspect-video',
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
                    aria-label={hasEnded ? 'Replay video' : 'Play video'}
                    title={hasEnded ? 'Replay' : 'Play'}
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

              {/* ---- Custom control bar: seek, skip, volume, fullscreen ---- */}
              <AnimatePresence>
                {!chromeHidden && (
                  <motion.div
                    key="controls"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={chromeFade}
                    className="absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-black/90 via-black/50 to-transparent px-2 pb-2 pt-10 sm:px-4 sm:pb-3"
                  >
                    {/* Progress / seek bar */}
                    <div
                      ref={trackRef}
                      role="slider"
                      tabIndex={seekable ? 0 : -1}
                      aria-label="Seek video"
                      aria-valuemin={0}
                      aria-valuemax={Math.round(duration)}
                      aria-valuenow={Math.round(currentTime)}
                      aria-valuetext={`${formatTimecode(currentTime)} of ${formatTimecode(duration)}`}
                      aria-disabled={!seekable}
                      onPointerDown={handleScrubStart}
                      onPointerMove={handleScrubMove}
                      onPointerUp={handleScrubEnd}
                      onPointerCancel={handleScrubEnd}
                      className={cn(
                        'group/track relative flex h-5 touch-none items-center',
                        seekable ? 'cursor-pointer' : 'cursor-default',
                        'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold'
                      )}
                    >
                      <div className="relative h-1 w-full rounded-full bg-white/20 transition-all duration-200 group-hover/track:h-1.5">
                        {/* Buffered */}
                        <div
                          className="absolute inset-y-0 left-0 rounded-full bg-white/25"
                          style={{ width: percent(buffered) }}
                        />
                        {/* Played */}
                        <div
                          className="absolute inset-y-0 left-0 rounded-full bg-gold"
                          style={{ width: percent(currentTime) }}
                        />
                        {/* Knob */}
                        <div
                          className={cn(
                            'absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow transition-opacity duration-200',
                            isScrubbing ? 'opacity-100' : 'opacity-0 group-hover/track:opacity-100 group-focus-visible/track:opacity-100'
                          )}
                          style={{ left: percent(currentTime) }}
                        />
                      </div>
                    </div>

                    {/* Buttons + time */}
                    <div className="mt-0.5 flex items-center gap-0.5 sm:gap-1">
                      <ControlButton
                        label={isPlaying ? 'Pause' : hasEnded ? 'Replay' : 'Play'}
                        onClick={togglePlayPause}
                        disabled={!playerReady}
                      >
                        {isPlaying ? <HiPause size={20} /> : <HiPlay size={20} className="ml-0.5" />}
                      </ControlButton>

                      <ControlButton
                        label={`Rewind ${SKIP_SECONDS} seconds`}
                        onClick={() => skipBy(-SKIP_SECONDS)}
                        disabled={!seekable}
                        className="hidden sm:flex"
                      >
                        <HiBackward size={18} />
                      </ControlButton>
                      <ControlButton
                        label={`Forward ${SKIP_SECONDS} seconds`}
                        onClick={() => skipBy(SKIP_SECONDS)}
                        disabled={!seekable}
                        className="hidden sm:flex"
                      >
                        <HiForward size={18} />
                      </ControlButton>

                      <span className="ml-1.5 select-none font-mono text-[11px] tabular-nums text-white/85 sm:text-xs">
                        {formatTimecode(currentTime)}
                        {duration > 0 && (
                          <span className="text-white/45"> / {formatTimecode(duration)}</span>
                        )}
                      </span>

                      <div className="flex-1" />

                      {/* Volume */}
                      <div className="mr-1 hidden items-center sm:flex">
                        <input
                          type="range"
                          min={0}
                          max={1}
                          step={0.05}
                          value={isMuted ? 0 : volume}
                          onChange={(e) => applyVolume(Number(e.target.value))}
                          aria-label="Volume"
                          className="player-volume w-16 lg:w-20"
                        />
                        <ControlButton label={isMuted ? 'Unmute' : 'Mute'} onClick={toggleMute}>
                          {isMuted || volume === 0 ? <HiSpeakerXMark size={19} /> : <HiSpeakerWave size={19} />}
                        </ControlButton>
                      </div>

                      {downloadProps && (
                        <a
                          {...downloadProps}
                          aria-label={`Download ${clip.title}`}
                          title="Download this clip"
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                        >
                          <HiArrowDownTray size={19} />
                        </a>
                      )}

                      {canFullscreen && (
                        <ControlButton
                          label={isFullscreen ? 'Exit full screen' : 'Full screen'}
                          onClick={toggleFullscreen}
                        >
                          {isFullscreen ? <HiArrowsPointingIn size={19} /> : <HiArrowsPointingOut size={19} />}
                        </ControlButton>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          ) : (
            <video
              src={clip.videoUrl}
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="h-full w-full object-contain"
              poster={clip.thumbnail}
            >
              Your browser does not support the video tag.
            </video>
          )}
        </div>

        {/* Clip info */}
        {!isFullscreen && (
          <div className="p-6 space-y-3">
            <h2 className="text-white font-display text-2xl tracking-wider">{clip.title}</h2>
            <p className="text-white/70 text-sm leading-relaxed">{clip.description}</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3 pt-1">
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
              {downloadProps && (
                <a
                  {...downloadProps}
                  className="ml-auto inline-flex items-center gap-2 rounded-sm border border-gold/40 px-4 py-2 text-xs font-semibold tracking-wide text-gold transition-colors hover:bg-gold hover:text-dark-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
                >
                  <HiArrowDownTray size={16} />
                  Download clip
                </a>
              )}
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
