import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MapPin, PackageCheck, ShieldCheck, X } from 'lucide-react';
import { formatPrice } from '../lib/storeLogic';
import {
  TRANSITION_BACKDROP,
  TRANSITION_MODAL_ENTER,
  TRANSITION_MODAL_EXIT,
} from '../lib/motionTokens';
import type { CompletedOrder } from './CartDrawer';

export type InfoModalTopic =
  | 'account'
  | 'size-guide'
  | 'shipping'
  | 'returns'
  | 'faq'
  | 'contact'
  | 'about'
  | 'sustainability'
  | 'stores'
  | 'legal';

interface InfoModalProps {
  topic: InfoModalTopic | null;
  orders: CompletedOrder[];
  onClose: () => void;
}

const SIZE_CHART = [
  { us: '6', uk: '5.5', eu: '38.5', cm: '24.0' },
  { us: '7', uk: '6', eu: '40', cm: '25.0' },
  { us: '8', uk: '7', eu: '41', cm: '26.0' },
  { us: '9', uk: '8', eu: '42.5', cm: '27.0' },
  { us: '10', uk: '9', eu: '44', cm: '28.0' },
  { us: '11', uk: '10', eu: '45', cm: '29.0' },
  { us: '12', uk: '11', eu: '46', cm: '30.0' },
  { us: '13', uk: '12', eu: '47.5', cm: '31.0' },
];

