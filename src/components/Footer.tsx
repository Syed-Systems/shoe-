import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { validateNewsletterEmail, type NavSection } from '../lib/storeLogic';
import { EASE_OUT_QUINT } from '../lib/motionTokens';
import { SoleXLogo } from './BrandLogos';
import type { InfoModalTopic } from './InfoModal';

interface FooterProps {
  onSelectNav: (section: NavSection) => void;
  onOpenInfo: (topic: InfoModalTopic) => void;
}

export function Footer({ onSelectNav, onOpenInfo }: FooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const check = validateNewsletterEmail(email);
    if (!check.valid) {
      setError(check.error ?? 'Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubscribedEmail(email.trim());
    setEmail('');
  };

  return (
    <footer className="bg-obsidian text-ink-inverse border-t border-line-inverse">
      <div className="max-w-[var(--spacing-container)] mx-auto px-5 sm:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand & Social */}
          <div className="lg:col-span-3">
            <SoleXLogo variant="dark" className="text-[24px]" />
            <p className="mt-4 text-[13px] leading-[1.7] text-ink-inverse/60 max-w-[240px]">
              Your destination for authentic branded shoes. Quality, style, and
              comfort — all in one place.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                {
                  name: 'Instagram',
                  path: 'M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zm9.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
                },
                {
                  name: 'Facebook',
                  path: 'M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.5v3h2.7V21h3.3z',
                },
                {
                  name: 'Twitter',
                  path: 'M21 6.5c-.7.3-1.4.5-2.1.6.8-.5 1.3-1.2 1.6-2-.7.4-1.5.7-2.4.9A3.7 3.7 0 0 0 11.8 9c0 .3 0 .6.1.8-3.1-.2-5.9-1.6-7.7-3.9-.3.6-.5 1.2-.5 1.9 0 1.3.7 2.4 1.7 3.1-.6 0-1.2-.2-1.7-.5v.1c0 1.8 1.3 3.3 3 3.6-.3.1-.6.1-1 .1-.2 0-.5 0-.7-.1.5 1.5 1.9 2.5 3.5 2.6A7.5 7.5 0 0 1 3 18.2a10.5 10.5 0 0 0 5.7 1.7c6.9 0 10.6-5.7 10.6-10.6v-.5c.7-.5 1.3-1.2 1.7-2.3z',
                },
                {
                  name: 'TikTok',
                  path: 'M15.5 3h2.6c.2 1.7 1.3 3.1 2.9 3.6v2.7a6.6 6.6 0 0 1-3-.9v6.2a5.4 5.4 0 1 1-4.8-5.4v2.8a2.7 2.7 0 1 0 2.3 2.6V3z',
                },
              ].map((social) => (
                <button
                  key={social.name}
                  type="button"
                  onClick={() => onOpenInfo('about')}
                  aria-label={`SoleX on ${social.name}`}
                  className="tactile-press w-8 h-8 rounded-full bg-ink-inverse/[0.06] text-ink-inverse/70 hover:bg-ink-inverse/[0.14] hover:text-ink-inverse flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-3.5 h-3.5"
                    aria-hidden="true"
                  >
                    <path d={social.path} />
                  </svg>
                </button>
              ))}
            </div>
          </div>

          {/* Column 2: SHOP */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[12px] font-bold tracking-[0.08em] text-ink-inverse uppercase">
              Shop
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px] text-ink-inverse/60">
              {(
                [
                  ['All Shoes', 'shop'],
                  ['Men', 'men'],
                  ['Women', 'women'],
                  ['Kids', 'kids'],
                  ['Sale', 'sale'],
                ] as const
              ).map(([label, section]) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => onSelectNav(section)}
                    className="hover:text-ink-inverse transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-xs"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: CUSTOMER CARE */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[12px] font-bold tracking-[0.08em] text-ink-inverse uppercase">
              Customer Care
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px] text-ink-inverse/60">
              {(
                [
                  ['Contact Us', 'contact'],
                  ['Shipping Info', 'shipping'],
                  ['Returns & Exchanges', 'returns'],
                  ['FAQ', 'faq'],
                  ['Size Guide', 'size-guide'],
                ] as const
              ).map(([label, topic]) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => onOpenInfo(topic)}
                    className="hover:text-ink-inverse transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-xs"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: COMPANY */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[12px] font-bold tracking-[0.08em] text-ink-inverse uppercase">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px] text-ink-inverse/60">
              {(
                [
                  ['About Us', 'about'],
                  ['Careers', 'about'],
                  ['Sustainability', 'sustainability'],
                  ['Blog', 'about'],
                  ['Store Locator', 'stores'],
                ] as const
              ).map(([label, topic]) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => onOpenInfo(topic)}
                    className="hover:text-ink-inverse transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-xs"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: NEWSLETTER */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[12px] font-bold tracking-[0.08em] text-ink-inverse uppercase">
              Newsletter
            </h3>
            <p className="mt-4 text-[13px] leading-[1.6] text-ink-inverse/60">
              Get updates on new arrivals, exclusive offers and more.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-4"
              aria-label="Newsletter signup"
            >
              <div className="flex items-center rounded-[var(--radius-control)] bg-charcoal border border-line-inverse focus-within:border-accent transition-colors duration-150 overflow-hidden">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Enter your email"
                  className="w-full bg-transparent px-3.5 py-2.5 text-[13px] text-ink-inverse placeholder:text-ink-inverse/40 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="tactile-press px-3.5 py-2.5 text-ink-inverse/80 hover:text-accent cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <AnimatePresence mode="wait">
                {error && (
                  <motion.p
                    key="nl-err"
                    role="alert"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: EASE_OUT_QUINT }}
                    className="mt-2 text-[12px] text-sale-light font-medium"
                  >
                    {error}
                  </motion.p>
                )}

                {subscribedEmail && !error && (
                  <motion.p
                    key="nl-ok"
                    role="status"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: EASE_OUT_QUINT }}
                    className="mt-2 inline-flex items-center gap-1.5 text-[12px] text-accent font-medium"
                  >
                    <Check className="w-3.5 h-3.5 shrink-0" />
                    <span>Subscribed {subscribedEmail} — welcome to SoleX.</span>
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="mt-12 pt-6 border-t border-line-inverse flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-ink-inverse/45">
          <p>© 2026 SoleX. All Rights Reserved.</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenInfo('legal')}
              className="hover:text-ink-inverse/80 transition-colors duration-150 cursor-pointer"
            >
              Terms & Conditions
            </button>
            <span className="text-ink-inverse/20" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => onOpenInfo('legal')}
              className="hover:text-ink-inverse/80 transition-colors duration-150 cursor-pointer"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
