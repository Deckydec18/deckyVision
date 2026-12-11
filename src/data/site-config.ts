import { SiteConfig } from '@/types';

const siteConfig: SiteConfig = {
  name: 'Deckyvision',
  tagline: 'Aerial Cinematography & Drone Photography',
  description: 'Aerial cinematography and drone photography from Glasgow, Scotland. Sweeping coastlines, cityscapes, and commercial shoots — captured in cinematic 4K.',
  email: 'deckypass@gmail.com',
  social: {
    instagram: 'https://www.instagram.com/decs_drone',
    // Add youtube / vimeo URLs here once the profiles exist — links render automatically.
  },
  heroVideoUrl: '/videos/hero-reel.mp4',
  heroPosterUrl: '/images/thumbnails/Bluffers.jpg',
  aboutImage: '/images/uploads/buffer-golden-beach.jpg',
  about: `My name is Declan. I'm a drone photographer based in Glasgow, Scotland, flying a DJI Mini 4K. I'm drawn to the way the world looks from above — coastlines, cities, and the quiet places in between — and I bring that perspective to every shoot.

I'm currently building my portfolio, so I offer introductory rates on every project. You get fresh eyes, full dedication, and cinematic 4K footage. Whether it's a landscape series, a small-business promo, or a private session, let's make something worth watching.`,
  services: [
    {
      icon: 'landscape',
      title: 'Aerial Photography',
      description: 'High-resolution aerial photographs of landscapes, coastlines, and events — composed with a filmmaker\u2019s eye.',
    },
    {
      icon: 'video',
      title: 'Cinematic Videography',
      description: 'Smooth 4K aerial video with deliberate, cinematic movement that gives your story scale.',
    },
    {
      icon: 'building',
      title: 'Real Estate & Commercial',
      description: 'Aerial content for property listings and small-business campaigns that stands out from the ground-level crowd.',
    },
    {
      icon: 'private',
      title: 'Private Sessions',
      description: 'Aerial shoots for private events, weddings, and personal projects — planned around your vision.',
    },
  ],
};

export default siteConfig;
