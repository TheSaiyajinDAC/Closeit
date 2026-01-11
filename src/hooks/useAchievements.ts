import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useI18n } from '@/lib/i18n';
import { checkAchievements, ACHIEVEMENTS, AchievementId } from '@/lib/achievements';
import type { UserProfile } from '@/lib/ritual';

interface UseAchievementsProps {
  profile: UserProfile | null;
  referralCount: number;
  enabled?: boolean;
}

export function useAchievements({ profile, referralCount, enabled = true }: UseAchievementsProps) {
  const { toast } = useToast();
  const { t } = useI18n();
  const previousUnlockedRef = useRef<Set<AchievementId>>(new Set());

  useEffect(() => {
    if (!enabled || !profile) {
      return;
    }

    const unlocked = checkAchievements(profile, referralCount);
    const unlockedSet = new Set(unlocked);
    const previousUnlocked = previousUnlockedRef.current;

    // Find newly unlocked achievements
    const newlyUnlocked = unlocked.filter(
      (id) => !previousUnlocked.has(id)
    );

    // Show toast notifications for newly unlocked achievements
    newlyUnlocked.forEach((achievementId) => {
      const achievement = ACHIEVEMENTS[achievementId];
      
      // Delay each notification slightly to avoid overwhelming the user
      setTimeout(() => {
        toast({
          title: `${achievement.icon} ${t('achievements.achievement_unlocked')}`,
          description: `${achievement.name}: ${achievement.description}`,
          duration: 5000,
        });
      }, newlyUnlocked.indexOf(achievementId) * 300);
    });

    // Update the previous unlocked set
    previousUnlockedRef.current = unlockedSet;
  }, [profile, referralCount, enabled, toast, t]);
}

