'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiLockClosed,
  HiEye,
  HiEyeSlash,
  HiMapPin,
  HiClock,
  HiCalendarDays,
  HiShieldCheck,
  HiArrowDownTray,
} from 'react-icons/hi2';
import { ClientGallery, Clip } from '@/types';
import { cn, isGalleryAuthenticated, setGalleryAuthenticated } from '@/lib/utils';
import { downloadAnchorProps, downloadGallery, suggestFilename } from '@/lib/downloads';
import VideoModal from './VideoModal';

interface ClientAccessProps {
  gallery: ClientGallery;
}

export default function ClientAccess({ gallery }: ClientAccessProps) {
  const hasPassword = !!gallery.password;
  const [authenticated, setAuthenticated] = useState(!hasPassword);
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [selectedClip, setSelectedClip] = useState<Clip | null>(null);
  const [loading, setLoading] = useState(true);
  const [downloadStatus, setDownloadStatus] = useState<string | null>(null);
  const statusTimer = useRef<number | null>(null);

  const downloadableCount = gallery.clips.filter((clip) => !!clip.downloadUrl).length;
  const hasBulkArchive = !!gallery.downloadAllUrl;
  const canDownloadAll = hasBulkArchive || downloadableCount > 0;

  useEffect(() => {
    if (hasPassword) {
      setAuthenticated(isGalleryAuthenticated(gallery.slug));
    } else {
      setAuthenticated(true);
    }
    setLoading(false);
  }, [gallery.slug, hasPassword]);

  useEffect(() => {
    return () => {
      if (statusTimer.current !== null) window.clearTimeout(statusTimer.current);
    };
  }, []);

  const handleDownloadAll = () => {
    const result = downloadGallery(gallery);
    setDownloadStatus(result.message);
    if (statusTimer.current !== null) window.clearTimeout(statusTimer.current);
    statusTimer.current = window.setTimeout(() => setDownloadStatus(null), 12000);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === gallery.password) {
      setGalleryAuthenticated(gallery.slug);
      setAuthenticated(true);
      setError(false);
    } else {
      setError(true);
      setTimeout(() => setError(false), 3000);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
      </div>
    );
  }

  if (hasPassword && !authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md space-y-8"
        >
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/10 border border-gold/20 mb-2">
              <HiLockClosed className="text-gold text-2xl" />
            </div>
            <h1 className="font-display text-3xl text-white tracking-wider">
              PRIVATE GALLERY
            </h1>
            <p className="text-white/70 text-sm">
              This gallery is private. Enter the access code provided to you to view your content.
            </p>
          </div>

          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(false);
                }}
                placeholder="Enter access code"
                className={`w-full px-4 py-4 bg-dark-600 border rounded-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all ${
                  error ? 'border-red-500/50' : 'border-white/10'
                }`}
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
              >
                {showPassword ? <HiEyeSlash size={18} /> : <HiEye size={18} />}
              </button>
            </div>

            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-red-400 text-sm text-center"
                >
                  Incorrect access code. Please try again.
                </motion.p>
              )}
            </AnimatePresence>

            <button type="submit" className="w-full btn-primary justify-center">
              Unlock Gallery
            </button>
          </form>

          <p className="text-white/20 text-xs text-center">
            If you don&apos;t have an access code, please contact the photographer.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-3 text-gold">
            {hasPassword ? <HiLockClosed size={16} /> : <HiShieldCheck size={16} />}
            <span className="text-xs font-medium tracking-wider uppercase">
              {hasPassword ? 'Private Gallery' : 'Your Gallery'}
            </span>
          </div>
          <h1 className="font-display text-3xl md:text-5xl text-white tracking-wider">
            {gallery.title}
          </h1>
          <p className="text-white/60 text-base max-w-2xl leading-relaxed">
            {gallery.description}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-white/65 text-sm">
            <span className="flex items-center gap-1.5">
              <HiCalendarDays size={16} className="text-gold" />
              {new Date(gallery.shootDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
            <span aria-hidden="true">•</span>
            <span>{gallery.clips.length} clips</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2">
            <button
              type="button"
              onClick={handleDownloadAll}
              className={cn('btn-secondary !px-6 !py-3 text-sm', !canDownloadAll && 'opacity-45')}
            >
              <HiArrowDownTray size={16} />
              {hasBulkArchive
                ? 'Download all (ZIP)'
                : `Download all${downloadableCount > 0 ? ` (${downloadableCount})` : ''}`}
            </button>
            <span className="text-white/40 text-xs">
              {canDownloadAll
                ? 'Saves every clip in this gallery to your device.'
                : 'Download links are not available for this gallery yet.'}
            </span>
          </div>

          <AnimatePresence>
            {downloadStatus && (
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                role="status"
                className="max-w-2xl text-xs leading-relaxed text-gold/90"
              >
                {downloadStatus}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Cover image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative aspect-[21/9] rounded-lg overflow-hidden"
        >
          <img
            src={gallery.coverImage}
            alt={gallery.title}
            width={1200}
            height={514}
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {gallery.clips.map((clip, index) => {
            const download = clip.downloadUrl
              ? downloadAnchorProps(
                  clip.downloadUrl,
                  clip.downloadFilename || suggestFilename(clip.downloadUrl, clip.title)
                )
              : null;

            return (
              <motion.div
                key={clip.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
                className="group relative rounded-lg overflow-hidden bg-dark-600 card-hover"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={clip.thumbnail}
                    alt={clip.title}
                    width={600}
                    height={338}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/40 transition-all duration-500">
                    <div className="w-14 h-14 rounded-full bg-gold/90 flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-500 shadow-lg shadow-gold/20">
                      <svg className="w-6 h-6 text-dark-900 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                  {!clip.videoUrl.includes('vimeo.com') && clip.duration && clip.duration !== '—' && (
                    <div className="pointer-events-none absolute top-3 right-3 px-2 py-1 rounded bg-black/60 text-white text-xs font-medium backdrop-blur-sm flex items-center gap-1">
                      <HiClock size={12} />
                      {clip.duration}
                    </div>
                  )}

                  {download && (
                    <a
                      {...download}
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Download ${clip.title}`}
                      title={`Download ${clip.title}`}
                      className="absolute bottom-3 right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white/85 backdrop-blur-sm transition-all hover:bg-gold hover:text-dark-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 sm:focus-visible:opacity-100"
                    >
                      <HiArrowDownTray size={18} />
                    </a>
                  )}
                </div>
                <div className="p-4 space-y-2">
                  <h3 className="text-white font-semibold text-sm group-hover:text-gold transition-colors">
                    {clip.title}
                  </h3>
                  <p className="text-white/65 text-xs line-clamp-2">{clip.description}</p>
                  {clip.location && (
                    <div className="flex items-center gap-1 text-white/30 text-xs">
                      <HiMapPin size={12} />
                      <span>{clip.location}</span>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedClip(clip)}
                  aria-label={`Play ${clip.title}`}
                  className="absolute inset-0 z-10 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-gold"
                />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Video Modal */}
      {selectedClip && (
        <VideoModal clip={selectedClip} onClose={() => setSelectedClip(null)} />
      )}
    </div>
  );
}
