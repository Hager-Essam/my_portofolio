import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import type { CSSProperties, ReactNode } from 'react';

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  once?: boolean;
  amount?: number;
  style?: CSSProperties;
};

/**
 * Subtle fade + rise used for blocks. Only opacity/transform are animated.
 */
export const Reveal = ({
  children,
  className,
  delay = 0,
  y = 24,
  duration = 0.8,
  once = true,
  amount = 0.25,
  style,
}: RevealProps) => {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      style={style}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: EASE_OUT_EXPO }}
    >
      {children}
    </motion.div>
  );
};

type MaskedLineProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  /** Animate on mount instead of waiting for the scroll observer. */
  immediate?: boolean;
};

/**
 * A single line of type that rises out of an overflow mask.
 * The mask lives on the parent so gradients inside stay intact.
 */
export const MaskedLine = ({
  children,
  className = '',
  delay = 0,
  duration = 0.95,
  immediate = false,
}: MaskedLineProps) => {
  const reduced = useReducedMotion();
  const maskRef = useRef<HTMLSpanElement>(null);
  // The inner span starts clipped by its mask, so observing the inner element
  // would never report an intersection. Observe the mask instead.
  const inView = useInView(maskRef, { once: true, amount: 0.4 });
  const revealed = immediate || inView;

  return (
    <span ref={maskRef} className={`line-mask ${className}`.trim()}>
      <motion.span
        className="line-inner"
        initial={reduced ? false : { y: '115%' }}
        animate={revealed || reduced ? { y: '0%' } : undefined}
        transition={{ duration, delay, ease: EASE_OUT_EXPO }}
      >
        {children}
      </motion.span>
    </span>
  );
};

type SplitWordsProps = {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
};

/**
 * Word-by-word masked reveal. Used for multi-line supporting copy.
 */
export const SplitWords = ({
  text,
  className = '',
  delay = 0,
  stagger = 0.035,
  duration = 0.7,
}: SplitWordsProps) => {
  const reduced = useReducedMotion();
  const words = text.split(' ');

  if (reduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <motion.span
      className={`split-words ${className}`.trim()}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
      aria-label={text}
    >
      {words.map((word, index) => (
        <span className="split-word" key={`${word}-${index}`} aria-hidden="true">
          <motion.span
            className="split-word-inner"
            variants={{
              hidden: { y: '110%', opacity: 0 },
              visible: {
                y: '0%',
                opacity: 1,
                transition: {
                  duration,
                  delay: delay + index * stagger,
                  ease: EASE_OUT_EXPO,
                },
              },
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
};

/** Shared variants for staggered lists. */
export const staggerContainer = (stagger = 0.08, delay = 0) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

export const fadeUpItem = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT_EXPO },
  },
};
