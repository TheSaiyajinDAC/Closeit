import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { triggerFeedback } from '@/lib/feedback';
import { Confetti } from './Confetti';
import { X } from 'lucide-react';

interface DoorCloseAnimationProps {
  onComplete?: () => void;
  trigger?: boolean;
  dayCompleted?: number;
  nextSignTime?: Date | null;
}

function formatCountdown(ms: number): string {
  const hours = Math.floor(ms / (1000 * 60 * 60));
  const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((ms % (1000 * 60)) / 1000);
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

export function DoorCloseAnimation({ onComplete, trigger = false, dayCompleted = 1, nextSignTime }: DoorCloseAnimationProps) {
  const [phase, setPhase] = useState<'idle' | 'closing' | 'sealed' | 'celebrating' | 'done'>('idle');
  const [countdown, setCountdown] = useState<string>('');
  const [showConfetti, setShowConfetti] = useState(false);

  // Reset when trigger changes from true to false
  useEffect(() => {
    if (!trigger) {
      setPhase('idle');
      setShowConfetti(false);
    }
  }, [trigger]);

  // Start animation when trigger becomes true
  useEffect(() => {
    if (trigger && phase === 'idle') {
      setPhase('closing');
      triggerFeedback('door-close');
      
      const sealTimer = setTimeout(() => {
        setPhase('sealed');
      }, 1200);

      const celebrateTimer = setTimeout(() => {
        setPhase('celebrating');
        setShowConfetti(true);
        triggerFeedback('mint-success');
      }, 1800);

      // No auto-dismiss - user must click to continue

      return () => {
        clearTimeout(sealTimer);
        clearTimeout(celebrateTimer);
      };
    }
  }, [trigger, phase]);

  const handleDismiss = () => {
    setPhase('done');
    setShowConfetti(false);
    onComplete?.();
  };

  // Countdown timer
  useEffect(() => {
    if (phase === 'celebrating' && nextSignTime) {
      const interval = setInterval(() => {
        const now = new Date();
        const diff = nextSignTime.getTime() - now.getTime();
        if (diff > 0) {
          setCountdown(formatCountdown(diff));
        } else {
          setCountdown('00:00:00');
        }
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [phase, nextSignTime]);

  const isRitualComplete = dayCompleted >= 3;

  return (
    <>
      <Confetti isActive={showConfetti} particleCount={80} duration={5000} />
      
      <AnimatePresence>
        {phase !== 'done' && phase !== 'idle' && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Close button - always visible to dismiss the modal */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              onClick={handleDismiss}
              className="absolute top-4 right-4 z-[60] p-2 rounded-full bg-background/90 backdrop-blur-sm border border-border/50 text-muted-foreground hover:text-foreground hover:bg-background transition-all hover:scale-110 shadow-lg"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </motion.button>
            
            <div className="relative w-64 sm:w-80 h-80 sm:h-96">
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
                animate={{ rotateY: 0 }}
                transition={{ duration: 1.0, ease: [0.4, 0, 0.2, 1] }}
                style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
              >
                <div className="absolute inset-3 border border-primary/20">
                  <div className="absolute inset-3 border border-primary/10" />
                </div>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 w-2 h-6 bg-primary/40 rounded-sm" />
                
                <motion.div 
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: phase === 'sealed' || phase === 'celebrating' ? 1 : 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <span className="text-xl sm:text-2xl text-primary/50">P</span>
                </motion.div>
              </motion.div>

              {/* Right Door */}
              <motion.div
                className="absolute right-0 top-0 bottom-0 w-1/2 bg-card border-l border-primary/30 origin-right overflow-hidden"
                initial={{ rotateY: 90 }}
                animate={{ rotateY: 0 }}
                transition={{ duration: 1.0, ease: [0.4, 0, 0.2, 1] }}
                style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
              >
                <div className="absolute inset-3 border border-primary/20">
                  <div className="absolute inset-3 border border-primary/10" />
                </div>
                <div className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-6 bg-primary/40 rounded-sm" />
                
                <motion.div 
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: phase === 'sealed' || phase === 'celebrating' ? 1 : 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <span className="text-xl sm:text-2xl text-primary/50">T</span>
                </motion.div>
              </motion.div>

              {/* Center seal that appears when closed */}
              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ 
                  scale: phase === 'sealed' || phase === 'celebrating' ? 1 : 0, 
                  opacity: phase === 'sealed' || phase === 'celebrating' ? 1 : 0 
                }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <motion.div 
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-primary bg-background flex items-center justify-center"
                  animate={phase === 'celebrating' ? { 
                    boxShadow: ['0 0 20px hsl(var(--primary) / 0.3)', '0 0 40px hsl(var(--primary) / 0.6)', '0 0 20px hsl(var(--primary) / 0.3)']
                  } : {}}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <span className="text-xl sm:text-2xl">{phase === 'celebrating' ? '✨' : '🔒'}</span>
                </motion.div>
              </motion.div>

              {/* Glow effect on seal */}
              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 sm:w-32 sm:h-32 rounded-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: phase === 'sealed' || phase === 'celebrating' ? [0, 0.5, 0.3] : 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                style={{
                  background: 'radial-gradient(circle, hsl(var(--primary) / 0.3) 0%, transparent 70%)',
                }}
              />
            </div>

            {/* Text */}
            <motion.div
              className="absolute bottom-12 sm:bottom-16 left-0 right-0 text-center px-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <AnimatePresence mode="wait">
                {phase === 'closing' && (
                  <motion.div
                    key="closing"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <p className="font-display text-base sm:text-lg tracking-[0.2em] text-muted-foreground">
                      CLOSING THE DOOR...
                    </p>
                  </motion.div>
                )}
                
                {phase === 'sealed' && (
                  <motion.div
                    key="sealed"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <p className="font-display text-base sm:text-lg tracking-[0.2em] text-primary">
                      🔒 DOOR CLOSED
                    </p>
                  </motion.div>
                )}
                
                {phase === 'celebrating' && (
                  <motion.div
                    key="celebrating"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-3"
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', delay: 0.2 }}
                      className="text-4xl sm:text-5xl mb-2"
                    >
                      🎉
                    </motion.div>
                    <motion.p 
                      className="font-display text-lg sm:text-xl tracking-[0.2em] text-primary"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      DAY {dayCompleted} COMPLETE!
                    </motion.p>
                    
                    <motion.p 
                      className="font-script text-sm italic text-muted-foreground"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      Your commitment is recorded on-chain
                    </motion.p>

                    {!isRitualComplete && nextSignTime && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="mt-4 p-3 bg-muted/30 border border-border/50 rounded-lg"
                      >
                        <p className="text-xs text-muted-foreground mb-1">NEXT DOOR OPENS IN</p>
                        <p className="font-mono text-xl sm:text-2xl text-primary font-bold tracking-wider">
                          {countdown || '24:00:00'}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Return tomorrow to continue your ritual
                        </p>
                      </motion.div>
                    )}

                    {isRitualComplete && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="mt-4 p-3 bg-primary/10 border border-primary/30 rounded-lg"
                      >
                        <p className="font-display text-sm text-primary tracking-wider">
                          ✨ RITUAL COMPLETE ✨
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          You may now claim your Seal
                        </p>
                      </motion.div>
                    )}
                    {/* Dismiss button */}
                    <motion.button
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1 }}
                      onClick={handleDismiss}
                      className="mt-4 px-6 py-2 bg-primary text-primary-foreground font-display text-sm tracking-wider hover:bg-primary/90 transition-colors"
                    >
                      Continue
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
