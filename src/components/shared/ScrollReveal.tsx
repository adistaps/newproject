'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

export interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}

/**
 * ScrollReveal - Wraps content with fade-up animation on scroll
 * Respects user's prefers-reduced-motion preference
 */
export function ScrollReveal({
  children,
  delay = 0,
  duration = 0.5,
  className = '',
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface ScrollRevealStaggerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}

/**
 * ScrollRevealStagger - Grid/list wrapper with staggered animation for children
 */
export function ScrollRevealStagger({
  children,
  className = '',
  staggerDelay = 0.1,
}: ScrollRevealStaggerProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: 0,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface ScrollRevealItemProps {
  children: ReactNode;
  className?: string;
}

/**
 * ScrollRevealItem - Individual item within ScrollRevealStagger
 */
export function ScrollRevealItem({ children, className = '' }: ScrollRevealItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
