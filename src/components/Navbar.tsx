import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Heart,
  Menu,
  Package,
  Search,
  ShoppingCart,
  User,
  X,
} from 'lucide-react';
import type { NavSection } from '../lib/storeLogic';
import {
  EASE_OUT_QUINT,
  SPRING_INDICATOR,
  SPRING_SNAPPY,
} from '../lib/motionTokens';
import { SoleXLogo } from './BrandLogos';

interface NavbarProps {
  activeNav: NavSection;
  onSelectNav: (section: NavSection) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
  onOpenAccount: () => void;
}

const NAV_ITEMS: { id: NavSection; label: string; isAccent?: boolean }[] = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Shop' },
  { id: 'men', label: 'Men' },
  { id: 'women', label: 'Women' },
  { id: 'kids', label: 'Kids' },
  { id: 'brands', label: 'Brands' },
  { id: 'sale', label: 'Sale', isAccent: true },
];

export function Navbar({
  activeNav,
  onSelectNav,
  cartCount,
  wishlistCount,
  onOpenSearch,
  onOpenWishlist,
  onOpenCart,
  onOpenAccount,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 18);
      if (progressBarRef.current) {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (section: NavSection) => {
    onSelectNav(section);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Slim Announcement Bar matching reference */}
      <div className="bg-obsidian text-ink-inverse/90 text-[11px] sm:text-[12px] leading-none py-2.5 px-3 sm:px-4">
        <div className="max-w-[var(--spacing-container)] mx-auto flex items-center justify-center gap-1.5 sm:gap-2 tracking-[0.01em]">
          <Package
            className="w-3.5 h-3.5 text-accent shrink-0"
            aria-hidden="true"
          />
          <p className="font-medium whitespace-nowrap">
            Free shipping on all orders over $100
            <span className="mx-2 sm:mx-2.5 text-ink-inverse/30" aria-hidden="true">
              |
            </span>
            Easy 30-day returns
          </p>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header
        className={`sticky top-0 z-40 w-full transition-[background-color,box-shadow,border-color] duration-250 ease-[var(--ease-out-quint)] ${
          scrolled
            ? 'bg-canvas/88 backdrop-blur-xl border-b border-line-subtle shadow-nav-scrolled'
            : 'bg-canvas border-b border-line-subtle'
        }`}
      >
        <div className="max-w-[var(--spacing-container)] mx-auto px-5 sm:px-8 h-[var(--spacing-header)] flex items-center justify-between gap-6">
          {/* Left: Brand Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="tactile-press md:hidden inline-flex items-center justify-center w-10 h-10 -ml-2 rounded-[var(--radius-inner)] text-ink hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              aria-label={
                mobileMenuOpen
                  ? 'Close navigation menu'
                  : 'Open navigation menu'
              }
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
              }}
              aria-label="SoleX Home"
              className="tactile-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm"
            >
              <SoleXLogo className="text-[24px] sm:text-[26px]" />
            </a>
          </div>

          {/* Center: Clean Single-Line Nav Links with Apple Shared-Element Spring Underline */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ease-[var(--ease-out-quint)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm ${
                    item.isAccent
                      ? isActive
                        ? 'text-sale-hover font-semibold'
                        : 'text-sale hover:text-sale-hover'
                      : isActive
                        ? 'text-ink font-semibold'
                        : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={SPRING_INDICATOR}
                      className={`absolute left-0 right-0 -bottom-[1px] h-[2px] rounded-full ${
                        item.isAccent ? 'bg-sale' : 'bg-ink'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Tactile Action Icons */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search footwear catalog"
              className="tactile-press inline-flex items-center justify-center w-10 h-10 rounded-full text-ink-strong hover:bg-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <Search className="w-[19px] h-[19px] stroke-[1.75]" />
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={`Open wishlist (${wishlistCount} saved)`}
              className="tactile-press relative inline-flex items-center justify-center w-10 h-10 rounded-full text-ink-strong hover:bg-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <Heart className="w-[19px] h-[19px] stroke-[1.75]" />
              <AnimatePresence>
                {wishlistCount > 0 && (
                  <motion.span
                    key={`wish-${wishlistCount}`}
                    data-testid="wishlist-badge"
                    initial={{ scale: 0.65, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.65, opacity: 0 }}
                    transition={SPRING_SNAPPY}
                    className="absolute top-1 right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-ink text-ink-inverse text-[10px] font-bold flex items-center justify-center tabular-nums"
                  >
                    {wishlistCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping cart (${cartCount} items)`}
              className="tactile-press relative inline-flex items-center justify-center w-10 h-10 rounded-full text-ink-strong hover:bg-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <ShoppingCart className="w-[19px] h-[19px] stroke-[1.75]" />
              <motion.span
                key={`cart-${cartCount}`}
                data-testid="cart-badge"
                initial={{ scale: 0.78 }}
                animate={{ scale: 1 }}
                transition={SPRING_SNAPPY}
                className="absolute top-1 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-accent text-ink text-[10.5px] font-bold flex items-center justify-center tabular-nums shadow-badge"
              >
                {cartCount}
              </motion.span>
            </button>

            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="Open account and order history"
              className="tactile-press inline-flex items-center justify-center w-10 h-10 rounded-full text-ink-strong hover:bg-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <User className="w-[19px] h-[19px] stroke-[1.75]" />
            </button>
          </div>
        </div>

        {/* Compositor-only whisper-thin scroll progress indicator */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-transparent overflow-hidden pointer-events-none"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-ink/25 will-change-transform"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>

        {/* Smooth Mobile Drawer Navigation */}
        <AnimatePresence initial={false}>
          {mobileMenuOpen && (
            <motion.nav
              key="mobile-nav"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_OUT_QUINT }}
              className="md:hidden border-t border-line-subtle bg-canvas/95 backdrop-blur-xl px-5 py-3 flex flex-col gap-1"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`tactile-press w-full text-left px-3 py-2.5 rounded-[var(--radius-inner)] text-[15px] font-medium ${
                      item.isAccent
                        ? 'text-sale'
                        : isActive
                          ? 'bg-surface text-ink font-semibold'
                          : 'text-ink-secondary hover:bg-surface'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
