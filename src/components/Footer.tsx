import Link from 'next/link';
import { FaInstagram, FaYoutube, FaVimeoV } from 'react-icons/fa6';
import { HiEnvelope } from 'react-icons/hi2';
import siteConfig from '@/data/site-config';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-display text-3xl tracking-wider text-white">
                {siteConfig.name.toUpperCase()}
              </span>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed max-w-sm">
              {siteConfig.tagline}, based in Glasgow, Scotland.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-display text-lg tracking-wider text-white/80 uppercase">
              Navigate
            </h3>
            <nav className="flex flex-col gap-2">
              {[
                { href: '/', label: 'Home' },
                { href: '/gallery', label: 'Gallery' },
                { href: '/contact', label: 'Contact' },
                { href: '/client', label: 'Client Portal' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-white/70 text-sm hover:text-gold transition-colors duration-200 w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Connect */}
          <div className="space-y-4">
            <h3 className="font-display text-lg tracking-wider text-white/80 uppercase">
              Connect
            </h3>
            <div className="flex items-center gap-4">
              {siteConfig.social.instagram && (
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-white/5 text-white/60 hover:text-gold hover:bg-white/10 transition-colors duration-300"
                  aria-label="Instagram"
                >
                  <FaInstagram size={18} />
                </a>
              )}
              {siteConfig.social.youtube && (
                <a
                  href={siteConfig.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-white/5 text-white/60 hover:text-gold hover:bg-white/10 transition-colors duration-300"
                  aria-label="YouTube"
                >
                  <FaYoutube size={18} />
                </a>
              )}
              {siteConfig.social.vimeo && (
                <a
                  href={siteConfig.social.vimeo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-white/5 text-white/60 hover:text-gold hover:bg-white/10 transition-all duration-300"
                  aria-label="Vimeo"
                >
                  <FaVimeoV size={18} />
                </a>
              )}
              <a
                href={`mailto:${siteConfig.email}`}
                className="p-3 rounded-full bg-white/5 text-white/60 hover:text-gold hover:bg-white/10 transition-all duration-300"
                aria-label="Email"
              >
                <HiEnvelope size={18} />
              </a>
            </div>
            <p className="text-white/65 text-sm">
              {siteConfig.email}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-white/40 text-xs">
            Aerial storytelling from Scotland
          </p>
        </div>
      </div>
    </footer>
  );
}