export function InfoModal({ topic, orders, onClose }: InfoModalProps) {
  useEffect(() => {
    if (!topic) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [topic, onClose]);

  return (
    <AnimatePresence>
      {topic && (
        <motion.div
          key="info-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={TRANSITION_BACKDROP}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-obsidian/45 backdrop-blur-[4px]"
          role="dialog"
          aria-modal="true"
          aria-label="SoleX Information"
          onClick={onClose}
        >
          <motion.div
            key={topic}
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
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
            className="w-full max-w-[560px] max-h-[85vh] overflow-y-auto rounded-[var(--radius-hero)] bg-canvas surface-modal p-6 sm:p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="tactile-press absolute top-4 right-4 w-9 h-9 rounded-full hover:bg-surface flex items-center justify-center text-ink-strong cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {topic === 'account' && (
              <div>
                <h2 className="font-display text-[22px] font-bold text-ink">
                  SoleX Member Orders
                </h2>
                <p className="mt-1 text-[13.5px] text-ink-subtle">
                  Track recent authenticated dispatches placed in this session.
                </p>
                {orders.length === 0 ? (
                  <div className="mt-6 rounded-[var(--radius-card)] bg-surface-muted p-6 text-center">
                    <PackageCheck className="w-7 h-7 mx-auto text-ink-subtle" />
                    <p className="mt-3 text-[14px] font-semibold text-ink">
                      No orders placed yet
                    </p>
                    <p className="mt-1 text-[13px] text-ink-subtle">
                      Complete checkout from your shopping bag to see verified
                      order receipts here.
                    </p>
                  </div>
                ) : (
                  <div className="mt-5 space-y-3">
                    {orders.map((order) => (
                      <div
                        key={order.orderNumber}
                        className="rounded-[var(--radius-card)] border border-line-subtle p-4 flex items-center justify-between gap-4"
                      >
                        <div>
                          <p className="font-mono text-[13px] font-bold text-ink">
                            {order.orderNumber}
                          </p>
                          <p className="text-[12.5px] text-ink-subtle mt-0.5">
                            {order.date} · {order.itemCount}{' '}
                            {order.itemCount === 1 ? 'pair' : 'pairs'} ·{' '}
                            {order.customerName}
                          </p>
                        </div>
                        <span className="text-[14px] font-bold text-ink tabular-nums">
                          {formatPrice(order.total)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {topic === 'size-guide' && (
              <div>
                <h2 className="font-display text-[22px] font-bold text-ink">
                  Footwear Size Guide
                </h2>
                <p className="mt-1 text-[13.5px] text-ink-subtle">
                  All SoleX releases ship in standard US sizing. If between
                  sizes, we recommend sizing up half a size for basketball and
                  retro runners.
                </p>
                <div className="mt-5 overflow-hidden rounded-[var(--radius-card)] border border-line-subtle">
                  <table className="w-full text-left text-[13px] tabular-nums">
                    <thead className="bg-surface-muted text-ink-muted font-semibold">
                      <tr>
                        <th className="py-2.5 px-4">US</th>
                        <th className="py-2.5 px-4">UK</th>
                        <th className="py-2.5 px-4">EU</th>
                        <th className="py-2.5 px-4">Foot Length (cm)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line-subtle">
                      {SIZE_CHART.map((row) => (
                        <tr key={row.us}>
                          <td className="py-2.5 px-4 font-semibold text-ink">
                            {row.us}
                          </td>
                          <td className="py-2.5 px-4 text-ink-muted">
                            {row.uk}
                          </td>
                          <td className="py-2.5 px-4 text-ink-muted">
                            {row.eu}
                          </td>
                          <td className="py-2.5 px-4 text-ink-muted">
                            {row.cm}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {topic === 'shipping' && (
              <div>
                <h2 className="font-display text-[22px] font-bold text-ink">
                  Shipping & Delivery
                </h2>
                <div className="mt-4 space-y-3 text-[14px] leading-relaxed text-ink-muted">
                  <p>
                    Complimentary tracked express shipping applies automatically
                    on all orders over <strong className="text-ink">$100</strong>
                    . Orders under $100 ship at a flat $9.95 rate.
                  </p>
                  <p>
                    Every pair passes our multi-point studio authentication
                    check before dispatch, arriving double-boxed within 2–4
                    business days.
                  </p>
                </div>
              </div>
            )}

            {topic === 'returns' && (
              <div>
                <h2 className="font-display text-[22px] font-bold text-ink">
                  30-Day Returns & Exchanges
                </h2>
                <p className="mt-4 text-[14px] leading-relaxed text-ink-muted">
                  Unworn pairs in original packaging with the SoleX authenticity
                  tag intact can be returned or exchanged for a different size
                  within 30 days of delivery at zero restocking cost.
                </p>
              </div>
            )}

            {topic === 'faq' && (
              <div>
                <h2 className="font-display text-[22px] font-bold text-ink">
                  Frequently Asked Questions
                </h2>
                <div className="mt-4 space-y-4 text-[13.5px]">
                  <div>
                    <h3 className="font-semibold text-ink">
                      Are all sneakers 100% authentic?
                    </h3>
                    <p className="mt-1 text-ink-muted">
                      Yes. Every release is sourced directly from authorized
                      brand partners and inspected by our footwear specialists
                      prior to shipment.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink">
                      Can I combine Summer Sale pricing with promo codes?
                    </h3>
                    <p className="mt-1 text-ink-muted">
                      Yes — try code{' '}
                      <span className="font-mono font-semibold text-ink">
                        SUMMER40
                      </span>{' '}
                      or{' '}
                      <span className="font-mono font-semibold text-ink">
                        SOLEX15
                      </span>{' '}
                      inside your shopping bag.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {topic === 'contact' && (
              <div>
                <h2 className="font-display text-[22px] font-bold text-ink">
                  Contact SoleX Concierge
                </h2>
                <p className="mt-3 text-[14px] leading-relaxed text-ink-muted">
                  Need sizing guidance or release availability? Our footwear
                  concierge team responds within 2 hours, Monday through Sunday.
                </p>
                <div className="mt-5 rounded-[var(--radius-card)] bg-surface-muted p-4 space-y-2 text-[13.5px]">
                  <p>
                    <strong className="text-ink">Email:</strong>{' '}
                    concierge@solexfootwear.com
                  </p>
                  <p>
                    <strong className="text-ink">Hours:</strong> 9:00 AM – 8:00
                    PM EST
                  </p>
                </div>
              </div>
            )}

            {topic === 'stores' && (
              <div>
                <h2 className="font-display text-[22px] font-bold text-ink">
                  Flagship Studios
                </h2>
                <div className="mt-4 space-y-3 text-[13.5px] text-ink-muted">
                  {[
                    [
                      'SoHo Flagship — New York',
                      '114 Mercer Street, New York, NY',
                    ],
                    [
                      'Melrose Studio — Los Angeles',
                      '8240 Melrose Ave, Los Angeles, CA',
                    ],
                    [
                      'Shoreditch Gallery — London',
                      '48 Redchurch Street, London E2',
                    ],
                  ].map(([name, addr]) => (
                    <div
                      key={name}
                      className="flex items-start gap-3 rounded-[var(--radius-card)] bg-surface-muted p-3.5"
                    >
                      <MapPin className="w-4 h-4 text-ink mt-0.5 shrink-0" />
                      <div>
                        <p className="font-semibold text-ink">{name}</p>
                        <p className="text-[12.5px]">{addr}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(topic === 'about' ||
              topic === 'sustainability' ||
              topic === 'legal') && (
              <div>
                <h2 className="font-display text-[22px] font-bold text-ink">
                  {topic === 'about' && 'About SoleX'}
                  {topic === 'sustainability' && 'Responsible Footwear'}
                  {topic === 'legal' && 'Terms & Privacy'}
                </h2>
                <div className="mt-4 space-y-3 text-[14px] leading-relaxed text-ink-muted">
                  <p>
                    SoleX curates authentic heritage sneakers, performance
                    runners, and everyday silhouettes from the world’s premier
                    athletic houses — uniting verified provenance with
                    effortless delivery.
                  </p>
                  <div className="flex items-center gap-2 pt-2 text-[13px] font-medium text-ink">
                    <ShieldCheck className="w-4 h-4 text-accent" />
                    <span>
                      Every order protected by the SoleX Authenticity Guarantee.
                    </span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
