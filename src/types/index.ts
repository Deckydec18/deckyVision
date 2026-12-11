export interface Clip {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnail: string;
  duration: string;
  location: string;
  downloadUrl?: string;
  downloadFilename?: string;
}

export interface Gallery {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  category: string;
  featured: boolean;
  date: string;
  clips: Clip[];
}

export interface ClientGallery {
  id: string;
  slug: string;
  title: string;
  description: string;
  clientName: string;
  password?: string;
  shootDate: string;
  coverImage: string;
  downloadAllUrl?: string;
  clips: Clip[];
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  email: string;
  social: {
    instagram?: string;
    youtube?: string;
    vimeo?: string;
  };
  heroVideoUrl: string;
  heroPosterUrl: string;
  aboutImage: string;
  about: string;
  services: {
    icon: string;
    title: string;
    description: string;
  }[];
}
