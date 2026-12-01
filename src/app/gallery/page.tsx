import type { Metadata } from 'next';
import GalleryGrid from '@/components/GalleryGrid';
import ScrollReveal from '@/components/ScrollReveal';
import galleries from '@/data/galleries';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Browse my complete portfolio of aerial cinematography and drone photography, organized by category.',
};

export default function GalleryPage() {
  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <ScrollReveal>
          <div className="space-y-4">
            <span className="text-gold text-xs font-medium tracking-[0.3em] uppercase">
              Portfolio
            </span>
            <h1 className="font-display text-4xl md:text-6xl text-white tracking-wider">
              THE GALLERY
            </h1>
            <p className="text-white/50 text-base max-w-2xl leading-relaxed">
              A curated collection of aerial cinematography — from sweeping landscapes and towering
              mountains to vibrant cityscapes and commercial projects.
            </p>
            <div className="accent-line" />
          </div>
        </ScrollReveal>

        {/* Gallery Grid */}
        <GalleryGrid galleries={galleries} />
      </div>
    </div>
  );
}
