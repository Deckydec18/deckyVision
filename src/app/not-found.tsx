import Link from 'next/link';
import { HiArrowLeft } from 'react-icons/hi2';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center space-y-6 max-w-lg">
        <p className="font-display text-[8rem] leading-none text-gradient-gold tracking-wider">
          404
        </p>
        <h1 className="font-display text-3xl text-white tracking-wider">
          LOST IN THE SKY
        </h1>
        <p className="text-white/70 leading-relaxed">
          This page has drifted out of range. Let&apos;s get you back on course.
        </p>
        <div className="flex items-center justify-center gap-4 pt-4">
          <Link href="/" className="btn-primary">
            <HiArrowLeft />
            Back to Home
          </Link>
          <Link href="/gallery" className="btn-secondary">
            View Gallery
          </Link>
        </div>
      </div>
    </div>
  );
}
