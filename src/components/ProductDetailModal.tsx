import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Heart,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Star,
  X,
} from 'lucide-react';
import {
  formatPrice,
  getDiscountPercent,
  type Product,
} from '../lib/storeLogic';
import {
  EASE_OUT_QUINT,
  SPRING_INDICATOR,
  SPRING_SNAPPY,
  TRANSITION_BACKDROP,
  TRANSITION_MODAL_ENTER,
  TRANSITION_MODAL_EXIT,
} from '../lib/motionTokens';

interface ProductDetailModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (productId: string, size: number) => void;
  onToggleWishlist: (productId: string) => void;
  onOpenSizeGuide: () => void;
}

export function ProductDetailModal({
  product,
  isWishlisted,
  onClose,
  onAddToCart,
  onToggleWishlist,
  onOpenSizeGuide,
}: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      const defaultIdx = Math.min(3, Math.floor(product.sizes.length / 2));
      setSelectedSize(product.sizes[defaultIdx] ?? product.sizes[0] ?? 9);
      setSizeError(false);
      setAddedFeedback(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  const discountPct = product
    ? getDiscountPercent(product.price, product.originalPrice)
    : 0;

  const handleAdd = () => {
    if (!product) return;
    if (selectedSize === null) {
      setSizeError(true);
      return;
    }
    onAddToCart(product.id, selectedSize);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1400);
  };

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          key="pdp-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={TRANSITION_BACKDROP}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-obsidian/45 backdrop-blur-[4px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdp-modal-title"
          onClick={onClose}
        >
          <motion.div
            key={product.id}
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              transition: TRANSITION_MODAL_ENTER,
            }}
            exit={{
              opacity: 0,
              scale: 0.97,
              y: 6,
              transition: TRANSITION_MODAL_EXIT,
            }}
            className="relative w-full max-w-[920px] max-h-[90vh] overflow-y-auto rounded-[var(--radius-hero)] bg-canvas surface-modal grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="tactile-press absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-canvas/90 border border-line-subtle flex items-center justify-center text-ink-strong hover:bg-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Studio Gallery */}
            <div className="md:col-span-6 bg-surface p-6 sm:p-10 flex flex-col justify-between min-h-[280px] sm:min-h-[420px]">
              <div className="flex items-center justify-between text-[12px] text-ink-subtle">
                <span className="font-semibold uppercase tracking-[var(--tracking-eyebrow)] text-ink">
                  {product.brandLabel}
                </span>
                <span className="font-mono text-[11px]">{product.sku}</span>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.34, ease: EASE_OUT_QUINT }}
                className="my-6 flex items-center justify-center flex-1"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className={`w-full max-h-[280px] ${
                    product.imageFit === 'cover'
                      ? 'object-cover rounded-[var(--radius-card)]'
                      : 'object-contain mix-blend-multiply'
                  }`}
                />
              </motion.div>

              <div className="flex items-center gap-2 text-[12px] text-ink-muted">
                <ShieldCheck className="w-4 h-4 text-ink shrink-0" />
                <span>Verified 100% Authentic · Original Box Included</span>
              </div>
            </div>

            {/* Right Contiguous Purchase Module */}
            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-[12.5px] text-ink-subtle">
                  <span>{product.audienceLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{product.colorway}</span>
                </div>

                <h2
                  id="pdp-modal-title"
                  className="mt-2 font-display text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] text-ink leading-tight pr-8"
                >
                  {product.name}
                </h2>

                <div className="mt-3 flex items-center justify-between gap-4">
                  <div className="flex items-baseline gap-2.5 tabular-nums">
                    <span className="text-[22px] font-bold text-ink">
                      {formatPrice(product.price)}
                    </span>
                    {product.originalPrice && (
                      <>
                        <span className="text-[15px] text-ink-faint line-through">
                          {formatPrice(product.originalPrice)}
                        </span>
                        <span className="text-[12px] font-bold text-sale">
                          Save {discountPct}%
                        </span>
                      </>
                    )}
                  </div>

                  <div className="inline-flex items-center gap-1 text-[13px] text-ink-muted tabular-nums">
                    <Star className="w-3.5 h-3.5 fill-rating text-rating" />
                    <span className="font-semibold text-ink">
                      {product.rating.toFixed(1)}
                    </span>
                    <span>({product.reviewCountLabel})</span>
                  </div>
                </div>

                <p className="mt-4 text-[14px] leading-[1.6] text-ink-muted">
                  {product.description}
                </p>

                {/* Shared-Element Spring Size Selector */}
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-[13px] font-semibold text-ink">
                      Select Size (US)
                    </span>
                    <button
                      type="button"
                      onClick={onOpenSizeGuide}
                      className="tactile-press inline-flex items-center gap-1 text-[12px] font-medium text-ink-muted hover:text-ink underline underline-offset-2 cursor-pointer"
                    >
                      <Ruler className="w-3.5 h-3.5" />
                      <span>Size Guide</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-5 gap-2">
                    {product.sizes.map((size) => {
                      const isSelected = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => {
                            setSelectedSize(size);
                            setSizeError(false);
                          }}
                          aria-pressed={isSelected}
                          className={`tactile-press relative py-2.5 rounded-[var(--radius-control)] text-[13px] font-semibold tabular-nums border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                            isSelected
                              ? 'text-ink-inverse border-ink'
                              : 'bg-canvas text-ink-strong border-line-default hover:border-ink'
                          }`}
                        >
                          {isSelected && (
                            <motion.span
                              layoutId="pdp-size-active"
                              transition={SPRING_INDICATOR}
                              className="absolute inset-0 rounded-[calc(var(--radius-control)-1px)] bg-ink"
                              aria-hidden="true"
                            />
                          )}
                          <span className="relative z-10">US {size}</span>
                        </button>
                      );
                    })}
                  </div>
                  {sizeError && (
                    <p role="alert" className="mt-2 text-[12px] text-sale">
                      Please select a size to add to your bag.
                    </p>
                  )}
                </div>

                {/* Highlights */}
                <ul className="mt-5 space-y-1.5 border-t border-line-subtle pt-4 text-[13px] text-ink-muted">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-ink mt-0.5 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Purchase CTAs with Emil Kowalski Button State Morph */}
              <div className="mt-6 pt-4 border-t border-line-subtle flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="tactile-press flex-1 h-12 px-6 rounded-[var(--radius-card)] bg-ink text-ink-inverse text-[14px] font-semibold inline-flex items-center justify-center overflow-hidden hover:bg-charcoal-hover cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-ink"
                >
                  <AnimatePresence mode="popLayout" initial={false}>
                    {addedFeedback ? (
                      <motion.span
                        key="added"
                        initial={{ opacity: 0, y: 10, filter: 'blur(3px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: -10, filter: 'blur(3px)' }}
                        transition={{ duration: 0.2, ease: EASE_OUT_QUINT }}
                        className="inline-flex items-center gap-2"
                      >
                        <Check className="w-4 h-4 text-accent" />
                        <span>Added to Bag</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="idle"
                        initial={{ opacity: 0, y: 10, filter: 'blur(3px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: -10, filter: 'blur(3px)' }}
                        transition={{ duration: 0.2, ease: EASE_OUT_QUINT }}
                        className="inline-flex items-center gap-2 tabular-nums"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>Add to Bag — {formatPrice(product.price)}</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-pressed={isWishlisted}
                  aria-label={
                    isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'
                  }
                  className={`tactile-press w-12 h-12 rounded-[var(--radius-card)] border flex items-center justify-center cursor-pointer shrink-0 ${
                    isWishlisted
                      ? 'border-sale/30 bg-sale-tint text-sale'
                      : 'border-line-default bg-canvas text-ink-strong hover:border-ink'
                  }`}
                >
                  <motion.span
                    key={isWishlisted ? 'w-on' : 'w-off'}
                    initial={isWishlisted ? { scale: 0.72 } : false}
                    animate={{ scale: 1 }}
                    transition={SPRING_SNAPPY}
                    className="inline-flex"
                  >
                    <Heart
                      className={`w-5 h-5 ${isWishlisted ? 'fill-sale' : ''}`}
                    />
                  </motion.span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
