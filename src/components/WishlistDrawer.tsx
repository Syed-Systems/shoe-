import { useEffect } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'motion/react';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatPrice, type Product } from '../lib/storeLogic';
import {
  EASE_OUT_QUINT,
  TRANSITION_BACKDROP,
  TRANSITION_DRAWER,
} from '../lib/motionTokens';

interface WishlistDrawerProps {
  isOpen: boolean;
  products: Product[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onMoveToBag: (product: Product) => void;
  onInspectProduct: (product: Product) => void;
}

export function WishlistDrawer({
  isOpen,
  products,
  onClose,
  onRemove,
  onMoveToBag,
  onInspectProduct,
}: WishlistDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x > 110 || info.velocity.x > 420) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="wishlist-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={TRANSITION_BACKDROP}
          className="fixed inset-0 z-50 flex justify-end bg-obsidian/40 backdrop-blur-[3px]"
          role="dialog"
          aria-modal="true"
          aria-label="Saved Wishlist"
          onClick={onClose}
        >
          <motion.aside
            key="wishlist-sheet"
            data-lenis-prevent
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={TRANSITION_DRAWER}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={{ left: 0.03, right: 0.45 }}
            onDragEnd={handleDragEnd}
            className="w-full max-w-[420px] h-full bg-canvas surface-modal flex flex-col touch-pan-y"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 border-b border-line-subtle flex items-center justify-between">
              <h2 className="font-display text-[19px] font-bold text-ink">
                Saved Wishlist ({products.length})
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close wishlist"
                className="tactile-press w-9 h-9 rounded-full hover:bg-surface flex items-center justify-center text-ink-strong cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {products.length === 0 ? (
                <div className="py-16 text-center">
                  <div className="w-14 h-14 mx-auto rounded-full bg-surface flex items-center justify-center text-ink-subtle">
                    <Heart className="w-6 h-6" />
                  </div>
                  <h3 className="mt-4 font-display text-[18px] font-semibold text-ink">
                    No saved pairs yet
                  </h3>
                  <p className="mt-1.5 text-[13.5px] text-ink-subtle">
                    Tap the heart icon on any sneaker to bookmark it for later.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence initial={false}>
                    {products.map((product) => (
                      <motion.div
                        key={product.id}
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 18, height: 0 }}
                        transition={{ duration: 0.22, ease: EASE_OUT_QUINT }}
                        className="flex gap-4 pb-4 border-b border-line-subtle last:border-b-0"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onInspectProduct(product);
                          }}
                          className="w-20 h-20 rounded-[var(--radius-card)] bg-surface p-2 flex items-center justify-center shrink-0 overflow-hidden cursor-pointer"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            referrerPolicy="no-referrer"
                            className={`w-full h-full ${
                              product.imageFit === 'cover'
                                ? 'object-cover rounded-[var(--radius-inner)]'
                                : 'object-contain mix-blend-multiply'
                            }`}
                          />
                        </button>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                onClose();
                                onInspectProduct(product);
                              }}
                              className="text-left text-[14px] font-semibold text-ink truncate hover:underline cursor-pointer"
                            >
                              {product.name}
                            </button>
                            <button
                              type="button"
                              onClick={() => onRemove(product.id)}
                              aria-label={`Remove ${product.name} from wishlist`}
                              className="tactile-press text-ink-faint hover:text-sale p-1 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-[12px] text-ink-subtle">
                            {product.audienceLabel}
                          </p>
                          <div className="mt-2.5 flex items-center justify-between gap-2">
                            <span className="text-[14px] font-bold text-ink tabular-nums">
                              {formatPrice(product.price)}
                            </span>
                            <button
                              type="button"
                              onClick={() => onMoveToBag(product)}
                              className="tactile-press inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-inner)] bg-ink text-ink-inverse text-[12px] font-semibold hover:bg-charcoal-hover cursor-pointer"
                            >
                              <ShoppingBag className="w-3.5 h-3.5" />
                              <span>Add to Bag</span>
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
