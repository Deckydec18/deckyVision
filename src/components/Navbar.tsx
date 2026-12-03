'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HiBars3, HiXMark } from 'react-icons/hi2';
import siteConfig from '@/data/site-config';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/client', label: 'Client Portal' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const menuId = 'mobile-menu';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const query = window.matchMedia('(min-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setIsOpen(false);
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled
            ? 'glass-dark py-3 shadow-lg shadow-black/20'
            : 'bg-transparent py-5'
        )}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="relative z-10 group">
            <span className="font-display text-2xl md:text-3xl tracking-wider text-white group-hover:text-gold transition-colors duration-300">
              {siteConfig.name.toUpperCase()}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-300',
                  pathname === link.href
                    ? 'text-gold'
                    : 'text-white/70 hover:text-white'
                )}
              >
                {link.label}
                {pathname === link.href && (
                  <div className="absolute bottom-0 left-4 right-4 h-px bg-gold" />
                )}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative z-10 p-2 text-white hover:text-gold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls={menuId}
          >
            {isOpen ? <HiXMark size={24} /> : <HiBars3 size={24} />}
          </button>
        </nav>
      </header>

      <div
        id={menuId}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!isOpen}
        className={cn(
          'fixed inset-0 z-40 flex flex-col items-center justify-center',
          'bg-dark-950/95 backdrop-blur-2xl md:hidden',
          'transition-all duration-300',
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-gold/[0.06] via-transparent to-dark-950"
        />
        <nav className="relative flex flex-col items-center gap-6 px-6 py-24">
          {navLinks.map((link, i) => (
            <div
              key={link.href}
              className={cn(
                'transition-all duration-300',
                isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              )}
              style={{ transitionDelay: isOpen ? `${i * 100}ms` : '0ms' }}
            >
              <Link
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  'font-display text-4xl tracking-wider transition-colors duration-300',
                  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold',
                  pathname === link.href ? 'text-gold' : 'text-white hover:text-gold'
                )}
              >
                {link.label.toUpperCase()}
              </Link>
            </div>
          ))}
        </nav>
        <div className="relative mt-10 px-6 text-center">
          <a
            href={`mailto:${siteConfig.email}`}
            onClick={() => setIsOpen(false)}
            className="text-xs tracking-wider text-white/45 hover:text-gold transition-colors"
          >
            {siteConfig.email}
          </a>
        </div>
      </div>
    </>
  );
}
