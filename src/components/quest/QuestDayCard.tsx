import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { DayStatus, DayType } from '@/lib/quest';
import { Button } from '@/components/ui/button';

interface QuestDayCardProps {
  day: number;
  status: DayStatus;
  type: DayType;
  action?: string;
  signature?: string;
  signedAt?: string;
  isCurrentDay: boolean;
  canSign?: boolean;
  timeUntilSign?: { hours: number; minutes: number; seconds: number };
  requiresTribute?: boolean;
  tributePaid?: boolean;
  onSign?: () => void;
}

const statusConfig: Record<DayStatus, { label: string; className: string; symbol: string }> = {
  locked: { label: 'Locked', className: 'ritual-day-locked', symbol: '🔒' },
  pending: { label: 'Ready', className: 'ritual-day-pending', symbol: '✦' },
  complete: { label: 'Complete', className: 'ritual-day-complete', symbol: '✓' },
  failed: { label: 'Failed', className: 'ritual-day-failed', symbol: '✗' },
  skipped: { label: 'Skipped', className: 'ritual-day-skipped', symbol: '→' },
};

const typeConfig: Record<DayType, { label: string; icon: string }> = {
  action: { label: 'Action', icon: '🚪' },
  stillness: { label: 'Stillness', icon: '🧘' },
  ritual: { label: 'Ritual', icon: '🕯️' },
  disturbance: { label: 'Disturbance', icon: '⚡' },
  choice: { label: 'Choice', icon: '⚖️' },
  gate: { label: 'Gate', icon: '🚧' },
  bridge: { label: 'Bridge', icon: '🌉' },
};

function formatTime(time: { hours: number; minutes: number; seconds: number }): string {
  return `${time.hours.toString().padStart(2, '0')}:${time.minutes.toString().padStart(2, '0')}:${time.seconds.toString().padStart(2, '0')}`;
}

function getActionLabel(action?: string): string {
  if (!action) return 'Continue';
  if (action === 'CloseTheDoor') return 'Close The Door';
  if (action === 'KneelAndPray') return 'Kneel & Pray';
  if (action === 'ChoosePath') return 'Choose Path';
  if (action === 'Stillness') return 'Stillness';
  if (action === 'Disturbance') return 'Disturbance';
  if (action === 'Gate') return 'Gate';
  return action;
}

export function QuestDayCard({
  day,
  status,
  type,
  action,
  signature,
  signedAt,
  isCurrentDay,
  canSign = true,
  timeUntilSign,
  requiresTribute = false,
  tributePaid = false,
  onSign,
}: QuestDayCardProps) {
  const config = statusConfig[status];
  const typeInfo = typeConfig[type];
  const isWaiting = isCurrentDay && status === 'pending' && !canSign && timeUntilSign;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: day * 0.05 }}
      className={cn(
        'scroll-card p-4 sm:p-6 flex flex-col items-center text-center',
        config.className,
        isCurrentDay && status === 'pending' && canSign && 'animate-glow-pulse',
        type === 'stillness' && 'opacity-75'
      )}
    >
      {/* Day Number & Type Icon */}
      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-current flex items-center justify-center mb-3 sm:mb-4 relative">
        <span className="font-display text-xl sm:text-2xl">
          {status === 'complete' || status === 'failed' ? config.symbol : day}
        </span>
        {status === 'pending' && (
          <motion.span
            className="absolute -top-1 -right-1 text-lg"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {typeInfo.icon}
          </motion.span>
        )}
      </div>

      {/* Day Label */}
      <h3 className="font-display text-base sm:text-lg tracking-wider mb-1">
        Day {day}
      </h3>

      {/* Type Label */}
      <span className="text-[10px] sm:text-xs uppercase tracking-widest text-muted-foreground mb-2">
        {typeInfo.label}
      </span>

      {/* Status */}
      <span className={cn(
        'text-[10px] sm:text-xs uppercase tracking-widest',
        status === 'complete' && 'text-ritual-complete',
        status === 'pending' && canSign && 'text-primary',
        status === 'pending' && !canSign && 'text-muted-foreground',
        status === 'failed' && 'text-destructive',
        status === 'locked' && 'text-muted-foreground'
      )}>
        {isWaiting ? 'Waiting' : config.label}
      </span>

      {/* Tribute Indicator */}
      {requiresTribute && (
        <div className="mt-2 text-[10px] text-muted-foreground">
          {tributePaid ? (
            <span className="text-ritual-complete">Tribute Paid</span>
          ) : (
            <span className="text-destructive">$1 Tribute Required</span>
          )}
        </div>
      )}

      {/* Signed At */}
      {signedAt && (
        <p className="mt-2 text-[10px] text-muted-foreground font-script italic">
          {new Date(signedAt).toLocaleDateString()}
        </p>
      )}

      {/* Waiting countdown */}
      {isWaiting && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 p-2 bg-muted/30 border border-border/50 rounded"
        >
          <p className="text-[10px] text-muted-foreground mb-1">DOOR OPENS IN</p>
          <p className="font-mono text-xs sm:text-sm text-primary font-bold">
            {formatTime(timeUntilSign)}
          </p>
        </motion.div>
      )}

      {/* Sign Button - only show if can sign */}
      {status === 'pending' && isCurrentDay && canSign && onSign && (
        <motion.div
          className="mt-4 w-full"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Button
            onClick={onSign}
            className="w-full font-display text-xs sm:text-sm tracking-wider"
            disabled={false}
          >
            {getActionLabel(action)}
          </Button>
          {requiresTribute && !tributePaid && (
            <p className="mt-1 text-[10px] text-muted-foreground font-script italic">
              Click to pay $1 tribute
            </p>
          )}
        </motion.div>
      )}

      {/* Stillness Day - No Action */}
      {type === 'stillness' && status === 'pending' && isCurrentDay && (
        <div className="mt-4 p-3 bg-muted/20 border border-border/30 rounded">
          <p className="text-xs text-muted-foreground font-script italic">
            No action required. Breathe.
          </p>
        </div>
      )}
    </motion.div>
  );
}
