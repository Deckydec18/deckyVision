import type { Metadata } from 'next';
import ClientAccess from '@/components/ClientAccess';
import clientGalleries from '@/data/client-index';

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return clientGalleries.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const gallery = clientGalleries.find((g) => g.slug === slug);
  return {
    title: gallery ? `Private Gallery — ${gallery.clientName}` : 'Private Gallery',
    description: 'Access your private aerial photography and videography gallery.',
    robots: { index: false, follow: false },
  };
}

export default async function ClientGalleryPage({ params }: PageProps) {
  // Await params in Next.js 16
  const { slug } = await params;
  
  // Normalize the slug to handle edge cases (trailing slashes, whitespace, etc.)
  // Replace spaces with hyphens for a better client experience
  const normalizedSlug = slug.trim().replace(/\s+/g, '-').toLowerCase();
  const gallery = clientGalleries.find((g) => g.slug.toLowerCase() === normalizedSlug);

  if (!gallery) {
    return (
      <div className="pt-24 pb-20 px-4 min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4 max-w-md">
          <h1 className="font-display text-4xl text-white tracking-wider">
            GALLERY NOT FOUND
          </h1>
          <p className="text-white/70">
            This private gallery link is invalid or has expired.
          </p>
          <div className="pt-4 text-sm text-white/50">
            <p className="mb-2">Please check with your photographer for the correct link.</p>
            <p className="font-mono text-xs bg-dark-800 p-2 rounded">
              Looking for: {normalizedSlug}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return <ClientAccess gallery={gallery} />;
}
