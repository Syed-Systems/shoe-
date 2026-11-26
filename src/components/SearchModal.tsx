import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Search, X } from 'lucide-react';
import { formatPrice, type Product } from '../lib/storeLogic';
import {
  TRANSITION_BACKDROP,
  TRANSITION_MODAL_ENTER,
  TRANSITION_MODAL_EXIT,
} from '../lib/motionTokens';

interface SearchModalProps {
  isOpen: boolean;
  query: string;
  products: Product[];
  onChangeQuery: (value: string) => void;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onApplyToCatalog: () => void;
}

const POPULAR_QUERIES = [
  'Air Jordan',
  'Air Force 1',
  'New Balance 530',
  'Superstar',
  'Vans Old Skool',
  'Running',
];

export function SearchModal({
  isOpen,
  query,
  products,
  onChangeQuery,
  onClose,
  onSelectProduct,
  onApplyToCatalog,
}: SearchModalProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? products.filter((p) =>
        [p.name, p.brandLabel, p.category, p.colorway, p.audienceLabel]
          .join(' ')
          .toLowerCase()
          .includes(trimmed)
      )
    : products.slice(0, 5);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="search-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={TRANSITION_BACKDROP}
          className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-obsidian/45 backdrop-blur-[4px]"
          role="dialog"
          aria-modal="true"
          aria-label="Search SoleX catalog"
          onClick={onClose}
        >
          <motion.div
            key="search-panel"
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              transition: TRANSITION_MODAL_ENTER,
            }}
            exit={{
              opacity: 0,
              scale: 0.97,
              y: -6,
              transition: TRANSITION_MODAL_EXIT,
            }}
            style={{ transformOrigin: 'top center' }}
            className="w-full max-w-[660px] rounded-[var(--radius-panel)] bg-canvas surface-modal overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-line-subtle flex items-center gap-3">
              <Search className="w-5 h-5 text-ink-subtle shrink-0" />
              <label htmlFor="solex-search-input" className="sr-only">
                Search sneakers, brands, or categories
              </label>
              <input
                ref={inputRef}
                id="solex-search-input"
                type="search"
                value={query}
                onChange={(e) => onChangeQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    onApplyToCatalog();
                  }
                }}
                placeholder="Search sneakers, brands, or styles (e.g. Jordan, Running)..."
                className="flex-1 text-[15px] text-ink placeholder:text-ink-faint focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => onChangeQuery('')}
                  className="tactile-press text-[12px] font-medium text-ink-subtle hover:text-ink cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="tactile-press w-8 h-8 rounded-full hover:bg-surface flex items-center justify-center text-ink-strong cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 max-h-[65vh] overflow-y-auto">
              {!trimmed && (
                <div className="mb-5">
                  <p className="text-[11.5px] font-bold tracking-[var(--tracking-eyebrow)] text-ink-subtle uppercase mb-2.5">
                    Popular Searches
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {POPULAR_QUERIES.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => onChangeQuery(term)}
                        className="tactile-press px-3 py-1.5 rounded-[var(--radius-inner)] bg-surface hover:bg-surface-subtle text-[12.5px] font-medium text-ink-strong cursor-pointer"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between mb-3">
                <p className="text-[11.5px] font-bold tracking-[var(--tracking-eyebrow)] text-ink-subtle uppercase">
                  {trimmed
                    ? `Matching Styles (${matches.length})`
                    : 'Featured Releases'}
                </p>
                {trimmed && matches.length > 0 && (
                  <button
                    type="button"
                    onClick={onApplyToCatalog}
                    className="tactile-press inline-flex items-center gap-1 text-[12.5px] font-semibold text-ink hover:underline cursor-pointer"
                  >
                    <span>View all in catalog</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {matches.length === 0 ? (
                <p className="py-8 text-center text-[14px] text-ink-subtle">
                  No shoes matched “{query}”. Try searching for Nike, Adidas,
                  Jordan, or Boots.
                </p>
              ) : (
                <ul className="divide-y divide-line-subtle">
                  {matches.slice(0, 6).map((product) => (
                    <li key={product.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectProduct(product);
                        }}
                        className="tactile-press w-full py-3 flex items-center gap-4 text-left hover:bg-surface-elevated rounded-[var(--radius-card)] px-2 -mx-2 cursor-pointer"
                      >
                        <div className="w-16 h-12 rounded-[var(--radius-inner)] bg-surface p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
                          <img
                            src={product.image}
                            alt={product.name}
                            referrerPolicy="no-referrer"
                            className={`w-full h-full ${
                              product.imageFit === 'cover'
                                ? 'object-cover rounded-[var(--radius-chip)]'
                                : 'object-contain mix-blend-multiply'
                            }`}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[14px] font-semibold text-ink truncate">
                            {product.name}
                          </p>
                          <p className="text-[12px] text-ink-subtle">
                            {product.brandLabel} · {product.audienceLabel}
                          </p>
                        </div>
                        <span className="text-[14px] font-bold text-ink tabular-nums shrink-0">
                          {formatPrice(product.price)}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
