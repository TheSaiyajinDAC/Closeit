import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface DoorAnimationProps {
  isOpen: boolean;
  onComplete?: () => void;
}

export function DoorAnimation({ isOpen, onComplete }: DoorAnimationProps) {
  const [animationComplete, setAnimationComplete] = useState(false);

  useEffect(() => {
    // Trigger completion after door opens (when isOpen becomes true)
    if (isOpen && !animationComplete) {
      // Wait for door open animation (1.5s) + brief pause (1s) before completing
      const timer = setTimeout(() => {
        setAnimationComplete(true);
        onComplete?.();
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [isOpen, animationComplete, onComplete]);

  return (
    <AnimatePresence>
      {!animationComplete && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative w-full max-w-lg h-[80vh] flex items-center justify-center perspective-1000">
            {/* Door Frame */}
            <div className="absolute inset-4 sm:inset-8 border-4 border-primary/30 bg-card/50" />
            
            {/* Left Door */}
            <motion.div
              className="absolute left-4 sm:left-8 top-4 sm:top-8 bottom-4 sm:bottom-8 w-[calc(50%-1rem)] sm:w-[calc(50%-2rem)] bg-card border-2 border-primary/50 origin-left"
              initial={{ rotateY: 0 }}
              animate={{ rotateY: isOpen ? -105 : 0 }}
              transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Door panel details */}
              <div className="absolute inset-2 sm:inset-4 border border-primary/20" />
              <div className="absolute inset-4 sm:inset-8 border border-primary/10" />
              <div className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-2 sm:w-3 h-6 sm:h-8 bg-primary/30 rounded-full" />
              
              {/* Door symbol */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl sm:text-4xl text-primary/30">✦</span>
              </div>
            </motion.div>

            {/* Right Door */}
            <motion.div
              className="absolute right-4 sm:right-8 top-4 sm:top-8 bottom-4 sm:bottom-8 w-[calc(50%-1rem)] sm:w-[calc(50%-2rem)] bg-card border-2 border-primary/50 origin-right"
              initial={{ rotateY: 0 }}
              animate={{ rotateY: isOpen ? 105 : 0 }}
              transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Door panel details */}
              <div className="absolute inset-2 sm:inset-4 border border-primary/20" />
              <div className="absolute inset-4 sm:inset-8 border border-primary/10" />
              <div className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-2 sm:w-3 h-6 sm:h-8 bg-primary/30 rounded-full" />
              
              {/* Door symbol */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl sm:text-4xl text-primary/30">✦</span>
              </div>
            </motion.div>

            {/* Light from inside */}
            <motion.div
              className="absolute inset-6 sm:inset-12 bg-gradient-radial from-primary/20 to-transparent"
              initial={{ opacity: 0 }}
              animate={{ opacity: isOpen ? 1 : 0 }}
              transition={{ duration: 1, delay: 0.8 }}
            />

            {/* Title */}
            <motion.div
              className="absolute bottom-2 sm:bottom-4 left-0 right-0 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <p className="font-display text-xs sm:text-sm tracking-[0.3em] text-primary/60">
                THE DOOR OPENS
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
