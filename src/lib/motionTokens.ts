import type { Transition } from 'motion/react';

/**
 * Emil Kowalski & Apple Fluid Interfaces Motion Constants
 * - Never use ease-in for enter animations
 * - Keep UI feedback snappy (< 300ms for overlays/controls, ~420ms for full-height sheets)
 * - Use grounded Apple springs (low bounce, high precision, 100% interruptible)
 */
export const EASE_OUT_QUINT = [0.23, 1, 0.32, 1] as const;
export const EASE_IN_OUT_QUART = [0.77, 0, 0.175, 1] as const;
export const EASE_DRAWER = [0.32, 0.72, 0, 1] as const;

export const SPRING_INDICATOR: Transition = {
  type: 'spring',
  visualDuration: 0.32,
  bounce: 0.12,
};

export const SPRING_SNAPPY: Transition = {
  type: 'spring',
  visualDuration: 0.26,
  bounce: 0.16,
};

export const TRANSITION_MODAL_ENTER: Transition = {
  duration: 0.24,
  ease: EASE_OUT_QUINT,
};

export const TRANSITION_MODAL_EXIT: Transition = {
  duration: 0.16,
  ease: EASE_OUT_QUINT,
};

export const TRANSITION_DRAWER: Transition = {
  duration: 0.42,
  ease: EASE_DRAWER,
};

export const TRANSITION_BACKDROP: Transition = {
  duration: 0.22,
  ease: EASE_OUT_QUINT,
};
