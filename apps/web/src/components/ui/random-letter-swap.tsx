'use client';

import { MotionConfig, motion, useReducedMotion, type Transition } from 'motion/react';
import { useCallback, useMemo, useState } from 'react';
import styles from './random-letter-swap.module.css';

export interface RandomLetterSwapProps {
  label: string;
  active?: boolean;
  seed?: number;
  reverse?: boolean;
  transition?: Transition;
  staggerDuration?: number;
  className?: string;
}

function createSeededOrder(length: number, seed: number): number[] {
  const order = Array.from({ length }, (_, idx) => idx);
  if (seed === 0) {
    return order;
  }

  let state = (seed ^ 0x9e3779b9) >>> 0;
  for (let i = order.length - 1; i > 0; i -= 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    const current = order[i];
    const target = order[j];
    if (current !== undefined && target !== undefined) {
      order[i] = target;
      order[j] = current;
    }
  }
  return order;
}

export function RandomLetterSwap({
  label,
  active,
  seed,
  reverse = false,
  transition = { duration: 0.6, type: 'spring' },
  staggerDuration = 0.025,
  className = '',
}: RandomLetterSwapProps) {
  const prefersReducedMotion = useReducedMotion();
  const letters = useMemo(() => Array.from(label), [label]);
  const isControlled = active !== undefined;
  const [internalActive, setInternalActive] = useState(false);
  const [internalSeed, setInternalSeed] = useState(0);

  const isSwapActive = isControlled ? active : internalActive;
  const activeSeed = seed ?? internalSeed;

  const staggerOrder = useMemo(
    () => createSeededOrder(letters.length, activeSeed),
    [letters.length, activeSeed],
  );

  const handleActivate = useCallback(() => {
    if (isControlled) return;
    setInternalSeed((prev) => prev + 1);
    setInternalActive(true);
  }, [isControlled]);

  const handleDeactivate = useCallback(() => {
    if (isControlled) return;
    setInternalActive(false);
  }, [isControlled]);

  const rootClass = `${styles.root} ${
    isControlled ? '' : styles.rootInteractive
  } ${className}`.trim();

  return (
    <MotionConfig reducedMotion="user">
      <span
        className={rootClass}
        onMouseEnter={isControlled ? undefined : handleActivate}
        onMouseLeave={isControlled ? undefined : handleDeactivate}
      >
        {letters.map((char, index) => {
          if (char === ' ') {
            return (
              <span key={`${index}-space`} className={styles.spaceChar}>
                {' '}
              </span>
            );
          }

          const rank = staggerOrder[index] ?? index;
          const shouldAnimate = isSwapActive && !prefersReducedMotion;
          const targetY = shouldAnimate ? (reverse ? '100%' : '-100%') : '0%';

          return (
            <span key={`${index}-${char}`} className={styles.letterClip}>
              <motion.span
                className={`${styles.letterTrack} ${
                  reverse ? styles.letterTrackReverse : ''
                }`.trim()}
                data-letter={char}
                initial={false}
                animate={{ y: targetY }}
                transition={{
                  ...transition,
                  delay: rank * staggerDuration,
                }}
              >
                {char}
              </motion.span>
            </span>
          );
        })}
      </span>
    </MotionConfig>
  );
}
