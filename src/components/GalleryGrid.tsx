'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gallery, Clip } from '@/types';
import GalleryCard from './GalleryCard';
import VideoModal from './VideoModal';

interface GalleryGridProps {
  galleries: Gallery[];
  showFilter?: boolean;
}

export default function GalleryGrid({ galleries, showFilter = true }: GalleryGridProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedClip, setSelectedClip] = useState<Clip | null>(null);

  const categories = ['all', ...Array.from(new Set(galleries.map((g) => g.category)))];

  const filteredGalleries =
    activeCategory === 'all'
      ? galleries
      : galleries.filter((g) => g.category === activeCategory);

  const allClips = filteredGalleries.flatMap((g) =>
    g.clips.map((c) => ({ ...c, galleryId: g.id, galleryTitle: g.title }))
  );

  return (
    <div className="space-y-8">
      {/* Category filter */}
      {showFilter && (
        <div className="flex items-center gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              className={`relative px-4 py-2 text-sm font-medium rounded-sm transition-all duration-300 ${
                activeCategory === cat
                  ? 'text-dark-900'
                  : 'text-white/70 hover:text-white hover:bg-white/5'
              }`}
            >
              {activeCategory === cat && (
                <motion.div
                  layoutId="category-pill"
                  className="absolute inset-0 bg-gold rounded-sm"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10 capitalize">{cat}</span>
            </button>
          ))}
        </div>
      )}

      {/* Gallery sections */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="space-y-16"
        >
          {filteredGalleries.map((gallery) => (
            <section key={gallery.id} className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-4">
                  <h2 className="font-display text-2xl md:text-3xl text-white tracking-wider uppercase">
                    {gallery.title}
                  </h2>
                  <div className="flex-1 h-px bg-white/10" />
                  <span className="text-white/30 text-sm">
                    {gallery.clips.length} clips
                  </span>
                </div>
                <p className="text-white/70 text-sm max-w-2xl">
                  {gallery.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {gallery.clips.map((clip, index) => (
                  <GalleryCard
                    key={clip.id}
                    clip={clip}
                    galleryId={gallery.id}
                    index={index}
                    onPlay={setSelectedClip}
                  />
                ))}
              </div>
            </section>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Empty state */}
      {filteredGalleries.length === 0 && (
        <div className="text-center py-20">
          <p className="text-white/65 text-lg">No clips found in this category.</p>
        </div>
      )}

      {/* Video Modal */}
      {selectedClip && (
        <VideoModal clip={selectedClip} onClose={() => setSelectedClip(null)} />
      )}
    </div>
  );
}
