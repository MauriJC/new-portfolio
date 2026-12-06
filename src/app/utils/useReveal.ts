'use client';

import { useReducedMotion } from 'framer-motion';

export function useReveal(axis: 'x' | 'y' = 'y', distance = 32, duration = 0.6) {
  const reduce = useReducedMotion();
  const viewport = { once: true, amount: 0.3 };

  if (reduce) {
    return {
      initial: false as const,
      whileInView: undefined,
      transition: { duration: 0 },
      viewport,
    };
  }

  const offset = axis === 'x' ? { x: distance } : { y: distance };
  const rest = axis === 'x' ? { x: 0 } : { y: 0 };

  return {
    initial: { opacity: 0, ...offset },
    whileInView: { opacity: 1, ...rest },
    transition: { duration },
    viewport,
  };
}
