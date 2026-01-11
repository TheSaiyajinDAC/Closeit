import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ChevronRight, X } from 'lucide-react';

interface OnboardingModalProps {
  isOpen: boolean;
  onComplete: () => void;
}

const SLIDES = [
  {
    icon: '🚪',
    title: 'The Door Awaits',
    subtitle: 'Welcome to Primum Tempus',
    description: 'An ancient ritual economy spanning eleven chains. A ceremony of commitment, patience, and reward.',
    accent: 'Close the door. Seal your oath.',
  },
  {
    icon: '🕯️',
    title: 'The Three-Day Ritual',
    subtitle: 'Day 1: The First Oath',
    description: 'Your journey begins with a single commitment. Sign your first oath to enter the ritual.',
    accent: 'Return within 24 hours to continue...',
    days: [
      { day: 1, label: 'First Oath', status: 'active' },
      { day: 2, label: 'Continuation', status: 'pending' },
      { day: 3, label: 'Completion', status: 'pending' },
    ],
  },
  {
    icon: '📜',
    title: 'The Seal',
    subtitle: 'Mint Your Proof',
    description: 'Complete the ritual to mint your Ritual NFT — proof of your dedication sealed on-chain forever.',
    accent: 'Early participants receive OG status with 2x rewards.',
  },
  {
    icon: '🔥',
    title: 'The Release',
    subtitle: 'Burn to Claim',
    description: 'When ready, burn your NFT to release its power. Claim $RITUAL tokens from the treasury.',
    accent: 'The choice is yours. The timing is sacred.',
  },
  {
    icon: '⛓️',
    title: 'Eleven Chains, One Ritual',
    subtitle: 'Choose Your Path',
    description: 'Ethereum, Base, Arbitrum, and more. The door opens on all paths. Your commitment transcends chains.',
    accent: 'Begin your journey now.',
    final: true,
  },
];

export function OnboardingModal({ isOpen, onComplete }: OnboardingModalProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);

  const handleNext = () => {
    if (currentSlide < SLIDES.length - 1) {
      setDirection(1);
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const handleDotClick = (index: number) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  };

  const slide = SLIDES[currentSlide];

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? '-100%' : '100%',
      opacity: 0,
    }),
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-md p-4"
    >
      {/* Skip Button */}
      <button
        onClick={handleSkip}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 text-sm"
      >
        <span className="hidden sm:inline">Skip</span>
        <X className="w-5 h-5" />
      </button>

      {/* Content Container */}
      <div className="w-full max-w-lg relative overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="w-full"
          >
            <div className="scroll-card p-6 sm:p-10 text-center">
              {/* Icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', delay: 0.2 }}
              >
                <motion.span
                  className="text-5xl sm:text-7xl block mb-4 sm:mb-6"
                  animate={{
                    y: [0, -8, 0],
                    filter: [
                      'drop-shadow(0 0 10px hsl(var(--primary) / 0.3))',
                      'drop-shadow(0 0 20px hsl(var(--primary) / 0.5))',
                      'drop-shadow(0 0 10px hsl(var(--primary) / 0.3))',
                    ],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  {slide.icon}
                </motion.span>
              </motion.div>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-xs sm:text-sm text-primary uppercase tracking-[0.2em] mb-2"
              >
                {slide.subtitle}
              </motion.p>

              {/* Title */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="font-display text-2xl sm:text-3xl tracking-wider mb-4 text-gradient-gold"
              >
                {slide.title}
              </motion.h2>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-6"
              >
                {slide.description}
              </motion.p>

              {/* Days Visual (for slide 2) */}
              {slide.days && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="flex justify-center gap-2 sm:gap-4 mb-6"
                >
                  {slide.days.map((day, i) => (
                    <motion.div
                      key={day.day}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.7 + i * 0.1 }}
                      className={`p-2 sm:p-3 border text-center min-w-[70px] sm:min-w-[80px] ${
                        day.status === 'active'
                          ? 'border-primary bg-primary/10'
                          : 'border-border/50 bg-muted/20'
                      }`}
                    >
                      <span className="text-lg sm:text-xl block mb-1">
                        {day.status === 'active' ? '🕯️' : day.day === 2 ? '⏳' : '🔐'}
                      </span>
                      <p className="text-xs font-display text-muted-foreground">Day {day.day}</p>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {/* Accent Text */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="font-script text-sm italic text-primary/70"
              >
                {slide.accent}
              </motion.p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="mt-6 sm:mt-8 flex flex-col items-center gap-4 sm:gap-6">
          {/* Progress Dots */}
          <div className="flex justify-center gap-2">
            {SLIDES.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentSlide
                    ? 'w-6 bg-primary'
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
              />
            ))}
          </div>

          {/* Next / Begin Button */}
          <Button
            onClick={handleNext}
            size="lg"
            className="font-display tracking-wider gap-2 px-6 sm:px-8"
          >
            {slide.final ? 'Begin Your Journey' : 'Continue'}
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Floating Symbols Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {['✦', '◇', '○', '△'].map((symbol, i) => (
          <motion.div
            key={i}
            className="absolute text-primary/10 text-2xl sm:text-4xl"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 0.3, 0],
              y: [0, -50, -100],
              x: [0, (i % 2 ? 20 : -20), 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              delay: i * 1.5,
            }}
            style={{
              left: `${15 + i * 20}%`,
              top: `${60 + (i % 3) * 10}%`,
            }}
          >
            {symbol}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
