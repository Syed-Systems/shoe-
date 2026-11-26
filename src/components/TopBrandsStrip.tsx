import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { BRANDS } from '../data/catalog';
import type { BrandId } from '../lib/storeLogic';
import { SPRING_INDICATOR } from '../lib/motionTokens';
import { BrandMark } from './BrandLogos';

gsap.registerPlugin(ScrollTrigger);

interface TopBrandsStripProps {
  selectedBrand: BrandId | null;
  onSelectBrand: (brand: BrandId | null) => void;
  onViewAll: () => void;
}

export function TopBrandsStrip({
  selectedBrand,
  onSelectBrand,
  onViewAll,
}: TopBrandsStripProps) {
  const stripRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !stripRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.brand-item-anim',
        { y: 10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.035,
          ease: 'power3.out',
          overwrite: 'auto',
          scrollTrigger: {
            trigger: stripRef.current,
            start: 'top 95%',
            once: true,
          },
        }
      );
    }, stripRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="brands"
      ref={stripRef}
      aria-label="Top footwear brands"
      className="max-w-[var(--spacing-container)] mx-auto px-5 sm:px-8 mt-5"
    >
      <div className="bg-canvas rounded-[var(--radius-panel)] surface-hairline px-5 sm:px-7 py-3.5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center justify-between w-full md:w-auto">
          <h2 className="text-[12.5px] font-bold tracking-[var(--tracking-eyebrow)] text-ink whitespace-nowrap shrink-0">
            TOP BRANDS
          </h2>
          <button
            type="button"
            onClick={onViewAll}
            className="tactile-press md:hidden text-[12.5px] font-semibold text-ink-muted hover:text-ink cursor-pointer whitespace-nowrap"
          >
            View all
          </button>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 items-center justify-items-center gap-2 sm:gap-5 flex-1 w-full md:w-auto max-w-[820px]">
          {BRANDS.map((brand) => {
            const isActive = selectedBrand === brand.id;
            return (
              <button
                key={brand.id}
                type="button"
                onClick={() => onSelectBrand(isActive ? null : brand.id)}
                aria-pressed={isActive}
                aria-label={`Filter by ${brand.label}`}
                className={`brand-item-anim tactile-press relative flex items-center justify-center px-3.5 py-2 rounded-[var(--radius-control)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                  isActive
                    ? 'text-ink-inverse'
                    : 'text-ink-strong opacity-80 hover:opacity-100 hover:bg-surface'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="brand-active-pill"
                    transition={SPRING_INDICATOR}
                    className="absolute inset-0 rounded-[var(--radius-control)] bg-ink shadow-pill-active"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">
                  <BrandMark brand={brand.id} className="h-8 w-auto" />
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="tactile-press hidden md:inline-flex items-center text-[12.5px] font-semibold text-ink-secondary hover:text-ink cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm"
        >
          View all
        </button>
      </div>
    </section>
  );
}
