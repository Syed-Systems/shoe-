import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { Heart, Plus, RotateCcw, Star } from 'lucide-react';
import {
  formatPrice,
  getDiscountPercent,
  type BrandId,
  type CategoryId,
  type NavSection,
  type Product,
  type SortOption,
} from '../lib/storeLogic';
import { SPRING_SNAPPY } from '../lib/motionTokens';

gsap.registerPlugin(ScrollTrigger);

interface ProductCatalogProps {
  products: Product[];
  navSection: NavSection;
  selectedBrand: BrandId | null;
  selectedCategory: CategoryId | null;
  searchQuery: string;
  showAll: boolean;
  sortBy: SortOption;
  wishlistIds: string[];
  onToggleViewAll: () => void;
  onChangeSort: (sort: SortOption) => void;
  onResetFilters: () => void;
  onSelectProduct: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
}

function getSectionHeading(
  navSection: NavSection,
  selectedBrand: BrandId | null,
  selectedCategory: CategoryId | null,
  searchQuery: string,
  showAll: boolean
): string {
  if (searchQuery.trim()) {
    return `SEARCH RESULTS FOR "${searchQuery.trim().toUpperCase()}"`;
  }
  if (selectedBrand) {
    return `${selectedBrand.replace('-', ' ').toUpperCase()} COLLECTION`;
  }
  if (selectedCategory) {
    return `${selectedCategory.toUpperCase()} FOOTWEAR`;
  }
  if (navSection === 'sale') return 'SUMMER SALE — UP TO 40% OFF';
  if (navSection === 'men') return "MEN'S FOOTWEAR";
  if (navSection === 'women') return "WOMEN'S FOOTWEAR";
  if (navSection === 'kids') return "KIDS' FOOTWEAR";
  if (navSection === 'shop' || showAll) return 'ALL FOOTWEAR';
  return 'BEST SELLERS';
}

