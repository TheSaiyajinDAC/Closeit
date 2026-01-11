import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface DoorCloseAnimationProps {
  onComplete?: () => void;
  trigger?: boolean;
}

export function DoorCloseAnimation({ onComplete, trigger = false }: DoorCloseAnimationProps) {
  const [phase, setPhase] = useState<'idle' | 'closing' | 'sealed' | 'done'>('idle');

  const startAnimation = () => {
    if (phase !== 'idle') return;
    setPhase('closing');
    
    setTimeout(() => {
      setPhase('sealed');
    }, 1500);

    setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 3000);
  };

  if (trigger && phase === 'idle') {
    startAnimation();
  }

  return (
    <AnimatePresence>
      {phase !== 'done' && phase !== 'idle' && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative w-80 h-96">
            {/* Door Frame */}
            <div className="absolute inset-0 border-4 border-primary/40 bg-muted/20">
              {/* Frame corners */}
              <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-primary" />
              <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-primary" />
              <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-primary" />
              <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-primary" />
            </div>

            {/* Left Door */}
            <motion.div
              className="absolute left-0 top-0 bottom-0 w-1/2 bg-card border-r border-primary/30 origin-left overflow-hidden"
              initial={{ rotateY: -90 }}
              animate={{ rotateY: phase === 'closing' || phase === 'sealed' ? 0 : -90 }}
              transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
              style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
            >
              {/* Panel designs */}
              <div className="absolute inset-3 border border-primary/20">
                <div className="absolute inset-3 border border-primary/10" />
              </div>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 w-2 h-6 bg-primary/40 rounded-sm" />
              
              {/* Symbol */}
              <motion.div 
                className="absolute inset-0 flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: phase === 'sealed' ? 1 : 0 }}
                transition={{ delay: 0.3 }}
              >
                <span className="text-2xl text-primary/50">P</span>
              </motion.div>
            </motion.div>

            {/* Right Door */}
            <motion.div
              className="absolute right-0 top-0 bottom-0 w-1/2 bg-card border-l border-primary/30 origin-right overflow-hidden"
              initial={{ rotateY: 90 }}
              animate={{ rotateY: phase === 'closing' || phase === 'sealed' ? 0 : 90 }}
              transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
              style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
            >
              {/* Panel designs */}
              <div className="absolute inset-3 border border-primary/20">
                <div className="absolute inset-3 border border-primary/10" />
              </div>
              <div className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-6 bg-primary/40 rounded-sm" />
              
              {/* Symbol */}
              <motion.div 
                className="absolute inset-0 flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: phase === 'sealed' ? 1 : 0 }}
                transition={{ delay: 0.3 }}
              >
                <span className="text-2xl text-primary/50">T</span>
              </motion.div>
            </motion.div>

            {/* Center seal that appears when closed */}
            <motion.div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: phase === 'sealed' ? 1 : 0, 
                opacity: phase === 'sealed' ? 1 : 0 
              }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="w-16 h-16 rounded-full border-2 border-primary bg-background flex items-center justify-center">
                <span className="text-2xl">🔒</span>
              </div>
            </motion.div>

            {/* Glow effect on seal */}
            <motion.div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === 'sealed' ? [0, 0.5, 0.3] : 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              style={{
                background: 'radial-gradient(circle, hsl(var(--primary) / 0.3) 0%, transparent 70%)',
              }}
            />
          </div>

          {/* Text */}
          <motion.div
            className="absolute bottom-20 left-0 right-0 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <motion.p 
              className="font-display text-lg tracking-[0.2em] text-primary"
              animate={{ opacity: phase === 'sealed' ? [1, 0.5, 1] : 1 }}
              transition={{ duration: 2, repeat: phase === 'sealed' ? 0 : Infinity }}
            >
              {phase === 'closing' && 'CLOSING THE DOOR...'}
              {phase === 'sealed' && 'THE DOOR IS SEALED'}
            </motion.p>
            <motion.p
              className="font-script text-sm italic text-muted-foreground mt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === 'sealed' ? 1 : 0 }}
              transition={{ delay: 0.8 }}
            >
              Your commitment is recorded
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
