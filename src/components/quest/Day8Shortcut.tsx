import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { DAY_8_SHORTCUT } from '@/lib/quest';

interface Day8ShortcutProps {
  onUseShortcut: () => void;
  disabled?: boolean;
  isLoading?: boolean;
}

export function Day8Shortcut({
  onUseShortcut,
  disabled = false,
  isLoading = false,
}: Day8ShortcutProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-md mx-auto scroll-card p-6 sm:p-8 border-2 border-primary/30"
    >
      <div className="text-center mb-6">
        <motion.span
          className="text-4xl sm:text-5xl mb-3 block"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          ⚡
        </motion.span>
        <h3 className="font-display text-lg sm:text-xl tracking-wider mb-2">
          Skip Ahead
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          {DAY_8_SHORTCUT.description}
        </p>
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="font-display text-2xl sm:text-3xl text-primary">
            ${DAY_8_SHORTCUT.price}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <Button
          onClick={onUseShortcut}
          className="w-full font-display tracking-wider"
          disabled={disabled || isLoading}
        >
          {isLoading ? 'Processing...' : `Pay $${DAY_8_SHORTCUT.price} & Skip to Day 9`}
        </Button>
        <p className="text-xs text-center text-muted-foreground font-script italic">
          This shortcut never blocks the free path.
        </p>
      </div>

      <div className="mt-4 pt-4 border-t border-border/30">
        <p className="text-xs text-center text-muted-foreground">
          Pay-to-skip option. You can continue normally if you prefer.
        </p>
      </div>
    </motion.div>
  );
}
