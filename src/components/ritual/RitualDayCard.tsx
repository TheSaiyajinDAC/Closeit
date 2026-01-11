import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { DayStatus } from '@/lib/ritual';

interface RitualDayCardProps {
  day: number;
  status: DayStatus;
  signature?: string;
  signedAt?: string;
  isCurrentDay: boolean;
  onSign?: () => void;
}

const statusConfig: Record<DayStatus, { label: string; className: string; symbol: string }> = {
  locked: { label: 'Locked', className: 'ritual-day-locked', symbol: '🔒' },
  pending: { label: 'Ready', className: 'ritual-day-pending', symbol: '✦' },
  complete: { label: 'Complete', className: 'ritual-day-complete', symbol: '✓' },
  failed: { label: 'Failed', className: 'ritual-day-failed', symbol: '✗' },
};

export function RitualDayCard({ day, status, signature, signedAt, isCurrentDay, onSign }: RitualDayCardProps) {
  const config = statusConfig[status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: day * 0.1 }}
      className={cn(
        'scroll-card p-6 flex flex-col items-center text-center',
        config.className,
        isCurrentDay && status === 'pending' && 'animate-glow-pulse'
      )}
    >
      {/* Day Number */}
      <div className="w-16 h-16 rounded-full border-2 border-current flex items-center justify-center mb-4">
        <span className="font-display text-2xl">
          {status === 'complete' || status === 'failed' ? config.symbol : day}
        </span>
      </div>

      {/* Day Label */}
      <h3 className="font-display text-lg tracking-wider mb-2">
        Day {day}
      </h3>

      {/* Status */}
      <span className={cn(
        'text-xs uppercase tracking-widest',
        status === 'complete' && 'text-ritual-complete',
        status === 'pending' && 'text-primary',
        status === 'failed' && 'text-destructive',
        status === 'locked' && 'text-muted-foreground'
      )}>
        {config.label}
      </span>

      {/* Signed At */}
      {signedAt && (
        <p className="mt-3 text-xs text-muted-foreground font-script italic">
          Signed: {new Date(signedAt).toLocaleString()}
        </p>
      )}

      {/* Sign Button */}
      {status === 'pending' && isCurrentDay && onSign && (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onSign}
          className="mt-4 px-6 py-2 bg-primary text-primary-foreground font-display text-sm tracking-wider hover-glow"
        >
          Sign Ritual
        </motion.button>
      )}

      {/* Signature Preview */}
      {signature && (
        <div className="mt-3 w-full">
          <p className="text-[10px] text-muted-foreground font-mono truncate">
            {signature.slice(0, 20)}...
          </p>
        </div>
      )}
    </motion.div>
  );
}
