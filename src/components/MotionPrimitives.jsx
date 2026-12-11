import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1];

export function MaskedLineReveal({
  children,
  mode = 'scroll',
  delay = 0,
  duration = 0.72,
  className,
  style,
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  const animProps =
    mode === 'scroll'
      ? {
          initial: { y: '110%', opacity: 0, rotate: 1.1 },
          whileInView: { y: '0%', opacity: 1, rotate: 0 },
          viewport: { once: false, amount: 0.25 },
        }
      : {
          initial: { y: '110%', opacity: 0, rotate: 1.1 },
          animate: { y: '0%', opacity: 1, rotate: 0 },
        };

  return (
    <div style={{ overflow: 'hidden', paddingBottom: '0.08em' }}>
      <motion.div
        {...animProps}
        transition={{ duration, delay, ease: EASE }}
        className={className}
        style={{ willChange: 'transform, opacity', ...style }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function ScrubReveal({
  children,
  index = 0,
  direction = 'up',
  className,
  style,
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const start = Math.min(0.2, 0.04 + index * 0.03);
  const settled = Math.min(0.46, 0.26 + index * 0.035);
  const xOffset = direction === 'left' ? -28 : direction === 'right' ? 28 : 0;

  const x = useTransform(scrollYProgress, [start, settled, 0.82, 0.98], [xOffset, 0, 0, -xOffset * 0.3]);
  const y = useTransform(scrollYProgress, [start, settled, 0.82, 0.98], [40, 0, -8, -28]);
  const scale = useTransform(scrollYProgress, [start, settled, 0.82, 0.98], [0.97, 1, 1, 0.985]);
  const opacity = useTransform(scrollYProgress, [start, settled, 0.82, 0.98], [0, 1, 1, 0.2]);

  if (prefersReduced) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x, y, scale, opacity, willChange: 'transform, opacity', ...style }}
    >
      {children}
    </motion.div>
  );
}
