import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { TOKEN_GATE_CONFIG } from '@/lib/quest';

interface TokenGateProps {
  onPayWithBorg: () => void;
  onPayWithUsdc: () => void;
  onAlternativePath: () => void;
  disabled?: boolean;
  isLoading?: boolean;
}

export function TokenGate({
  onPayWithBorg,
  onPayWithUsdc,
  onAlternativePath,
  disabled = false,
  isLoading = false,
}: TokenGateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto scroll-card p-8 sm:p-12"
    >
      <div className="text-center mb-8">
        <motion.span
          className="text-5xl sm:text-6xl mb-4 block"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          🔐
        </motion.span>
        <h2 className="font-display text-2xl sm:text-3xl tracking-wider mb-3">
          The Gate
        </h2>
        <p className="text-muted-foreground text-sm sm:text-base mb-2">
          From this point, {TOKEN_GATE_CONFIG.tokenSymbol} is required to proceed.
        </p>
        <p className="text-xs text-muted-foreground font-script italic">
          "Commitment requires sacrifice"
        </p>
      </div>

      <div className="space-y-4 mb-8">
        {/* BORG Payment - Preferred */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <motion.button
            whileHover={!disabled && !isLoading ? { scale: 1.02 } : {}}
            whileTap={!disabled && !isLoading ? { scale: 0.98 } : {}}
            onClick={onPayWithBorg}
            disabled={disabled || isLoading}
            className={cn(
              'w-full scroll-card p-6 sm:p-8',
              'border-2 border-primary/50',
              'hover:border-primary transition-colors',
              'text-left',
              disabled && 'opacity-50 cursor-not-allowed'
            )}
          >
            <div className="flex items-center justify-between mb-2">
              <div>
                <h3 className="font-display text-lg sm:text-xl tracking-wider mb-1">
                  Pay with BORG
                </h3>
                <p className="text-sm text-muted-foreground">
                  Ecosystem aligned payment
                </p>
              </div>
              <div className="text-right">
                <p className="font-display text-xl sm:text-2xl text-primary">
                  ~${TOKEN_GATE_CONFIG.borgPrice}
                </p>
                <p className="text-xs text-muted-foreground">Recommended</p>
              </div>
            </div>
          </motion.button>
        </motion.div>

        {/* USDC Payment - Penalty */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <motion.button
            whileHover={!disabled && !isLoading ? { scale: 1.02 } : {}}
            whileTap={!disabled && !isLoading ? { scale: 0.98 } : {}}
            onClick={onPayWithUsdc}
            disabled={disabled || isLoading}
            className={cn(
              'w-full scroll-card p-6 sm:p-8',
              'border-2 border-border',
              'hover:border-muted-foreground/50 transition-colors',
              'text-left',
              disabled && 'opacity-50 cursor-not-allowed'
            )}
          >
            <div className="flex items-center justify-between mb-2">
              <div>
                <h3 className="font-display text-lg sm:text-xl tracking-wider mb-1">
                  Pay with USDC
                </h3>
                <p className="text-sm text-muted-foreground">
                  Convenience penalty
                </p>
              </div>
              <div className="text-right">
                <p className="font-display text-xl sm:text-2xl text-muted-foreground">
                  ~${TOKEN_GATE_CONFIG.usdcPrice}
                </p>
                <p className="text-xs text-destructive">2x Penalty</p>
              </div>
            </div>
          </motion.button>
        </motion.div>
      </div>

      {/* Alternative Path */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="border-t border-border/30 pt-6"
      >
        <div className="text-center mb-4">
          <p className="text-sm text-muted-foreground mb-2">
            No money? Prove you are a Saiyajin.
          </p>
          <p className="text-xs text-muted-foreground font-script italic mb-4">
            "Time & effort can replace capital"
          </p>
        </div>
        <Button
          onClick={onAlternativePath}
          variant="outline"
          className="w-full font-display tracking-wider"
          disabled={disabled || isLoading}
        >
          {isLoading ? 'Processing...' : `Complete ${TOKEN_GATE_CONFIG.alternativePathDays} Day Community Support`}
        </Button>
        <p className="mt-2 text-xs text-center text-muted-foreground">
          Complete community support tasks to proceed without payment
        </p>
      </motion.div>
    </motion.div>
  );
}
