import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface PathChoiceProps {
  onChoose: (choice: 'left' | 'right') => void;
  disabled?: boolean;
}

export function PathChoice({ onChoose, disabled = false }: PathChoiceProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto scroll-card p-8 sm:p-12"
    >
      <div className="text-center mb-8">
        <motion.span
          className="text-5xl sm:text-6xl mb-4 block"
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          ⚖️
        </motion.span>
        <h2 className="font-display text-2xl sm:text-3xl tracking-wider mb-3">
          The Choice
        </h2>
        <p className="text-muted-foreground text-sm sm:text-base">
          Your path diverges. Choose wisely. This choice is permanent.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
        {/* Left Path */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          <motion.button
            whileHover={!disabled ? { scale: 1.02, y: -5 } : {}}
            whileTap={!disabled ? { scale: 0.98 } : {}}
            onClick={() => !disabled && onChoose('left')}
            disabled={disabled}
            className={cn(
              'w-full scroll-card p-8 sm:p-12',
              'border-2 border-border',
              'hover:border-primary/50 transition-colors',
              'text-left',
              disabled && 'opacity-50 cursor-not-allowed'
            )}
          >
            <div className="mb-4">
              <span className="text-4xl sm:text-5xl block mb-3">⬅️</span>
              <h3 className="font-display text-xl sm:text-2xl tracking-wider mb-2">
                Left Path
              </h3>
              <p className="text-muted-foreground text-sm">
                The path of tradition. Steady, known, predictable.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-border/30">
              <p className="text-xs text-muted-foreground font-script italic">
                "The old ways hold wisdom"
              </p>
            </div>
          </motion.button>
        </motion.div>

        {/* Right Path */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="relative"
        >
          <motion.button
            whileHover={!disabled ? { scale: 1.02, y: -5 } : {}}
            whileTap={!disabled ? { scale: 0.98 } : {}}
            onClick={() => !disabled && onChoose('right')}
            disabled={disabled}
            className={cn(
              'w-full scroll-card p-8 sm:p-12',
              'border-2 border-border',
              'hover:border-primary/50 transition-colors',
              'text-left',
              disabled && 'opacity-50 cursor-not-allowed'
            )}
          >
            <div className="mb-4">
              <span className="text-4xl sm:text-5xl block mb-3">➡️</span>
              <h3 className="font-display text-xl sm:text-2xl tracking-wider mb-2">
                Right Path
              </h3>
              <p className="text-muted-foreground text-sm">
                The path of discovery. Unknown, challenging, transformative.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-border/30">
              <p className="text-xs text-muted-foreground font-script italic">
                "New paths reveal new truths"
              </p>
            </div>
          </motion.button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-center"
      >
        <p className="text-xs text-muted-foreground font-script italic">
          "Wrong" choice means more work later, not a dead end.
        </p>
      </motion.div>
    </motion.div>
  );
}
