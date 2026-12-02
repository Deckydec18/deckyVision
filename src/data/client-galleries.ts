import { ClientGallery } from '@/types';

const clientGalleries: ClientGallery[] = [
  {
    id: 'test-client-session',
    slug: 'test-client-dec2024',
    title: 'Aerial Session — Test Client',
    description: 'Your exclusive aerial photography and videography session. All clips are available for preview below.',
    clientName: 'Test Client',
    password: 'test123',
    shootDate: '2024-12-02',
    coverImage: '/images/thumbnails/Toronto.jpg',
    clips: [
      {
        id: 'test-client-1',
        title: 'Toronto Skyline Session',
        description: 'Aerial footage from your private session, capturing the city skyline from above.',
        videoUrl: 'https://player.vimeo.com/video/1251833614',
        thumbnail: '/images/thumbnails/Toronto.jpg',
        duration: '—',
        location: 'Toronto, Canada',
      },
    ],
  },
  {
    id: 'demo-private-session',
    slug: 'demo-session-2024',
    title: 'Private Aerial Session — Demo Client',
    description: 'Your exclusive aerial photography and videography session. All clips are available for preview and download below.',
    clientName: 'Demo Client',
    password: 'demo2024',
    shootDate: '2024-12-01',
    coverImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop',
    clips: [
      {
        id: 'client-1',
        title: 'Session Highlight Reel',
        description: 'The best moments from your private aerial session, edited into a cinematic highlight.',
        videoUrl: '/videos/sample-1.mp4',
        thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&auto=format&fit=crop',
        duration: '2:30',
        location: 'Custom Location',
      },
      {
        id: 'client-2',
        title: 'Full Flyover — Wide Angle',
        description: 'Complete wide-angle aerial pass of the property and surrounding area.',
        videoUrl: '/videos/sample-2.mp4',
        thumbnail: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&auto=format&fit=crop',
        duration: '3:15',
        location: 'Custom Location',
      },
      {
        id: 'client-3',
        title: 'Golden Hour Pass',
        description: 'Cinematic golden hour footage with warm natural lighting.',
        videoUrl: '/videos/sample-3.mp4',
        thumbnail: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=600&auto=format&fit=crop',
        duration: '1:45',
        location: 'Custom Location',
      },
    ],
  },
];

export default clientGalleries;
