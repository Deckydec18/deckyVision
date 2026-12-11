'use client';

import { useState } from 'react';
import { HiEnvelope, HiMapPin, HiClock, HiArrowRight, HiClipboard, HiCheck } from 'react-icons/hi2';
import { FaInstagram, FaYoutube, FaVimeoV } from 'react-icons/fa6';
import ScrollReveal from '@/components/ScrollReveal';
import siteConfig from '@/data/site-config';

const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent('Project enquiry — Deckyvision')}`;

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (e.g. insecure context) — the mailto link still works.
    }
  };

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <ScrollReveal>
          <div className="space-y-4 max-w-2xl">
            <span className="kicker">Get in Touch</span>
            <h1 className="font-display text-4xl md:text-6xl text-white tracking-wide">
              LET&apos;S WORK <span className="text-gold">TOGETHER</span>
            </h1>
            <p className="text-white/70 text-base leading-relaxed">
              Whether it&apos;s a small-business promo, a real estate flyover, a private session,
              or a creative project — tell me about your vision and I&apos;ll get back to you
              within a day.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Direct email */}
          <ScrollReveal className="lg:col-span-3" delay={0.1}>
            <div className="p-8 md:p-12 rounded-lg bg-dark-600/50 border border-white/5 space-y-6">
              <div className="space-y-3">
                <h2 className="font-display text-2xl md:text-3xl text-white tracking-wide">
                  START A PROJECT
                </h2>
                <p className="text-white/70 leading-relaxed">
                  Send me an email with your location, timeline, and what you have in mind.
                  A few reference photos or links help too — but a rough idea is plenty to
                  get the conversation going.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <a href={mailtoHref} className="btn-primary">
                  <HiEnvelope size={18} />
                  Email Me
                  <HiArrowRight />
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="btn-secondary"
                  aria-live="polite"
                >
                  {copied ? (
                    <>
                      <HiCheck size={18} className="text-gold" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <HiClipboard size={18} />
                      Copy Address
                    </>
                  )}
                </button>
              </div>

              <p className="text-white/60 text-sm">
                Prefer to write directly?{' '}
                <a href={mailtoHref} className="text-gold hover:text-gold-light transition-colors underline underline-offset-4">
                  {siteConfig.email}
                </a>
              </p>
            </div>
          </ScrollReveal>

          {/* Contact Info Sidebar */}
          <ScrollReveal className="lg:col-span-2" delay={0.2} direction="right">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="p-5 rounded-lg bg-dark-600/50 border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                      <HiEnvelope size={18} />
                    </div>
                    <div>
                      <p className="text-white/65 text-[13px] uppercase tracking-wider">Email</p>
                      <p className="text-white text-sm">{siteConfig.email}</p>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-lg bg-dark-600/50 border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                      <HiMapPin size={18} />
                    </div>
                    <div>
                      <p className="text-white/65 text-[13px] uppercase tracking-wider">Based In</p>
                      <p className="text-white text-sm">Glasgow, Scotland</p>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-lg bg-dark-600/50 border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                      <HiClock size={18} />
                    </div>
                    <div>
                      <p className="text-white/65 text-[13px] uppercase tracking-wider">Availability</p>
                      <p className="text-white text-sm">Sat — Sun, 7am — 7pm</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social links — only render profiles that exist */}
              {(siteConfig.social.instagram || siteConfig.social.youtube || siteConfig.social.vimeo) && (
                <div className="space-y-4">
                  <h3 className="font-display text-lg text-white/80 tracking-wide uppercase">
                    Follow My Work
                  </h3>
                  <div className="flex items-center gap-3">
                    {siteConfig.social.instagram && (
                      <a
                        href={siteConfig.social.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-lg bg-dark-600/50 border border-white/5 text-white/60 hover:text-gold hover:border-gold/20 transition-colors duration-300"
                        aria-label="Instagram"
                      >
                        <FaInstagram size={20} />
                      </a>
                    )}
                    {siteConfig.social.youtube && (
                      <a
                        href={siteConfig.social.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-lg bg-dark-600/50 border border-white/5 text-white/60 hover:text-gold hover:border-gold/20 transition-colors duration-300"
                        aria-label="YouTube"
                      >
                        <FaYoutube size={20} />
                      </a>
                    )}
                    {siteConfig.social.vimeo && (
                      <a
                        href={siteConfig.social.vimeo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-lg bg-dark-600/50 border border-white/5 text-white/60 hover:text-gold hover:border-gold/20 transition-colors duration-300"
                        aria-label="Vimeo"
                      >
                        <FaVimeoV size={20} />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
