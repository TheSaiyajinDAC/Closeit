import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface RoleBadgeProps {
  role: 'visitor' | 'participant' | 'og' | 'cofounder' | 'team';
  size?: 'sm' | 'md' | 'lg';
}

const roleConfig = {
  visitor: { label: 'Visitor', color: 'text-muted-foreground', bg: 'bg-muted/30', icon: '👁️' },
  participant: { label: 'Participant', color: 'text-foreground', bg: 'bg-secondary/50', icon: '🕯️' },
  og: { label: 'OG', color: 'text-primary', bg: 'bg-primary/20', icon: '⭐' },
  cofounder: { label: 'Co-Founder', color: 'text-ritual-gold', bg: 'bg-ritual-gold/20', icon: '👑' },
  team: { label: 'Team', color: 'text-accent', bg: 'bg-accent/20', icon: '🔑' },
};

const sizeClasses = {
  sm: 'px-2 py-1 text-xs gap-1',
  md: 'px-3 py-1.5 text-sm gap-1.5',
  lg: 'px-4 py-2 text-base gap-2',
};

export function RoleBadge({ role, size = 'md' }: RoleBadgeProps) {
  const config = roleConfig[role];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        'inline-flex items-center font-display tracking-wider border border-current/20',
        config.color,
        config.bg,
        sizeClasses[size]
      )}
    >
      <span>{config.icon}</span>
      <span>{config.label}</span>
    </motion.div>
  );
}
