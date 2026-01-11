import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Achievement, ACHIEVEMENTS, RARITY_COLORS, RARITY_BG, AchievementId } from '@/lib/achievements';

interface AchievementBadgeProps {
  achievementId: AchievementId;
  unlocked: boolean;
  unlockedAt?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function AchievementBadge({ 
  achievementId, 
  unlocked, 
  unlockedAt,
  size = 'md' 
}: AchievementBadgeProps) {
  const achievement = ACHIEVEMENTS[achievementId];
  
  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-20 h-20',
    lg: 'w-24 h-24',
  };

  const iconSizes = {
    sm: 'text-2xl',
    md: 'text-3xl',
    lg: 'text-4xl',
  };

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={unlocked ? { scale: 1.05 } : undefined}
      className={cn(
        "relative flex flex-col items-center justify-center p-2",
        "border-2 transition-all",
        sizeClasses[size],
        unlocked 
          ? [RARITY_COLORS[achievement.rarity], RARITY_BG[achievement.rarity]]
          : "border-border/30 bg-muted/10 opacity-50"
      )}
    >
      {unlocked ? (
        <span className={iconSizes[size]}>{achievement.icon}</span>
      ) : (
        <Lock className="w-6 h-6 text-muted-foreground" />
      )}
      
      {unlocked && achievement.rarity === 'legendary' && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            background: 'linear-gradient(135deg, transparent, hsl(var(--ritual-gold) / 0.2), transparent)',
          }}
        />
      )}
    </motion.div>
  );
}

interface AchievementCardProps {
  achievementId: AchievementId;
  unlocked: boolean;
  unlockedAt?: string;
}

export function AchievementCard({ achievementId, unlocked, unlockedAt }: AchievementCardProps) {
  const achievement = ACHIEVEMENTS[achievementId];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "flex items-center gap-3 p-3 border transition-all",
        unlocked 
          ? [RARITY_COLORS[achievement.rarity], RARITY_BG[achievement.rarity]]
          : "border-border/30 bg-muted/5 opacity-60"
      )}
    >
      <div className={cn(
        "w-12 h-12 flex items-center justify-center border",
        unlocked ? RARITY_COLORS[achievement.rarity] : "border-border/30"
      )}>
        {unlocked ? (
          <span className="text-2xl">{achievement.icon}</span>
        ) : (
          <Lock className="w-5 h-5 text-muted-foreground" />
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h4 className={cn(
            "font-display text-sm tracking-wider truncate",
            unlocked ? "text-foreground" : "text-muted-foreground"
          )}>
            {achievement.name}
          </h4>
          <span className={cn(
            "text-[10px] uppercase tracking-wider px-1.5 py-0.5",
            unlocked ? RARITY_BG[achievement.rarity] : "bg-muted/20",
            unlocked ? RARITY_COLORS[achievement.rarity] : "text-muted-foreground"
          )}>
            {achievement.rarity}
          </span>
        </div>
        <p className="text-xs text-muted-foreground truncate">
          {achievement.description}
        </p>
        {unlocked && unlockedAt && (
          <p className="text-[10px] text-muted-foreground mt-1">
            Unlocked {new Date(unlockedAt).toLocaleDateString()}
          </p>
        )}
      </div>
    </motion.div>
  );
}
