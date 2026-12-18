'use client';

import {
  motion,
  useMotionTemplate,
  useScroll,
  useSpring,
  useTransform,
  type HTMLMotionProps,
  type MotionValue,
} from 'motion/react';
import * as React from 'react';
import styles from './animated-cards-stack.module.css';

<<<<<<< HEAD
export type CardVariant = 'light' | 'dark' | 'glass' | 'frameless';
=======
export type CardVariant = 'light' | 'dark' | 'glass';
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78

interface ReviewProps extends React.HTMLAttributes<HTMLDivElement> {
  rating: number;
  maxRating?: number;
}

interface CardStickyProps extends Omit<HTMLMotionProps<'article'>, 'style'> {
  arrayLength: number;
  index: number;
  incrementY?: number;
  incrementZ?: number;
  incrementRotation?: number;
  variant?: CardVariant;
  style?: HTMLMotionProps<'article'>['style'];
}

interface ContainerScrollContextValue {
  scrollYProgress: MotionValue<number>;
}

const ContainerScrollContext = React.createContext<
  ContainerScrollContextValue | undefined
>(undefined);

function useContainerScrollContext(): ContainerScrollContextValue {
  const context = React.useContext(ContainerScrollContext);
  if (context === undefined) {
    throw new Error(
      'useContainerScrollContext must be used within a ContainerScrollContextProvider',
    );
  }
  return context;
}

export const ContainerScroll: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  style,
  className,
  ...props
}) => {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ['start center', 'end end'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 78,
    damping: 24,
    mass: 0.72,
  });

  return (
    <ContainerScrollContext.Provider value={{ scrollYProgress: smoothProgress }}>
      <div
        ref={scrollRef}
        className={[styles.containerScroll, className].filter(Boolean).join(' ')}
        style={style}
        {...props}
      >
        {children}
      </div>
    </ContainerScrollContext.Provider>
  );
};
ContainerScroll.displayName = 'ContainerScroll';

export const CardsContainer: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  className,
  style,
  ...props
}) => {
  return (
    <div
      className={[styles.cardsContainer, className].filter(Boolean).join(' ')}
      style={style}
      {...props}
    >
      {children}
    </div>
  );
};
CardsContainer.displayName = 'CardsContainer';

export const CardTransformed = React.forwardRef<HTMLElement, CardStickyProps>(
  (
    {
      arrayLength,
      index,
      incrementY = 10,
      incrementZ = 10,
      incrementRotation = -index + 90,
      className,
      variant = 'light',
      style,
      ...props
    },
    ref,
  ) => {
    const { scrollYProgress } = useContainerScrollContext();

    const start = index / (arrayLength + 1);
    const end = (index + 1) / (arrayLength + 1);
    const range = React.useMemo<[number, number]>(() => [start, end], [start, end]);
    const rotateRange = React.useMemo<[number, number]>(
      () => [range[0] - 1.5, range[1] / 1.5],
      [range],
    );

    const y = useTransform(scrollYProgress, range, ['0%', '-180%']);
    const rotate = useTransform(scrollYProgress, rotateRange, [incrementRotation, 0]);
    const transform = useMotionTemplate`translateZ(${
      index * incrementZ
    }px) translateY(${y}) rotate(${rotate}deg)`;

    const dx = useTransform(scrollYProgress, rotateRange, [4, 0]);
    const dy = useTransform(scrollYProgress, rotateRange, [4, 12]);
    const blur = useTransform(scrollYProgress, rotateRange, [2, 24]);
    const alpha = useTransform(scrollYProgress, rotateRange, [0.15, 0.2]);
    const lightShadow = useMotionTemplate`drop-shadow(${dx}px ${dy}px ${blur}px rgba(0, 0, 0, ${alpha}))`;
    const filter = variant !== 'dark' ? lightShadow : 'none';

    const variantClass =
      variant === 'dark'
        ? styles.cardDark
        : variant === 'glass'
          ? styles.cardGlass
<<<<<<< HEAD
          : variant === 'frameless'
            ? styles.cardFrameless
            : styles.cardLight;
=======
          : styles.cardLight;
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78

    const cardStyle: HTMLMotionProps<'article'>['style'] = {
      top: index * incrementY,
      transform,
      backfaceVisibility: 'hidden',
      zIndex: Math.max(1, (arrayLength + 3 - index) * incrementZ),
      filter,
      ...style,
    };

    return (
      <motion.article
        ref={ref}
        style={cardStyle}
        className={[styles.cardBase, variantClass, className].filter(Boolean).join(' ')}
        {...props}
      />
    );
  },
);
CardTransformed.displayName = 'CardTransformed';

export const ReviewStars = React.forwardRef<HTMLDivElement, ReviewProps>(
  ({ rating, maxRating = 5, className, ...props }, ref) => {
    const starId = React.useId();
    const filledStars = Math.floor(rating);
    const fractionalPart = rating - filledStars;
    const emptyStars = Math.max(
      0,
      maxRating - filledStars - (fractionalPart > 0 ? 1 : 0),
    );

    return (
      <div
        className={[styles.starsWrap, className].filter(Boolean).join(' ')}
        ref={ref}
        {...props}
      >
        <div className={styles.starsRow} aria-hidden="true">
          {Array.from({ length: filledStars }).map((_, idx) => (
            <svg
              key={`filled-${idx}`}
              className={styles.starIcon}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.197-1.54-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.05 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
            </svg>
          ))}
          {fractionalPart > 0 ? (
            <svg className={styles.starIcon} fill="currentColor" viewBox="0 0 20 20">
              <defs>
                <linearGradient id={`${starId}-half`}>
                  <stop offset={`${fractionalPart * 100}%`} stopColor="currentColor" />
                  <stop
                    offset={`${fractionalPart * 100}%`}
                    stopColor="rgb(209 213 219)"
                  />
                </linearGradient>
              </defs>
              <path
                d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.197-1.54-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.05 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z"
                fill={`url(#${starId}-half)`}
              />
            </svg>
          ) : null}
          {Array.from({ length: emptyStars }).map((_, idx) => (
            <svg
              key={`empty-${idx}`}
              className={`${styles.starIcon} ${styles.starEmpty}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.197-1.54-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.05 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
            </svg>
          ))}
        </div>
        <p className={styles.srOnly}>{rating}</p>
      </div>
    );
  },
);
ReviewStars.displayName = 'ReviewStars';
