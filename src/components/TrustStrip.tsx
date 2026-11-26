import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Lock, RefreshCw, ShieldCheck, Truck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const TRUST_ITEMS = [
  {
    icon: Truck,
    title: 'Free Shipping',
    subtitle: 'On orders over $100',
  },
  {
    icon: RefreshCw,
    title: '30-Day Returns',
    subtitle: 'Hassle-free returns',
  },
  {
    icon: ShieldCheck,
    title: '100% Authentic',
    subtitle: 'Genuine branded products',
  },
  {
    icon: Lock,
    title: 'Secure Payments',
    subtitle: 'Safe & encrypted checkout',
  },
];

export function TrustStrip() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.trust-card-anim',
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.045,
          ease: 'power3.out',
          overwrite: 'auto',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 96%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="SoleX shopping guarantees"
      className="max-w-[var(--spacing-container)] mx-auto px-5 sm:px-8 mt-8 sm:mt-10 mb-14 sm:mb-16"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {TRUST_ITEMS.map(({ icon: Icon, title, subtitle }) => (
          <div
            key={title}
            className="trust-card-anim flex items-center gap-4 rounded-[var(--radius-card)] bg-surface-muted surface-hairline px-5 py-5"
          >
            <div className="w-10 h-10 rounded-[var(--radius-control)] bg-canvas border border-line-subtle flex items-center justify-center shrink-0 text-ink-strong">
              <Icon className="w-5 h-5 stroke-[1.65]" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h3 className="font-sans text-[13.5px] font-bold text-ink leading-snug">
                {title}
              </h3>
              <p className="mt-0.5 text-[12px] text-ink-subtle leading-snug">
                {subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
