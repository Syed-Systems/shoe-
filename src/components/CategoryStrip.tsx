import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { CATEGORIES } from '../data/catalog';
import type { CategoryId } from '../lib/storeLogic';
import { SPRING_INDICATOR } from '../lib/motionTokens';

gsap.registerPlugin(ScrollTrigger);

interface CategoryStripProps {
  selectedCategory: CategoryId | null;
  onSelectCategory: (category: CategoryId | null) => void;
}

export function CategoryStrip({
  selectedCategory,
  onSelectCategory,
}: CategoryStripProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cat-card-anim',
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.44,
          stagger: 0.038,
          ease: 'power3.out',
          overwrite: 'auto',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 99%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="categories"
      ref={sectionRef}
      aria-labelledby="category-heading"
      className="max-w-[var(--spacing-container)] mx-auto px-5 sm:px-8 mt-9 sm:mt-11"
    >
      <div className="flex items-center justify-between mb-4">
        <h2
          id="category-heading"
          className="text-[13px] font-bold tracking-[var(--tracking-eyebrow)] text-ink"
        >
          SHOP BY CATEGORY
        </h2>
        {selectedCategory && (
          <button
            type="button"
            onClick={() => onSelectCategory(null)}
            className="tactile-press text-[12.5px] font-medium text-ink-muted hover:text-ink underline underline-offset-4 cursor-pointer"
          >
            All categories
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3.5">
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() =>
                onSelectCategory(isActive ? null : category.id)
              }
              aria-pressed={isActive}
              className={`cat-card-anim hover-lift-card tactile-press group relative flex flex-col items-center rounded-[var(--radius-card)] p-2.5 pb-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                isActive ? 'bg-surface-subtle' : 'bg-surface'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="category-active-ring"
                  transition={SPRING_INDICATOR}
                  className="pointer-events-none absolute inset-0 rounded-[var(--radius-card)] ring-[1.5px] ring-ink"
                  aria-hidden="true"
                />
              )}
              <div className="w-full aspect-[4/3] flex items-center justify-center overflow-hidden rounded-[var(--radius-inner)]">
                <img
                  src={category.image}
                  alt={category.label}
                  referrerPolicy="no-referrer"
                  className="hover-zoom-shoe w-full h-full object-contain mix-blend-multiply"
                />
              </div>
              <span
                className={`mt-2 text-[12.5px] font-semibold tracking-[-0.01em] whitespace-nowrap ${
                  isActive ? 'text-ink' : 'text-ink-strong'
                }`}
              >
                {category.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
