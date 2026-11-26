import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/catalog';
import { EASE_OUT_QUINT, SPRING_INDICATOR } from '../lib/motionTokens';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onShopNow: () => void;
  onExploreBrands: () => void;
  onInspectProduct: (productId: string) => void;
}

export function HeroSection({
  onShopNow,
  onExploreBrands,
  onInspectProduct,
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const glassCardRef = useRef<HTMLDivElement>(null);

  const slide = HERO_SLIDES[activeIndex];

  // Snappy Apple-tuned GSAP entrance + ScrollTrigger parallax
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power4.out', overwrite: 'auto' },
      });

      tl.fromTo(
        '.hero-anim-line',
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.56, stagger: 0.065 }
      )
        .fromTo(
          '.hero-anim-sub',
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45 },
          '-=0.35'
        )
        .fromTo(
          '.hero-anim-cta',
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.42, stagger: 0.055 },
          '-=0.32'
        )
        .fromTo(
          glassCardRef.current,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.48 },
          '-=0.35'
        );

      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { scale: 1.045 },
          { scale: 1, duration: 0.85, ease: 'power3.out' }
        );

        gsap.to(imageWrapRef.current, {
          yPercent: 6.5,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.55,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-label="Featured footwear showcase"
      className="max-w-[var(--spacing-container)] mx-auto px-5 sm:px-8 pt-3 sm:pt-4"
    >
      <div className="relative rounded-[var(--radius-hero)] overflow-hidden min-h-[510px] sm:min-h-[500px] lg:min-h-[535px] bg-surface-hero surface-hairline flex flex-col justify-between sm:justify-center">
        {/* Background Visual Layer */}
        <div
          ref={imageWrapRef}
          className="absolute inset-0 will-change-transform pointer-events-none"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={slide.id}
              initial={{ opacity: 0.25, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.15, scale: 0.99 }}
              transition={{ duration: 0.36, ease: EASE_OUT_QUINT }}
              className="w-full h-full"
            >
              {slide.isFullBleedPhoto ? (
                <>
                  <img
                    src={slide.image}
                    alt={slide.productName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[76%_center] sm:object-right"
                  />
                  {/* Soft editorial studio scrim on left for effortless typography contrast */}
                  <div
                    className="absolute inset-0 bg-gradient-to-b from-surface/92 via-surface-hero/78 to-obsidian/55 sm:bg-gradient-to-r sm:from-surface-hero/95 sm:via-surface-hero/38 sm:to-transparent"
                    aria-hidden="true"
                  />
                </>
              ) : (
                <div className="relative w-full h-full bg-gradient-to-br from-surface via-surface-hero to-charcoal-hover">
                  <div className="absolute right-[6%] top-1/2 -translate-y-1/2 w-[54%] max-w-[540px] hidden sm:flex items-center justify-center">
                    <div className="relative w-full aspect-[4/3] rounded-[var(--radius-hero)] overflow-hidden bg-surface/95 shadow-hero-card p-6 flex items-center justify-center">
                      <img
                        src={slide.image}
                        alt={slide.productName}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain mix-blend-multiply -rotate-[12deg] scale-105"
                      />
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Left Content Column */}
        <div className="relative z-10 w-full px-6 sm:px-12 lg:px-16 pt-10 pb-6 sm:py-16">
          <div className="max-w-[460px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`copy-${slide.id}`}
                initial={{ opacity: 0, y: 10, filter: 'blur(3px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -8, filter: 'blur(2px)' }}
                transition={{ duration: 0.24, ease: EASE_OUT_QUINT }}
              >
                <h1 className="font-display font-bold text-ink text-[clamp(2.65rem,5.2vw,4.35rem)] leading-[1.03] tracking-[var(--tracking-display)] text-balance">
                  <span className="hero-anim-line block">{slide.headlineTop}</span>
                  <span className="hero-anim-line block">
                    {slide.headlineBottom}
                  </span>
                </h1>

                <p className="hero-anim-sub mt-4 sm:mt-5 text-[15px] sm:text-[16px] leading-[1.6] text-ink-strong sm:text-ink-secondary max-w-[330px] sm:max-w-[340px]">
                  {slide.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onShopNow}
                className="hero-anim-cta tactile-press group inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-[var(--radius-control)] bg-ink text-ink-inverse text-[14px] font-semibold tracking-[-0.01em] shadow-control-ink hover:bg-charcoal-hover cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-ink"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 ease-[var(--ease-out-quint)] group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onExploreBrands}
                className="hero-anim-cta tactile-press inline-flex items-center justify-center px-6 sm:px-7 py-3 sm:py-3.5 rounded-[var(--radius-control)] border border-line-strong bg-canvas/80 sm:bg-canvas/60 backdrop-blur-md text-ink text-[14px] font-semibold tracking-[-0.01em] shadow-control hover:bg-canvas hover:border-ink/45 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-ink"
              >
                Explore Brands
              </button>
            </div>
          </div>
        </div>

        {/* Bottom-Right Apple Frosted Glass Showcase Card & Spring Pagination */}
        <div
          ref={glassCardRef}
          className="relative sm:absolute sm:right-8 sm:bottom-7 z-10 px-6 pb-6 sm:p-0 flex flex-col items-end gap-2.5"
        >
          <button
            type="button"
            onClick={() => onInspectProduct(slide.productId)}
            className="tactile-press group text-left px-5 py-3.5 rounded-[var(--radius-card)] bg-obsidian/78 backdrop-blur-xl surface-dark-glass hover:bg-obsidian/92 cursor-pointer min-w-[196px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-inverse"
            aria-label={`Inspect ${slide.productName}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`card-${slide.id}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: EASE_OUT_QUINT }}
              >
                <span className="block text-[11.5px] font-medium text-ink-inverse/65 tracking-[0.01em]">
                  {slide.eyebrow}
                </span>
                <span className="mt-0.5 flex items-center justify-between gap-3 text-[14.5px] font-semibold text-ink-inverse">
                  <span>{slide.productName}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-accent transition-transform duration-200 ease-[var(--ease-out-quint)] group-hover:translate-x-0.5" />
                </span>
              </motion.div>
            </AnimatePresence>
          </button>

          <div
            className="flex items-center gap-1.5 pr-1"
            role="tablist"
            aria-label="Featured hero slides"
          >
            {HERO_SLIDES.map((item, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Show slide ${idx + 1}: ${item.productName}`}
                  onClick={() => setActiveIndex(idx)}
                  className="relative h-2 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-inverse rounded-full"
                >
                  {isCurrent ? (
                    <motion.span
                      layoutId="hero-dot-active"
                      transition={SPRING_INDICATOR}
                      className="block w-5 h-2 rounded-full bg-ink-inverse shadow-dot"
                    />
                  ) : (
                    <span className="block w-2 h-2 rounded-full bg-ink-inverse/45 hover:bg-ink-inverse/80 transition-colors duration-150" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
