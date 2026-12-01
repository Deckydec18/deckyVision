'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiEnvelope, HiMapPin, HiPhone, HiArrowRight } from 'react-icons/hi2';
import { FaInstagram, FaYoutube, FaVimeoV } from 'react-icons/fa6';
import ScrollReveal from '@/components/ScrollReveal';
import siteConfig from '@/data/site-config';

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    project: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);

    // Simulate form submission (replace with Formspree, Netlify Forms, etc.)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setSending(false);
    setSubmitted(true);
    setFormState({ name: '', email: '', project: '', message: '' });
  };

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <ScrollReveal>
          <div className="space-y-4 max-w-2xl">
            <span className="text-gold text-xs font-medium tracking-[0.3em] uppercase">
              Get in Touch
            </span>
            <h1 className="font-display text-4xl md:text-6xl text-white tracking-wider">
              LET&apos;S CREATE<br />
              <span className="text-gradient-gold">SOMETHING EPIC</span>
            </h1>
            <p className="text-white/50 text-base leading-relaxed">
              Have a project in mind? Whether it&apos;s a commercial shoot, real estate flyover,
              private session, or creative collaboration — I&apos;d love to hear about it.
            </p>
            <div className="accent-line" />
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Contact Form */}
          <ScrollReveal className="lg:col-span-3" delay={0.1}>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-12 rounded-lg bg-dark-600/50 border border-gold/20 text-center space-y-4"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/10 border border-gold/20">
                  <svg className="w-8 h-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-display text-2xl text-white tracking-wider">
                  MESSAGE SENT
                </h3>
                <p className="text-white/60">
                  Thanks for reaching out! I&apos;ll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-secondary mt-4"
                >
                  Send Another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-white/60 text-sm font-medium">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                      placeholder="Your name"
                      className="w-full px-4 py-3.5 bg-dark-600 border border-white/10 rounded-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-white/60 text-sm font-medium">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3.5 bg-dark-600 border border-white/10 rounded-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="project" className="text-white/60 text-sm font-medium">
                    Project Type
                  </label>
                  <select
                    id="project"
                    value={formState.project}
                    onChange={(e) => setFormState((s) => ({ ...s, project: e.target.value }))}
                    className="w-full px-4 py-3.5 bg-dark-600 border border-white/10 rounded-sm text-white focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-transparent transition-all appearance-none"
                  >
                    <option value="" className="bg-dark-600">Select a project type</option>
                    <option value="landscape" className="bg-dark-600">Landscape / Nature</option>
                    <option value="realestate" className="bg-dark-600">Real Estate</option>
                    <option value="commercial" className="bg-dark-600">Commercial / Brand</option>
                    <option value="event" className="bg-dark-600">Event Coverage</option>
                    <option value="private" className="bg-dark-600">Private Session</option>
                    <option value="other" className="bg-dark-600">Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-white/60 text-sm font-medium">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formState.message}
                    onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                    placeholder="Tell me about your project, location, timeline, and vision..."
                    className="w-full px-4 py-3.5 bg-dark-600 border border-white/10 rounded-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-transparent transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {sending ? (
                    <>
                      <div className="w-4 h-4 border-2 border-dark-900/30 border-t-dark-900 rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <HiArrowRight />
                    </>
                  )}
                </button>
              </form>
            )}
          </ScrollReveal>

          {/* Contact Info Sidebar */}
          <ScrollReveal className="lg:col-span-2" delay={0.3} direction="right">
            <div className="space-y-8">
              {/* Info cards */}
              <div className="space-y-4">
                <div className="p-5 rounded-lg bg-dark-600/50 border border-white/5 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                      <HiEnvelope size={18} />
                    </div>
                    <div>
                      <p className="text-white/40 text-xs uppercase tracking-wider">Email</p>
                      <p className="text-white text-sm">{siteConfig.email}</p>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-lg bg-dark-600/50 border border-white/5 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                      <HiMapPin size={18} />
                    </div>
                    <div>
                      <p className="text-white/40 text-xs uppercase tracking-wider">Based In</p>
                      <p className="text-white text-sm">Available Worldwide</p>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-lg bg-dark-600/50 border border-white/5 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                      <HiPhone size={18} />
                    </div>
                    <div>
                      <p className="text-white/40 text-xs uppercase tracking-wider">Availability</p>
                      <p className="text-white text-sm">Mon — Sat, 7am — 7pm</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social links */}
              <div className="space-y-4">
                <h3 className="font-display text-lg text-white/80 tracking-wider uppercase">
                  Follow My Work
                </h3>
                <div className="flex items-center gap-3">
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg bg-dark-600/50 border border-white/5 text-white/60 hover:text-gold hover:border-gold/20 transition-all duration-300"
                    aria-label="Instagram"
                  >
                    <FaInstagram size={20} />
                  </a>
                  <a
                    href={siteConfig.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg bg-dark-600/50 border border-white/5 text-white/60 hover:text-gold hover:border-gold/20 transition-all duration-300"
                    aria-label="YouTube"
                  >
                    <FaYoutube size={20} />
                  </a>
                  <a
                    href={siteConfig.social.vimeo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg bg-dark-600/50 border border-white/5 text-white/60 hover:text-gold hover:border-gold/20 transition-all duration-300"
                    aria-label="Vimeo"
                  >
                    <FaVimeoV size={20} />
                  </a>
                </div>
              </div>

              {/* Drone specs badge */}
              <div className="p-6 rounded-lg border border-gold/10 bg-gold/5 space-y-3">
                <h3 className="font-display text-lg text-gold tracking-wider">
                  EQUIPMENT
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-white/50">Drone</span>
                    <span className="text-white">DJI Mini 4K</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/50">Resolution</span>
                    <span className="text-white">4K UHD</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/50">Sensor</span>
                    <span className="text-white">1/2.3&quot; CMOS</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/50">Max Flight</span>
                    <span className="text-white">31 min</span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
