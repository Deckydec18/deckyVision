import { ClientGallery } from '@/types';

const clientGalleries: ClientGallery[] = [
  {
    id: 'sara-omrani',
    slug: 'sara-omrani',
    title: 'Sara Omrani — Private Gallery',
    description: 'Your exclusive aerial session footage. Click any clip to view.',
    clientName: 'Sara Omrani',
    shootDate: '2024-12-02',
    coverImage: '/images/thumbnails/Toronto.jpg',
    clips: [
      {
        id: 'sara-video-1',
        title: 'Aerial Session',
        description: 'Your private aerial session footage.',
        videoUrl: 'https://player.vimeo.com/video/1252147481',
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
