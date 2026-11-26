import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import {
  calculateCartTotals,
  formatPrice,
  FREE_SHIPPING_THRESHOLD,
  validateCheckoutForm,
  type CartItem,
  type CheckoutForm,
  type Product,
} from '../lib/storeLogic';
import {
  EASE_OUT_QUINT,
  TRANSITION_BACKDROP,
  TRANSITION_DRAWER,
} from '../lib/motionTokens';

export interface CompletedOrder {
  orderNumber: string;
  date: string;
  itemCount: number;
  total: number;
  customerName: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  products: Product[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, size: number, delta: number) => void;
  onRemoveItem: (productId: string, size: number) => void;
  onOrderCompleted: (order: CompletedOrder) => void;
}

export function CartDrawer({
  isOpen,
  items,
  products,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onOrderCompleted,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');
  const [promoMessage, setPromoMessage] = useState<string | null>(null);
  const [form, setForm] = useState<CheckoutForm>({
    fullName: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
  });
  const [formErrors, setFormErrors] = useState<
    Partial<Record<keyof CheckoutForm, string>>
  >({});
  const [confirmedOrder, setConfirmedOrder] = useState<CompletedOrder | null>(
    null
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen && step === 'confirmed') {
      const timer = window.setTimeout(() => setStep('bag'), 300);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, step]);

  const productMap = new Map(products.map((p) => [p.id, p]));
  const totals = calculateCartTotals(items, products, appliedPromo);
  const progressPct = Math.min(
    100,
    Math.round((totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const handleApplyPromo = (e: FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === 'SUMMER40' || code === 'SOLEX15') {
      setAppliedPromo(code);
      setPromoMessage(
        code === 'SUMMER40'
          ? 'SUMMER40 applied — 40% off your bag.'
          : 'SOLEX15 applied — 15% off your bag.'
      );
    } else {
      setPromoMessage('Try code SUMMER40 or SOLEX15.');
    }
  };

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateCheckoutForm(form);
    if (!validation.valid) {
      setFormErrors(validation.errors);
      return;
    }
    setFormErrors({});
    const order: CompletedOrder = {
      orderNumber: `SX-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      itemCount: totals.itemCount,
      total: totals.total,
      customerName: form.fullName.trim(),
    };
    setConfirmedOrder(order);
    setStep('confirmed');
    setAppliedPromo('');
    setPromoInput('');
    setPromoMessage(null);
    onOrderCompleted(order);
  };

  // Apple WWDC Fluid Interfaces: 1:1 drag + release velocity projection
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
          key="cart-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={TRANSITION_BACKDROP}
          className="fixed inset-0 z-50 flex justify-end bg-obsidian/40 backdrop-blur-[3px]"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag"
          onClick={onClose}
        >
          <motion.aside
            key="cart-drawer-sheet"
            data-lenis-prevent
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={TRANSITION_DRAWER}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={{ left: 0.03, right: 0.45 }}
            onDragEnd={handleDragEnd}
            className="w-full max-w-[440px] h-full bg-canvas surface-modal flex flex-col touch-pan-y"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-line-subtle flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {step === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => setStep('bag')}
                    aria-label="Back to bag"
                    className="tactile-press w-8 h-8 -ml-1 rounded-full hover:bg-surface flex items-center justify-center cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                )}
                <h2 className="font-display text-[19px] font-bold text-ink">
                  {step === 'bag' && `Shopping Bag (${totals.itemCount})`}
                  {step === 'checkout' && 'Express Checkout'}
                  {step === 'confirmed' && 'Order Confirmed'}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close shopping bag"
                className="tactile-press w-9 h-9 rounded-full hover:bg-surface flex items-center justify-center text-ink-strong cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Free Shipping Progress Strip */}
            {step === 'bag' && items.length > 0 && (
              <div className="px-6 py-3 bg-surface-muted border-b border-line-subtle">
                <div className="flex items-center gap-2 text-[12.5px] font-medium text-ink-strong">
                  <Truck className="w-4 h-4 text-ink shrink-0" />
                  {totals.qualifiesForFreeShipping ? (
                    <span>You unlocked complimentary express shipping.</span>
                  ) : (
                    <span>
                      Add{' '}
                      <strong className="tabular-nums">
                        {formatPrice(totals.freeShippingRemaining)}
                      </strong>{' '}
                      more for free shipping
                    </span>
                  )}
                </div>
                <div className="mt-2 h-1.5 w-full rounded-full bg-ink/[0.08] overflow-hidden">
                  <motion.div
                    className="h-full bg-ink rounded-full origin-left"
                    initial={false}
                    animate={{ scaleX: progressPct / 100 }}
                    transition={{ duration: 0.35, ease: EASE_OUT_QUINT }}
                  />
                </div>
              </div>
            )}

            {/* Main Scroll Area with Smooth Step Transitions */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <AnimatePresence mode="wait" initial={false}>
                {step === 'confirmed' && confirmedOrder ? (
                  <motion.div
                    key="step-confirmed"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: EASE_OUT_QUINT }}
                    className="py-10 text-center"
                  >
                    <div className="w-14 h-14 mx-auto rounded-full bg-ink text-accent flex items-center justify-center">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="mt-5 font-display text-[22px] font-bold text-ink">
                      Thank you, {confirmedOrder.customerName}
                    </h3>
                    <p className="mt-2 text-[14px] text-ink-muted">
                      Order{' '}
                      <strong className="text-ink font-mono">
                        {confirmedOrder.orderNumber}
                      </strong>{' '}
                      is confirmed and preparing for dispatch.
                    </p>

                    <div className="mt-6 rounded-[var(--radius-card)] bg-surface-muted border border-line-subtle p-4 text-left space-y-2 text-[13px]">
                      <div className="flex justify-between">
                        <span className="text-ink-subtle">Order Date</span>
                        <span className="font-medium text-ink">
                          {confirmedOrder.date}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-ink-subtle">Items</span>
                        <span className="font-medium text-ink tabular-nums">
                          {confirmedOrder.itemCount}
                        </span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-line-subtle">
                        <span className="font-semibold text-ink">
                          Total Paid
                        </span>
                        <span className="font-bold text-ink tabular-nums">
                          {formatPrice(confirmedOrder.total)}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={onClose}
                      className="tactile-press mt-7 w-full py-3.5 rounded-[var(--radius-card)] bg-ink text-ink-inverse text-[14px] font-semibold hover:bg-charcoal-hover cursor-pointer"
                    >
                      Continue Shopping
                    </button>
                  </motion.div>
                ) : step === 'checkout' ? (
                  <motion.form
                    key="step-checkout"
                    id="checkout-form"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_QUINT }}
                    onSubmit={handlePlaceOrder}
                    noValidate
                    className="space-y-4"
                  >
                    <div>
                      <label
                        htmlFor="checkout-name"
                        className="block text-[12.5px] font-semibold text-ink-strong mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="checkout-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            fullName: e.target.value,
                          }))
                        }
                        placeholder="Jordan Mercer"
                        className="w-full rounded-[var(--radius-control)] border border-line-default px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-ink transition-colors duration-150"
                      />
                      {formErrors.fullName && (
                        <p role="alert" className="mt-1 text-[12px] text-sale">
                          {formErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-email"
                        className="block text-[12.5px] font-semibold text-ink-strong mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="checkout-email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder="jordan@example.com"
                        className="w-full rounded-[var(--radius-control)] border border-line-default px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-ink transition-colors duration-150"
                      />
                      {formErrors.email && (
                        <p role="alert" className="mt-1 text-[12px] text-sale">
                          {formErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-address"
                        className="block text-[12.5px] font-semibold text-ink-strong mb-1.5"
                      >
                        Shipping Address
                      </label>
                      <input
                        id="checkout-address"
                        type="text"
                        value={form.address}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            address: e.target.value,
                          }))
                        }
                        placeholder="742 Mercer Street, Apt 4B"
                        className="w-full rounded-[var(--radius-control)] border border-line-default px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-ink transition-colors duration-150"
                      />
                      {formErrors.address && (
                        <p role="alert" className="mt-1 text-[12px] text-sale">
                          {formErrors.address}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="checkout-city"
                          className="block text-[12.5px] font-semibold text-ink-strong mb-1.5"
                        >
                          City
                        </label>
                        <input
                          id="checkout-city"
                          type="text"
                          value={form.city}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              city: e.target.value,
                            }))
                          }
                          placeholder="New York"
                          className="w-full rounded-[var(--radius-control)] border border-line-default px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-ink transition-colors duration-150"
                        />
                        {formErrors.city && (
                          <p
                            role="alert"
                            className="mt-1 text-[12px] text-sale"
                          >
                            {formErrors.city}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="checkout-postal"
                          className="block text-[12.5px] font-semibold text-ink-strong mb-1.5"
                        >
                          Postal Code
                        </label>
                        <input
                          id="checkout-postal"
                          type="text"
                          value={form.postalCode}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              postalCode: e.target.value,
                            }))
                          }
                          placeholder="10012"
                          className="w-full rounded-[var(--radius-control)] border border-line-default px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-ink transition-colors duration-150"
                        />
                        {formErrors.postalCode && (
                          <p
                            role="alert"
                            className="mt-1 text-[12px] text-sale"
                          >
                            {formErrors.postalCode}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.form>
                ) : items.length === 0 ? (
                  <motion.div
                    key="step-empty"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_QUINT }}
                    className="py-16 text-center"
                  >
                    <div className="w-14 h-14 mx-auto rounded-full bg-surface flex items-center justify-center text-ink-subtle">
                      <ShoppingBag className="w-6 h-6" />
                    </div>
                    <h3 className="mt-4 font-display text-[18px] font-semibold text-ink">
                      Your shopping bag is empty
                    </h3>
                    <p className="mt-1.5 text-[13.5px] text-ink-subtle">
                      Explore authentic releases and add your favorite
                      silhouettes.
                    </p>
                    <button
                      type="button"
                      onClick={onClose}
                      className="tactile-press mt-6 px-6 py-2.5 rounded-[var(--radius-control)] bg-ink text-ink-inverse text-[13.5px] font-semibold hover:bg-charcoal-hover cursor-pointer"
                    >
                      Explore Footwear
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="step-bag"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.2, ease: EASE_OUT_QUINT }}
                    className="space-y-4"
                  >
                    <AnimatePresence initial={false}>
                      {items.map((item) => {
                        const product = productMap.get(item.productId);
                        if (!product) return null;
                        return (
                          <motion.div
                            key={`${item.productId}-${item.size}`}
                            layout
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: 18, height: 0 }}
                            transition={{ duration: 0.22, ease: EASE_OUT_QUINT }}
                            className="flex gap-4 pb-4 border-b border-line-subtle last:border-b-0"
                          >
                            <div className="w-22 h-22 rounded-[var(--radius-card)] bg-surface p-2 flex items-center justify-center shrink-0 overflow-hidden">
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
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <h3 className="text-[14px] font-semibold text-ink truncate">
                                    {product.name}
                                  </h3>
                                  <p className="text-[12px] text-ink-subtle mt-0.5">
                                    Size US {item.size} · {product.brandLabel}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onRemoveItem(item.productId, item.size)
                                  }
                                  aria-label={`Remove ${product.name} size US ${item.size}`}
                                  className="tactile-press text-ink-faint hover:text-sale cursor-pointer p-1"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>

                              <div className="mt-3 flex items-center justify-between">
                                <div className="inline-flex items-center rounded-[var(--radius-inner)] border border-line-default bg-canvas">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      onUpdateQuantity(
                                        item.productId,
                                        item.size,
                                        -1
                                      )
                                    }
                                    aria-label={`Decrease quantity of ${product.name}`}
                                    className="tactile-press w-7 h-7 flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer"
                                  >
                                    <Minus className="w-3.5 h-3.5" />
                                  </button>
                                  <span className="w-7 text-center text-[13px] font-semibold tabular-nums">
                                    {item.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      onUpdateQuantity(
                                        item.productId,
                                        item.size,
                                        1
                                      )
                                    }
                                    aria-label={`Increase quantity of ${product.name}`}
                                    className="tactile-press w-7 h-7 flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                  </button>
                                </div>

                                <span className="text-[14px] font-bold text-ink tabular-nums">
                                  {formatPrice(product.price * item.quantity)}
                                </span>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>

                    {/* Promo Code */}
                    <form onSubmit={handleApplyPromo} className="pt-2">
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <Tag className="w-3.5 h-3.5 text-ink-subtle absolute left-3 top-1/2 -translate-y-1/2" />
                          <label htmlFor="promo-code-input" className="sr-only">
                            Promo code
                          </label>
                          <input
                            id="promo-code-input"
                            type="text"
                            value={promoInput}
                            onChange={(e) => setPromoInput(e.target.value)}
                            placeholder="Promo code (SUMMER40)"
                            className="w-full pl-8 pr-3 py-2 rounded-[var(--radius-inner)] border border-line-default text-[13px] focus:outline-none focus:border-ink transition-colors duration-150"
                          />
                        </div>
                        <button
                          type="submit"
                          className="tactile-press px-4 py-2 rounded-[var(--radius-inner)] bg-surface text-ink text-[13px] font-semibold hover:bg-surface-subtle cursor-pointer"
                        >
                          Apply
                        </button>
                      </div>
                      {promoMessage && (
                        <p className="mt-1.5 text-[12px] text-ink-muted">
                          {promoMessage}
                        </p>
                      )}
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Sticky Footer Totals & CTA */}
            {step !== 'confirmed' && items.length > 0 && (
              <div className="px-6 py-5 border-t border-line-subtle bg-surface-elevated space-y-3">
                <div className="space-y-1.5 text-[13.5px]">
                  <div className="flex justify-between text-ink-muted">
                    <span>Subtotal</span>
                    <span className="tabular-nums font-medium text-ink">
                      {formatPrice(totals.subtotal)}
                    </span>
                  </div>
                  {totals.discount > 0 && (
                    <div className="flex justify-between text-sale">
                      <span>Discount ({appliedPromo})</span>
                      <span className="tabular-nums font-medium">
                        -{formatPrice(totals.discount)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-ink-muted">
                    <span>Shipping</span>
                    <span className="tabular-nums font-medium text-ink">
                      {totals.shipping === 0
                        ? 'Free'
                        : formatPrice(totals.shipping)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-line-subtle text-[15px] font-bold text-ink">
                    <span>Total</span>
                    <span data-testid="cart-total" className="tabular-nums">
                      {formatPrice(totals.total)}
                    </span>
                  </div>
                </div>

                {step === 'bag' ? (
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="tactile-press w-full py-3.5 rounded-[var(--radius-card)] bg-ink text-ink-inverse text-[14px] font-semibold inline-flex items-center justify-center gap-2 hover:bg-charcoal-hover cursor-pointer"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="checkout-form"
                    className="tactile-press w-full py-3.5 rounded-[var(--radius-card)] bg-ink text-ink-inverse text-[14px] font-semibold inline-flex items-center justify-center gap-2 hover:bg-charcoal-hover cursor-pointer tabular-nums"
                  >
                    <span>Place Order — {formatPrice(totals.total)}</span>
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
