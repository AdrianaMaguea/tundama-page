import type { Variants } from 'framer-motion';

export const ease = {
  smooth: [0.25, 0.46, 0.45, 0.94] as const,
  out:    [0.0,  0.0,  0.2,  1.0 ] as const,
  spring: { type: 'spring', stiffness: 100, damping: 20 } as const,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: ease.smooth },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: ease.out },
  },
};

export const blurIn: Variants = {
  hidden: { opacity: 0, filter: 'blur(8px)', y: 12 },
  visible: {
    opacity: 1,
    filter: 'blur(0px)',
    y: 0,
    transition: { duration: 0.8, ease: ease.smooth },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: ease.smooth },
  },
};

export const stagger = (delayChildren = 0.1, staggerChildren = 0.12): Variants => ({
  hidden:  { opacity: 1 },
  visible: { opacity: 1, transition: { delayChildren, staggerChildren } },
});

export const reducedMotion: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
};
