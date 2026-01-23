import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface StaggeredTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  stagger?: number;
}

export function StaggeredText({ 
  text, 
  className = '', 
  delay = 0,
  duration = 0.5,
  stagger = 0.05
}: StaggeredTextProps) {
  const letters = text.split('');

  return (
    <motion.span
      className={className}
      initial="hidden"
      animate="visible"
      variants={{
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
    >
      {letters.map((letter, i) => (
        <motion.span
          key={i}
          variants={{
            hidden: { 
              opacity: 0, 
              y: 50,
              scale: 0.8,
            },
            visible: { 
              opacity: 1, 
              y: 0,
              scale: 1,
            },
          }}
          transition={{
            duration,
            ease: [0.4, 0, 0.2, 1],
          }}
          style={{ display: 'inline-block' }}
        >
          {letter === ' ' ? '\u00A0' : letter}
        </motion.span>
      ))}
    </motion.span>
  );
}
