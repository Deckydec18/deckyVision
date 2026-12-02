import { SiteConfig } from '@/types';

const siteConfig: SiteConfig = {
  name: 'Deckyvision',
  tagline: 'Aspiring Aerial Cinematography & Drone Photography',
  description: 'An aspiring drone photographer building a portfolio. Capturing breathtaking perspectives with a DJI Mini 4K at beginner-friendly rates.',
  email: 'deckypass@gmail.com',
  social: {
    instagram: 'https://www.instagram.com/decs_drone',
    youtube: 'https://youtube.com/',
    vimeo: 'https://vimeo.com/',
  },
  heroVideoUrl: '/videos/hero-reel.mp4',
  heroPosterUrl: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=1920&q=80&auto=format&fit=crop',
  aboutImage: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&auto=format&fit=crop',
  about: `My name is Declan. I'm an aspiring drone photographer from Glasgow, Scotland, just starting out on my journey into aerial cinematography. I'm passionate about capturing the world from new perspectives and I'm currently building up my portfolio and gaining real-world experience.

Because I'm still growing my skills, I'm offering my services at significantly reduced rates — a great opportunity if you're looking for aerial content on a budget. Every project I take on helps me learn and improve, and I bring genuine enthusiasm and dedication to every flight. Whether it's a landscape, a small business promo, or a private session, I'd love the chance to earn your trust and deliver something you'll love.`,
  services: [
    {
      icon: 'landscape',
      title: 'Aerial Photography',
      description: 'High-resolution aerial photographs for landscapes, events, and creative projects — at beginner-friendly rates.',
    },
    {
      icon: 'video',
      title: 'Cinematic Videography',
      description: '4K aerial video with cinematic movements. I\'m still honing my craft and offering competitive prices as I build my reel.',
    },
    {
      icon: 'building',
      title: 'Real Estate & Commercial',
      description: 'Affordable aerial content for property listings and small business campaigns. Great value while I grow my experience.',
    },
    {
      icon: 'private',
      title: 'Private Sessions',
      description: 'Aerial shoots for private events, weddings, and personal projects. Flexible pricing as I build my portfolio.',
    },
  ],
};

export default siteConfig;
