import Link from 'next/link';
import Image from 'next/image';
import { HiArrowRight, HiCamera, HiFilm, HiBuildingOffice2, HiUserGroup } from 'react-icons/hi2';
import Hero from '@/components/Hero';
import ScrollReveal from '@/components/ScrollReveal';
import siteConfig from '@/data/site-config';
import galleries from '@/data';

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
            <ScrollReveal direction="left">
              <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
                <Image
                  src={siteConfig.aboutImage}
                  alt="Aerial view of the Scottish coastline captured by Deckyvision"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/40 to-transparent" />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.1}>
              <div className="space-y-6">
                <div className="space-y-3">
                  <span className="kicker">About</span>
                  <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white tracking-wide">
                    THE PILOT BEHIND <span className="text-gold">THE LENS</span>
                  </h2>
                </div>

                {siteConfig.about.split('\n\n').map((paragraph, i) => (
                  <p key={i} className="text-white/70 leading-relaxed">
                    {paragraph}
                  </p>
                ))}

                <div className="pt-2">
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
                <span className="kicker">Portfolio</span>
                <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white tracking-wide">
                  FEATURED WORK
                </h2>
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredGalleries.map((gallery, i) => (
              <ScrollReveal key={gallery.id} delay={i * 0.1}>
                <Link
                  href="/gallery"
                  className="group block relative aspect-[3/4] rounded-lg overflow-hidden card-hover"
                >
                  <Image
                    src={gallery.coverImage}
                    alt={gallery.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 space-y-3">
                    <span className="text-gold text-[13px] font-medium tracking-wider uppercase">
                      {gallery.category}
                    </span>
                    <h3 className="font-display text-2xl text-white tracking-wide">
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
              <span className="kicker">Services</span>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white tracking-wide">
                WHAT I OFFER
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.services.map((service, i) => {
              const Icon = iconMap[service.icon] || HiCamera;
              return (
                <ScrollReveal key={service.title} delay={i * 0.05}>
                  <div className="p-8 rounded-lg bg-dark-600/50 border border-white/5 hover:border-gold/20 transition-colors duration-300 text-center space-y-4">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold/10 text-gold">
                      <Icon size={24} />
                    </div>
                    <h3 className="font-display text-xl text-white tracking-wide">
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

      {/* CTA Section */}
      <section className="section-padding bg-dark-800">
        <div className="container-wide">
          <ScrollReveal>
            <div className="relative rounded-lg overflow-hidden p-12 md:p-20 text-center">
              <div className="absolute inset-0">
                <Image
                  src="/images/thumbnails/Toronto.jpg"
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-cover opacity-20"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/80 to-dark-900/60" />
              </div>

              <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
                <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white text-balance leading-tight">
                  Ready to see your world from a <span className="text-gold">new perspective?</span>
                </h2>
                <p className="text-white/70 leading-relaxed">
                  Tell me about your project — the location, the story, the feeling you&apos;re after — and let&apos;s plan your shoot.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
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
