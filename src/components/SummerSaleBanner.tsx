import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { SUMMER_SALE_IMAGE } from '../data/catalog';

gsap.registerPlugin(ScrollTrigger);

interface SummerSaleBannerProps {
  onShopSale: () => void;
}

export function SummerSaleBanner({ onShopSale }: SummerSaleBannerProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const shoeRef = useRef<HTMLDivElement>(null);
  const discountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (shoeRef.current) {
        gsap.fromTo(
          shoeRef.current,
          { scale: 1.07, y: 10 },
          {
            scale: 1,
            y: -9,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      }

      if (discountRef.current) {
        gsap.fromTo(
          discountRef.current,
          { x: 18, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            overwrite: 'auto',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 90%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="sale-banner"
      ref={sectionRef}
      aria-label="Summer Sale up to 40 percent off"
      className="max-w-[var(--spacing-container)] mx-auto px-5 sm:px-8 mt-12 sm:mt-14"
    >
      <div className="relative rounded-[var(--radius-hero)] overflow-hidden bg-obsidian-deep min-h-[250px] lg:min-h-[272px] grid grid-cols-1 lg:grid-cols-12 items-center px-7 sm:px-11 lg:px-14 py-9 lg:py-0 shadow-banner">
        {/* Left Copy Column */}
        <div className="relative z-10 lg:col-span-4 flex flex-col items-start">
          <span className="text-[11px] font-semibold tracking-[var(--tracking-micro)] text-accent">
            LIMITED TIME ONLY
          </span>
          <h2 className="mt-2 font-display text-[32px] sm:text-[38px] font-bold tracking-[-0.025em] leading-[1.08] text-ink-inverse">
            Summer Sale
          </h2>
          <p className="mt-2 text-[14px] text-ink-inverse/70 leading-relaxed">
            Up to 40% off on selected items
          </p>

          <button
            type="button"
            onClick={onShopSale}
            className="tactile-press group mt-6 inline-flex items-center gap-2.5 px-6 py-3 rounded-[var(--radius-control)] bg-canvas text-ink text-[13.5px] font-semibold hover:bg-accent-light/95 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-deep focus-visible:ring-canvas"
          >
            <span>Shop the Sale</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 ease-[var(--ease-out-quint)] group-hover:translate-x-1" />
          </button>
        </div>

        {/* Center Water-Splash Sneakers Visual */}
        <div className="relative lg:col-span-5 h-[190px] sm:h-[230px] lg:h-[272px] flex items-center justify-center my-4 lg:my-0">
          <div
            ref={shoeRef}
            className="relative w-full h-full flex items-center justify-center will-change-transform"
          >
            <img
              src={SUMMER_SALE_IMAGE}
              alt="Matte black athletic sneakers in dynamic water splash"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain scale-105"
            />
            {/* Seamless radial edge blend into pitch-black canvas */}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-obsidian-deep via-transparent to-obsidian-deep opacity-90"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-obsidian-deep/60 via-transparent to-obsidian-deep/70"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Right Brushed Gold 40% OFF Display */}
        <div
          ref={discountRef}
          className="relative z-10 lg:col-span-3 flex items-center justify-start lg:justify-end select-none"
        >
          <div className="inline-flex items-center gap-2">
            <span className="font-display font-extrabold text-[84px] sm:text-[104px] lg:text-[118px] leading-[0.82] tracking-[-0.045em] text-champagne-metallic tabular-nums">
              40
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-[34px] sm:text-[42px] lg:text-[46px] text-champagne-metallic leading-[0.9]">
                %
              </span>
              <span className="font-display font-bold text-[22px] sm:text-[26px] lg:text-[30px] tracking-[0.04em] text-champagne-metallic leading-[1.05]">
                OFF
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
