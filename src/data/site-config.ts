import { SiteConfig } from '@/types';

const siteConfig: SiteConfig = {
  name: 'Deckyvision',
  tagline: 'Aerial Cinematography & Drone Photography',
  description: 'Professional drone photography and aerial cinematography. Capturing breathtaking perspectives with a DJI Mini 4K.',
  email: 'deckypass@gmail.com',
  social: {
    instagram: 'https://instagram.com/',
    youtube: 'https://youtube.com/',
    vimeo: 'https://vimeo.com/',
  },
  heroVideoUrl: '/videos/hero-reel.mp4',
  heroPosterUrl: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=1920&q=80&auto=format&fit=crop',
  aboutImage: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&auto=format&fit=crop',
  about: `My name is Declan. I'm a young professional drone pilot and aerial cinematographer from Glasgow, Scotland with a passion for capturing the world from perspectives that take your breath away. Equipped with a DJI Mini 4K and flying experience, I specialize in landscapes, real estate, commercial projects, and private commissions.

Every flight tells a story. Whether it's the golden light of dawn breaking over a mountain range, the geometric patterns of a city at night, or the pristine beauty of an untouched coastline — I'm driven by the pursuit of that perfect shot that makes people stop and stare.`,
  services: [
    {
      icon: 'landscape',
      title: 'Aerial Photography',
      description: 'Stunning high-resolution aerial photographs for landscapes, real estate, events, and creative projects.',
    },
    {
      icon: 'video',
      title: 'Cinematic Videography',
      description: 'Professional 4K aerial video production with smooth cinematic movements and professional color grading.',
    },
    {
      icon: 'building',
      title: 'Real Estate & Commercial',
      description: 'Elevate your property listings and brand campaigns with eye-catching aerial perspectives.',
    },
    {
      icon: 'private',
      title: 'Private Sessions',
      description: 'Exclusive aerial shoots for private events, weddings, and personal projects with a tailored experience.',
    },
  ],
};

export default siteConfig;
