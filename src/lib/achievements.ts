export type AchievementId = 
  | 'first_ritual'
  | 'first_nft'
  | 'first_burn'
  | 'og_status'
  | 'streak_7'
  | 'streak_30'
  | 'collector_5'
  | 'collector_10'
  | 'referrer_3'
  | 'referrer_10';

export interface Achievement {
  id: AchievementId;
  name: string;
  description: string;
  icon: string;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  unlockedAt?: string;
}

export const ACHIEVEMENTS: Record<AchievementId, Omit<Achievement, 'id' | 'unlockedAt'>> = {
  first_ritual: {
    name: 'First Steps',
    description: 'Complete your first ritual day',
    icon: '🕯️',
    rarity: 'common',
  },
  first_nft: {
    name: 'Sealed in Time',
    description: 'Mint your first Ritual NFT',
    icon: '📜',
    rarity: 'common',
  },
  first_burn: {
    name: 'The Release',
    description: 'Burn your first NFT to claim rewards',
    icon: '🔥',
    rarity: 'uncommon',
  },
  og_status: {
    name: 'Original Guardian',
    description: 'Achieve OG status by burning your NFT',
    icon: '⭐',
    rarity: 'epic',
  },
  streak_7: {
    name: 'Week of Devotion',
    description: 'Complete 7 consecutive ritual days',
    icon: '🌙',
    rarity: 'uncommon',
  },
  streak_30: {
    name: 'Moon Cycle Master',
    description: 'Complete 30 consecutive ritual days',
    icon: '🌕',
    rarity: 'legendary',
  },
  collector_5: {
    name: 'Scroll Keeper',
    description: 'Collect 5 Ritual NFTs',
    icon: '📚',
    rarity: 'rare',
  },
  collector_10: {
    name: 'Archivist',
    description: 'Collect 10 Ritual NFTs',
    icon: '🏛️',
    rarity: 'epic',
  },
  referrer_3: {
    name: 'Guide of Seekers',
    description: 'Refer 3 people to the ritual',
    icon: '🤝',
    rarity: 'uncommon',
  },
  referrer_10: {
    name: 'High Priest',
    description: 'Refer 10 people to the ritual',
    icon: '👑',
    rarity: 'legendary',
  },
};

export const RARITY_COLORS = {
  common: 'text-muted-foreground border-border',
  uncommon: 'text-ritual-sage border-ritual-sage',
  rare: 'text-blue-400 border-blue-400',
  epic: 'text-primary border-primary',
  legendary: 'text-ritual-gold border-ritual-gold',
};

export const RARITY_BG = {
  common: 'bg-muted/20',
  uncommon: 'bg-ritual-sage/10',
  rare: 'bg-blue-400/10',
  epic: 'bg-primary/10',
  legendary: 'bg-ritual-gold/10',
};

export function checkAchievements(
  profile: {
    attempts: { status: string; days: { status: string }[] }[];
    nfts: { burnedAt?: string }[];
    role: string;
  },
  referralCount: number
): AchievementId[] {
  const unlocked: AchievementId[] = [];

  // First ritual day completion
  const hasCompletedDay = profile.attempts.some(a => 
    a.days.some(d => d.status === 'complete')
  );
  if (hasCompletedDay) unlocked.push('first_ritual');

  // First NFT
  if (profile.nfts.length > 0) unlocked.push('first_nft');

  // First burn
  const burnedNFTs = profile.nfts.filter(n => n.burnedAt);
  if (burnedNFTs.length > 0) unlocked.push('first_burn');

  // OG status
  if (profile.role === 'og' || profile.role === 'cofounder' || profile.role === 'team') {
    unlocked.push('og_status');
  }

  // Streak achievements - count total completed ritual attempts (3 days each)
  const completedAttempts = profile.attempts.filter(a => a.status === 'completed').length;
  const totalCompletedDays = completedAttempts * 3;
  if (totalCompletedDays >= 7) unlocked.push('streak_7');
  if (totalCompletedDays >= 30) unlocked.push('streak_30');

  // Collector achievements
  if (profile.nfts.length >= 5) unlocked.push('collector_5');
  if (profile.nfts.length >= 10) unlocked.push('collector_10');

  // Referrer achievements
  if (referralCount >= 3) unlocked.push('referrer_3');
  if (referralCount >= 10) unlocked.push('referrer_10');

  return unlocked;
}
