import React from 'react';
import { motion, Variants } from 'motion/react';

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: 'fade-up' | 'fade-in' | 'slide-left' | 'slide-right' | 'scale';
  delay?: number;
  duration?: number;
  staggerChildren?: number;
  className?: string;
  threshold?: number;
}

export default function ScrollReveal({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 0.8,
  staggerChildren,
  className = '',
  threshold = 0.1,
}: ScrollRevealProps) {

  const getVariants = () => {
    switch (variant) {
      case 'fade-in':
        return { hidden: { opacity: 0 }, visible: { opacity: 1 } };
      case 'slide-left':
        return { hidden: { opacity: 0, x: 50 }, visible: { opacity: 1, x: 0 } };
      case 'slide-right':
        return { hidden: { opacity: 0, x: -50 }, visible: { opacity: 1, x: 0 } };
      case 'scale':
        return { hidden: { opacity: 0, scale: 0.94 }, visible: { opacity: 1, scale: 1 } };
      case 'fade-up':
      default:
        return { hidden: { opacity: 0, y: 35 }, visible: { opacity: 1, y: 0 } };
    }
  };

  const parentVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerChildren ?? 0.12,
        delayChildren: delay,
      },
    },
  };

  // FIX: Use 'spring' as const so TypeScript narrows it to the literal type
  // instead of the broad `string` type which motion/react rejects
  const itemVariants: Variants = {
    hidden: getVariants().hidden,
    visible: {
      ...getVariants().visible,
      transition: {
        type: 'spring' as const,
        damping: 25,
        stiffness: 100,
        duration,
      },
    },
  };

  if (staggerChildren !== undefined) {
    return (
      <motion.div
        variants={parentVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: threshold }}
        className={className}
      >
        {React.Children.map(children, (child) => {
          if (!React.isValidElement(child)) return child;
          return <motion.div variants={itemVariants}>{child}</motion.div>;
        })}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={itemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: threshold }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
