'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { HiLockClosed, HiArrowRight } from 'react-icons/hi2';
import ScrollReveal from '@/components/ScrollReveal';
import clientGalleries from '@/data/client-index';

export default function ClientPage() {
  const [accessCode, setAccessCode] = useState('');

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-4xl mx-auto space-y-16">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/10 border border-gold/20">
              <HiLockClosed className="text-gold text-2xl" />
            </div>
            <h1 className="font-display text-4xl md:text-6xl text-white tracking-wider">
              CLIENT<br />
              <span className="text-gradient-gold">PORTAL</span>
            </h1>
            <p className="text-white/70 text-base max-w-lg mx-auto leading-relaxed">
              Access your private gallery using the unique link or access code provided to you.
              View, enjoy, and download your exclusive aerial content.
            </p>
            <div className="accent-line mx-auto" />
          </div>
        </ScrollReveal>

        {/* Access via link */}
        <ScrollReveal delay={0.1}>
          <div className="p-8 rounded-lg bg-dark-600/50 border border-white/5 space-y-6 text-center">
            <h2 className="font-display text-2xl text-white tracking-wider">
              HAVE A PRIVATE LINK?
            </h2>
            <p className="text-white/70 text-sm">
              If you received a private gallery link, simply navigate to it directly.
              Your link looks like: <code className="text-gold/80 bg-gold/5 px-2 py-1 rounded text-xs">/client/your-session-name</code>
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 max-w-md mx-auto">
              <div className="flex-1 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 text-sm">/client/</span>
                <input
                  type="text"
                  value={accessCode}
                  onChange={(e) => setAccessCode(e.target.value.trimStart().replace(/\s+/g, '-').replace(/[^a-z0-9-]/gi, ''))}
                  placeholder="session-name"
                  className="w-full pl-16 pr-4 py-3.5 bg-dark-700 border border-white/10 rounded-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all text-sm"
                />
              </div>
              <Link
                href={accessCode ? `/client/${accessCode}` : '#'}
                className={`btn-primary !py-3.5 whitespace-nowrap ${!accessCode ? 'opacity-50 pointer-events-none' : ''}`}
              >
                Go <HiArrowRight />
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* How it works */}
        <ScrollReveal delay={0.2}>
          <div className="space-y-8">
            <h2 className="font-display text-2xl text-white tracking-wider text-center">
              HOW IT WORKS
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                {
                  step: '01',
                  title: 'Receive Your Link',
                  description: 'After your session, you\'ll receive a unique private link with an access code.',
                },
                {
                  step: '02',
                  title: 'Enter Access Code',
                  description: 'Click the link and enter your access code to unlock your private gallery.',
                },
                {
                  step: '03',
                  title: 'View & Download',
                  description: 'Browse your exclusive aerial content, watch clips, and download your favorites.',
                },
              ].map((item, i) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="p-6 rounded-lg bg-dark-600/30 border border-white/5 text-center space-y-3"
                >
                  <span className="font-display text-3xl text-gradient-gold">{item.step}</span>
                  <h3 className="text-white font-semibold text-sm">{item.title}</h3>
                  <p className="text-white/65 text-xs leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Demo note */}
        <ScrollReveal delay={0.4}>
          <div className="p-6 rounded-lg border border-gold/10 bg-gold/5 text-center space-y-2">
            <p className="text-gold/80 text-sm font-medium">
              Demo Access
            </p>
            <p className="text-white/70 text-xs">
              Try the demo gallery: <Link href="/client/demo-session-2024" className="text-gold underline underline-offset-2 hover:text-gold-light">/client/demo-session-2024</Link> — Password: <code className="text-gold">demo2024</code>
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
