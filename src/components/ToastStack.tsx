import { AnimatePresence, motion } from 'motion/react';
import { Check, Heart, ShoppingBag } from 'lucide-react';
import { EASE_OUT_QUINT } from '../lib/motionTokens';

export interface ToastNotice {
  id: number;
  title: string;
  subtitle?: string;
  icon?: 'bag' | 'heart' | 'check';
  actionLabel?: string;
  onAction?: () => void;
}

interface ToastStackProps {
  toast: ToastNotice | null;
  onDismiss: () => void;
}

export function ToastStack({ toast, onDismiss }: ToastStackProps) {
  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2 max-w-[calc(100vw-2.5rem)]"
    >
      <AnimatePresence mode="popLayout">
        {toast && (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, y: 14, scale: 0.96, filter: 'blur(3px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 8, scale: 0.96, filter: 'blur(2px)' }}
            transition={{ duration: 0.24, ease: EASE_OUT_QUINT }}
            className="pointer-events-auto flex items-center gap-3 rounded-[var(--radius-card)] bg-obsidian/95 backdrop-blur-md text-ink-inverse px-4 py-3 surface-dark-glass min-w-[260px] max-w-[360px]"
          >
            <div className="w-7 h-7 rounded-[var(--radius-inner)] bg-ink-inverse/10 text-accent flex items-center justify-center shrink-0">
              {toast.icon === 'bag' && <ShoppingBag className="w-3.5 h-3.5" />}
              {toast.icon === 'heart' && <Heart className="w-3.5 h-3.5" />}
              {(!toast.icon || toast.icon === 'check') && (
                <Check className="w-3.5 h-3.5" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-semibold leading-snug text-ink-inverse truncate">
                {toast.title}
              </p>
              {toast.subtitle && (
                <p className="text-[11.5px] text-ink-inverse/65 truncate mt-0.5">
                  {toast.subtitle}
                </p>
              )}
            </div>

            {toast.actionLabel && toast.onAction && (
              <button
                type="button"
                onClick={() => {
                  toast.onAction?.();
                  onDismiss();
                }}
                className="tactile-press shrink-0 px-2.5 py-1 rounded-[var(--radius-chip)] bg-canvas text-ink text-[11.5px] font-semibold hover:bg-accent-light cursor-pointer"
              >
                {toast.actionLabel}
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
