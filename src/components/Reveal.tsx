import { motion, useReducedMotion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';
import { fadeUp } from '../lib/motion';

type Props = {
  children: ReactNode;
  variants?: Variants;
  delay?: number;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'li' | 'figure';
};

export default function Reveal({
  children,
  variants = fadeUp,
  delay = 0,
  className = '',
  as = 'div',
}: Props) {
  const reduce = useReducedMotion();
  const MotionComp = motion[as] as typeof motion.div;
  return (
    <MotionComp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      variants={reduce ? undefined : variants}
      transition={reduce ? undefined : { delay }}
    >
      {children}
    </MotionComp>
  );
}