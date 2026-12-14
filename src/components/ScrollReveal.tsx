import type { ReactNode } from 'react';
import { motion, type Variants } from 'motion/react';

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export const SCROLL_VIEWPORT = {
  once: true,
  amount: 0.06,
} as const;

type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'scale' | 'fade';

interface ScrollRevealProps {
  children: ReactNode;
  variant?: RevealDirection;
  delay?: number;
  duration?: number;
  distance?: number;
  className?: string;
  immediate?: boolean;
}

function getOffset(variant: RevealDirection, distance: number) {
  switch (variant) {
    case 'up':
      return { x: 0, y: distance, scale: 1 };
    case 'down':
      return { x: 0, y: -distance, scale: 1 };
    case 'left':
      return { x: -distance, y: 0, scale: 1 };
    case 'right':
      return { x: distance, y: 0, scale: 1 };
    case 'scale':
      return { x: 0, y: Math.round(distance * 0.5), scale: 0.96 };
    case 'fade':
    default:
      return { x: 0, y: 0, scale: 1 };
  }
}

export function ScrollReveal({
  children,
  variant = 'up',
  delay = 0,
  duration = 0.72,
  distance = 28,
  className,
  immediate = false,
}: ScrollRevealProps) {
  const offset = getOffset(variant, distance);
  const initialState = {
    opacity: 0,
    x: offset.x,
    y: offset.y,
    scale: offset.scale,
  };
  const visibleState = {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
  };

  if (immediate) {
    return (
      <motion.div
        initial={initialState}
        animate={visibleState}
        transition={{ duration, delay, ease: LUXURY_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initialState}
      whileInView={visibleState}
      viewport={SCROLL_VIEWPORT}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ScrollStaggerProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
  immediate?: boolean;
}

export function ScrollStagger({
  children,
  className,
  stagger = 0.09,
  delayChildren = 0.04,
  immediate = false,
}: ScrollStaggerProps) {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };

  if (immediate) {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={SCROLL_VIEWPORT}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ScrollStaggerItemProps {
  children: ReactNode;
  className?: string;
  distance?: number;
  duration?: number;
}

export function ScrollStaggerItem({
  children,
  className,
  distance = 24,
  duration = 0.68,
}: ScrollStaggerItemProps) {
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: distance },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration,
        ease: LUXURY_EASE,
      },
    },
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}
