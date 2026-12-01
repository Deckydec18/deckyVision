import type { Metadata } from 'next';
import ClientAccess from '@/components/ClientAccess';
import clientGalleries from '@/data/client-galleries';

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return clientGalleries.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const gallery = clientGalleries.find((g) => g.slug === params.slug);
  return {
    title: gallery ? `Private Gallery — ${gallery.clientName}` : 'Private Gallery',
    description: 'Access your private aerial photography and videography gallery.',
    robots: { index: false, follow: false },
  };
}

export default function ClientGalleryPage({ params }: PageProps) {
  const gallery = clientGalleries.find((g) => g.slug === params.slug);

  if (!gallery) {
    return (
      <div className="pt-24 pb-20 px-4 min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="font-display text-4xl text-white tracking-wider">
            GALLERY NOT FOUND
          </h1>
          <p className="text-white/50">
            This private gallery link is invalid or has expired.
          </p>
        </div>
      </div>
    );
  }

  return <ClientAccess gallery={gallery} />;
}
