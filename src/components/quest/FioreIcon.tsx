import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface FioreIconProps {
  visible: boolean;
  available: boolean;
  clicked: boolean;
  onClick: () => void;
  position?: { top?: string; right?: string; bottom?: string; left?: string };
}

export function FioreIcon({
  visible,
  available,
  clicked,
  onClick,
  position = { top: '10%', right: '5%' },
}: FioreIconProps) {
  if (!visible) return null;

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: visible ? 1 : 0,
      }}
      whileHover={available && !clicked ? { scale: 1.2, rotate: 15 } : {}}
      whileTap={available && !clicked ? { scale: 0.9 } : {}}
      onClick={available && !clicked ? onClick : undefined}
      disabled={!available || clicked}
      className={cn(
        'fixed z-50 w-12 h-12 sm:w-16 sm:h-16 rounded-full',
        'flex items-center justify-center',
        'bg-background/80 backdrop-blur-sm',
        'border-2 border-primary/30',
        'shadow-lg',
        'transition-all duration-300',
        available && !clicked && 'cursor-pointer hover:border-primary hover:shadow-xl',
        clicked && 'opacity-50 cursor-not-allowed',
        !available && 'opacity-30 cursor-not-allowed'
      )}
      style={position}
      title={clicked ? 'Already clicked' : available ? 'Click to unlock hidden route' : 'Not available yet'}
    >
      <motion.span
        className="text-2xl sm:text-3xl"
        animate={
          available && !clicked
            ? {
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1],
              }
            : {}
        }
        transition={{ duration: 2, repeat: available && !clicked ? Infinity : 0 }}
      >
        🌸
      </motion.span>
      
      {available && !clicked && (
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-primary/50"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 0, 0.5],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}
    </motion.button>
  );
}
