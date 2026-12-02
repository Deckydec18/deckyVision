import Link from 'next/link';
import { HiArrowRight, HiCamera, HiFilm, HiBuildingOffice2, HiUserGroup } from 'react-icons/hi2';
import Hero from '@/components/Hero';
import ScrollReveal from '@/components/ScrollReveal';
import siteConfig from '@/data/site-config';
import galleries from '@/data/galleries';

const iconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  landscape: HiCamera,
  video: HiFilm,
  building: HiBuildingOffice2,
  private: HiUserGroup,
};

export default function HomePage() {
  const featuredGalleries = galleries.filter((g) => g.featured).slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <section className="section-padding bg-dark-900">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <ScrollReveal direction="left">
              <div className="relative">
                <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
                  <img
                    src={siteConfig.aboutImage}
                    alt="Drone pilot at work"
                    width={800}
                    height={1000}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 to-transparent" />
                </div>
                {/* Decorative accent */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 border border-gold/20 rounded-lg -z-10" />
                <div className="absolute -top-4 -left-4 w-16 h-16 border border-gold/10 rounded-lg -z-10" />
              </div>
            </ScrollReveal>

            {/* Text */}
            <ScrollReveal direction="right" delay={0.2}>
              <div className="space-y-6">
                <div className="space-y-3">
                  <span className="text-gold text-xs font-medium tracking-[0.3em] uppercase">
                    About
                  </span>
                  <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white tracking-wider">
                    THE PILOT BEHIND<br />
                    <span className="text-gradient-gold">THE LENS</span>
                  </h2>
                  <p className="text-gold/70 text-sm font-medium tracking-wider uppercase">
                    Aspiring &amp; Affordable
                  </p>
                  <div className="accent-line" />
                </div>

                {siteConfig.about.split('\n\n').map((paragraph, i) => (
                  <p key={i} className="text-white/60 leading-relaxed">
                    {paragraph}
                  </p>
                ))}

                <div className="pt-4">
                  <Link href="/gallery" className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors group">
                    <span className="text-sm font-medium tracking-wider uppercase">
                      View my portfolio
                    </span>
                    <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Featured Work Section */}
      <section className="section-padding bg-dark-800">
        <div className="container-wide space-y-12">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div className="space-y-3">
                <span className="text-gold text-xs font-medium tracking-[0.3em] uppercase">
                  Portfolio
                </span>
                <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white tracking-wider">
                  FEATURED WORK
                </h2>
                <div className="accent-line" />
              </div>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 text-white/60 hover:text-gold transition-colors group text-sm"
              >
                View all galleries
                <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </ScrollReveal>

          {/* Featured gallery cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredGalleries.map((gallery, i) => (
              <ScrollReveal key={gallery.id} delay={i * 0.15}>
                <Link
                  href="/gallery"
                  className="group block relative aspect-[3/4] rounded-lg overflow-hidden card-hover"
                >
                  <img
                    src={gallery.coverImage}
                    alt={gallery.title}
                    width={600}
                    height={800}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 space-y-3">
                    <span className="text-gold text-xs font-medium tracking-wider uppercase">
                      {gallery.category}
                    </span>
                    <h3 className="font-display text-2xl text-white tracking-wider">
                      {gallery.title}
                    </h3>
                    <p className="text-white/70 text-sm line-clamp-2">
                      {gallery.description}
                    </p>
                    <div className="flex items-center gap-2 text-white/65 text-xs group-hover:text-gold transition-colors">
                      <span>{gallery.clips.length} clips</span>
                      <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-dark-900">
        <div className="container-wide space-y-12">
          <ScrollReveal>
            <div className="text-center space-y-3 max-w-2xl mx-auto">
              <span className="text-gold text-xs font-medium tracking-[0.3em] uppercase">
                Services
              </span>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white tracking-wider">
                WHAT I OFFER
              </h2>
              <div className="accent-line mx-auto" />
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.services.map((service, i) => {
              const Icon = iconMap[service.icon] || HiCamera;
              return (
                <ScrollReveal key={service.title} delay={i * 0.1}>
                  <div className="group p-8 rounded-lg bg-dark-600/50 border border-white/5 hover:border-gold/20 transition-all duration-500 card-hover text-center space-y-4">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold/10 text-gold group-hover:bg-gold/20 transition-colors duration-300">
                      <Icon size={24} />
                    </div>
                    <h3 className="font-display text-xl text-white tracking-wider">
                      {service.title}
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-dark-800 via-dark-700 to-dark-800" />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/50 to-dark-900/50" />
        <div className="relative container-wide">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '4K', label: 'Resolution' },
              { value: 'DJI', label: 'Mini 4K' },
              { value: '100%', label: 'Dedication' },
              { value: '£', label: 'Budget-Friendly' },
            ].map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 0.1}>
                <div className="space-y-2">
                  <p className="font-display text-4xl md:text-5xl text-gradient-gold tracking-wider">
                    {stat.value}
                  </p>
                  <p className="text-white/65 text-sm tracking-wider uppercase">
                    {stat.label}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-dark-800">
        <div className="container-wide">
          <ScrollReveal>
            <div className="relative rounded-xl overflow-hidden p-12 md:p-20 text-center">
              {/* Background */}
              <div className="absolute inset-0">
                <img
                  src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80&auto=format&fit=crop"
                  alt=""
                  width={1200}
                  height={800}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-20"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/80 to-dark-900/60" />
              </div>

              {/* Content */}
              <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
                <h2 className="font-display text-3xl md:text-5xl text-white tracking-wider">
                  READY TO SEE YOUR WORLD<br />
                  <span className="text-gradient-gold">FROM A NEW PERSPECTIVE?</span>
                </h2>
                <p className="text-white/60 leading-relaxed">
                  I&apos;m building my portfolio and offering my services at reduced rates while I gain experience. If you&apos;re looking for aerial content on a budget, let&apos;s work together — I&apos;d love to hear your vision.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                  <Link href="/contact" className="btn-primary">
                    Get in Touch
                  </Link>
                  <Link href="/gallery" className="btn-secondary">
                    View Portfolio
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
