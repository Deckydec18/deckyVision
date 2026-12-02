'use client';

import { useRef, useEffect, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
}

export default function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 600,
  className = '',
  once = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold: 0.1, rootMargin: '-60px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once]);

  const directionStyles: Record<string, React.CSSProperties> = {
    up: { transform: isVisible ? 'translateY(0)' : 'translateY(30px)' },
    down: { transform: isVisible ? 'translateY(0)' : 'translateY(-30px)' },
    left: { transform: isVisible ? 'translateX(0)' : 'translateX(30px)' },
    right: { transform: isVisible ? 'translateX(0)' : 'translateX(-30px)' },
    none: {},
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transition: `opacity ${duration}ms ease-out, transform ${duration}ms ease-out`,
        transitionDelay: `${delay * 1000}ms`,
        ...directionStyles[direction],
      }}
    >
      {children}
    </div>
  );
}