export function ProductCatalog({
  products,
  navSection,
  selectedBrand,
  selectedCategory,
  searchQuery,
  showAll,
  sortBy,
  wishlistIds,
  onToggleViewAll,
  onChangeSort,
  onResetFilters,
  onSelectProduct,
  onToggleWishlist,
  onQuickAdd,
}: ProductCatalogProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const hasActiveFilter =
    Boolean(selectedBrand) ||
    Boolean(selectedCategory) ||
    Boolean(searchQuery.trim()) ||
    navSection !== 'home';

  const heading = getSectionHeading(
    navSection,
    selectedBrand,
    selectedCategory,
    searchQuery,
    showAll
  );

  // Snappy, interruptible GSAP grid reveal on filter changes
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !gridRef.current) return;

    const cards = gridRef.current.querySelectorAll('.product-card-anim');
    if (cards.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.36,
          stagger: 0.03,
          ease: 'power3.out',
          overwrite: 'auto',
          clearProps: 'transform',
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [products, navSection, selectedBrand, selectedCategory, showAll, sortBy]);

  return (
    <section
      id="catalog"
      ref={sectionRef}
      aria-labelledby="catalog-heading"
      className="max-w-[var(--spacing-container)] mx-auto px-5 sm:px-8 mt-10 sm:mt-12"
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-3">
          <h2
            id="catalog-heading"
            className="text-[13.5px] font-bold tracking-[var(--tracking-eyebrow)] text-ink"
          >
            {heading}
          </h2>
          <span className="text-[12.5px] text-ink-subtle tabular-nums">
            · {products.length} {products.length === 1 ? 'style' : 'styles'}
          </span>
        </div>

        <div className="flex items-center gap-4">
          {hasActiveFilter && (
            <button
              type="button"
              onClick={onResetFilters}
              className="tactile-press inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink-muted hover:text-ink cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear filters</span>
            </button>
          )}

          {(hasActiveFilter || showAll) && (
            <label className="inline-flex items-center gap-2 text-[12.5px] text-ink-muted">
              <span className="sr-only">Sort products</span>
              <select
                value={sortBy}
                onChange={(e) => onChangeSort(e.target.value as SortOption)}
                className="bg-surface text-ink text-[12.5px] font-medium rounded-[var(--radius-inner)] px-2.5 py-1.5 border border-line-subtle cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </label>
          )}

          {!hasActiveFilter && (
            <button
              type="button"
              onClick={onToggleViewAll}
              className="tactile-press text-[12.5px] font-semibold text-ink-strong hover:text-ink cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm"
            >
              {showAll ? 'Show Best Sellers' : 'View all'}
            </button>
          )}
        </div>
      </div>

      {/* Product Grid */}
      {products.length === 0 ? (
        <div className="rounded-[var(--radius-panel)] bg-surface surface-hairline py-16 px-6 text-center">
          <p className="font-display text-[18px] font-semibold text-ink">
            No matching footwear found
          </p>
          <p className="mt-1.5 text-[14px] text-ink-subtle max-w-md mx-auto">
            Try clearing your active brand, category, or search filters to
            explore our full curated catalog.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="tactile-press mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-[var(--radius-control)] bg-ink text-ink-inverse text-[13.5px] font-semibold hover:bg-charcoal-hover cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Filters</span>
          </button>
        </div>
      ) : (
        <div
          ref={gridRef}
          data-testid="product-grid"
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5"
        >
          {products.map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);
            const discountPct = getDiscountPercent(
              product.price,
              product.originalPrice
            );

            return (
              <article
                key={product.id}
                className="product-card-anim group flex flex-col"
              >
                {/* Studio Product Image Card with concentric radius & fine-pointer lift */}
                <div className="hover-lift-card relative rounded-[var(--radius-card)] bg-surface aspect-[4/3.55] overflow-hidden">
                  {discountPct > 0 && (
                    <span className="absolute top-3 left-3 z-10 text-[11px] font-bold tracking-[0.02em] text-sale pointer-events-none tabular-nums">
                      -{discountPct}%
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(product.id);
                    }}
                    aria-pressed={isWishlisted}
                    aria-label={
                      isWishlisted
                        ? `Remove ${product.name} from wishlist`
                        : `Save ${product.name} to wishlist`
                    }
                    className={`tactile-press absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                      isWishlisted
                        ? 'bg-canvas text-sale shadow-wishlist-active'
                        : 'bg-transparent text-ink-muted hover:bg-canvas/85 hover:text-ink'
                    }`}
                  >
                    <motion.span
                      key={isWishlisted ? 'saved' : 'unsaved'}
                      initial={isWishlisted ? { scale: 0.72 } : false}
                      animate={{ scale: 1 }}
                      transition={SPRING_SNAPPY}
                      className="inline-flex"
                    >
                      <Heart
                        className={`w-[16px] h-[16px] ${
                          isWishlisted ? 'fill-sale' : ''
                        }`}
                      />
                    </motion.span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    aria-label={`View details for ${product.name}`}
                    className="w-full h-full flex items-center justify-center p-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className={`hover-zoom-shoe w-full h-full ${
                        product.imageFit === 'cover'
                          ? 'object-cover rounded-[var(--radius-inner)]'
                          : 'object-contain mix-blend-multiply'
                      }`}
                    />
                  </button>

                  {/* Concentric Quick Add Bar */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onQuickAdd(product);
                    }}
                    aria-label={`Quick add ${product.name} to cart`}
                    className="tactile-press absolute left-2.5 right-2.5 bottom-2.5 z-10 py-2 rounded-[var(--radius-inner)] bg-ink/92 backdrop-blur-md text-ink-inverse text-[12px] font-semibold flex items-center justify-center gap-1.5 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 focus-visible:opacity-100 focus-visible:translate-y-0 transition-[opacity,transform,background-color] duration-200 ease-[var(--ease-out-quint)] cursor-pointer hover:bg-ink"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Quick Add</span>
                  </button>
                </div>

                {/* Clean Product Metadata */}
                <div className="mt-3 flex flex-col flex-1">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="text-left text-[14px] font-semibold text-ink leading-snug hover:underline underline-offset-2 cursor-pointer truncate"
                  >
                    {product.name}
                  </button>
                  <p className="mt-0.5 text-[12px] text-ink-subtle leading-tight">
                    {product.audienceLabel}
                  </p>

                  <div className="mt-2 pt-0.5 flex items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-1.5 tabular-nums">
                      <span className="text-[14px] font-bold text-ink">
                        {formatPrice(product.price)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-[12px] text-ink-faint line-through">
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                    </div>

                    <div className="inline-flex items-center gap-1 text-[11.5px] text-ink-subtle tabular-nums shrink-0">
                      <Star
                        className="w-3 h-3 fill-rating text-rating"
                        aria-hidden="true"
                      />
                      <span className="font-medium text-ink-secondary">
                        {product.rating.toFixed(1)}
                      </span>
                      <span>({product.reviewCountLabel})</span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
