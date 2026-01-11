import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { RoleBadge } from './RoleBadge';

interface LeaderboardEntry {
  rank: number;
  address: string;
  displayName?: string;
  role: 'visitor' | 'participant' | 'og' | 'cofounder' | 'team';
  streakCount: number;
  totalRituals: number;
  totalRewards: number;
  isCurrentUser?: boolean;
}

// Mock leaderboard data - in production this would come from a backend/blockchain
const mockLeaderboardData: LeaderboardEntry[] = [
  { rank: 1, address: '0x1234...5678', displayName: 'RitualMaster', role: 'cofounder', streakCount: 47, totalRituals: 89, totalRewards: 125000 },
  { rank: 2, address: '0x2345...6789', displayName: 'DoorCloser', role: 'og', streakCount: 42, totalRituals: 76, totalRewards: 98000 },
  { rank: 3, address: '0x3456...7890', displayName: 'Committed.eth', role: 'og', streakCount: 38, totalRituals: 65, totalRewards: 87500 },
  { rank: 4, address: '0x4567...8901', role: 'og', streakCount: 35, totalRituals: 58, totalRewards: 72000 },
  { rank: 5, address: '0x5678...9012', displayName: 'Temple_Guard', role: 'og', streakCount: 31, totalRituals: 52, totalRewards: 65000 },
  { rank: 6, address: '0x6789...0123', role: 'participant', streakCount: 28, totalRituals: 45, totalRewards: 52500 },
  { rank: 7, address: '0x7890...1234', displayName: 'Devotee', role: 'participant', streakCount: 25, totalRituals: 41, totalRewards: 47000 },
  { rank: 8, address: '0x8901...2345', role: 'participant', streakCount: 22, totalRituals: 38, totalRewards: 42000 },
  { rank: 9, address: '0x9012...3456', displayName: 'Seeker', role: 'participant', streakCount: 19, totalRituals: 32, totalRewards: 35500 },
  { rank: 10, address: '0x0123...4567', role: 'participant', streakCount: 16, totalRituals: 28, totalRewards: 31000 },
];

const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1: return '👑';
    case 2: return '🥈';
    case 3: return '🥉';
    default: return null;
  }
};

const getRankStyle = (rank: number) => {
  switch (rank) {
    case 1: return 'bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border-yellow-500/50';
    case 2: return 'bg-gradient-to-r from-slate-300/20 to-slate-400/20 border-slate-400/50';
    case 3: return 'bg-gradient-to-r from-amber-600/20 to-orange-600/20 border-amber-600/50';
    default: return 'bg-card/50 border-border/30';
  }
};

interface LeaderboardProps {
  currentUserAddress?: string;
  limit?: number;
}

export function Leaderboard({ currentUserAddress, limit = 10 }: LeaderboardProps) {
  const entries = mockLeaderboardData.slice(0, limit).map(entry => ({
    ...entry,
    isCurrentUser: currentUserAddress && entry.address.toLowerCase().includes(currentUserAddress.slice(2, 6).toLowerCase()),
  }));

  return (
    <div className="w-full">
      {/* Header */}
      <div className="hidden sm:grid grid-cols-12 gap-2 px-4 py-2 text-xs text-muted-foreground uppercase tracking-wider border-b border-border/30">
        <div className="col-span-1 text-center">#</div>
        <div className="col-span-4">Devotee</div>
        <div className="col-span-2 text-center">🔥 Streak</div>
        <div className="col-span-2 text-center">Rituals</div>
        <div className="col-span-3 text-right">$RITUAL</div>
      </div>

      {/* Entries */}
      <div className="space-y-2 mt-2">
        {entries.map((entry, index) => (
          <motion.div
            key={entry.address}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className={cn(
              'grid grid-cols-12 gap-2 px-3 sm:px-4 py-3 items-center border transition-all',
              getRankStyle(entry.rank),
              entry.isCurrentUser && 'ring-2 ring-primary/50'
            )}
          >
            {/* Rank */}
            <div className="col-span-2 sm:col-span-1 text-center font-display text-lg">
              {getRankIcon(entry.rank) || (
                <span className="text-muted-foreground text-sm">{entry.rank}</span>
              )}
            </div>

            {/* Address & Name */}
            <div className="col-span-10 sm:col-span-4 flex items-center gap-2">
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs sm:text-sm truncate">
                    {entry.displayName || entry.address}
                  </span>
                  {entry.isCurrentUser && (
                    <span className="text-[10px] bg-primary/20 text-primary px-1.5 py-0.5 rounded">
                      YOU
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 mt-0.5">
                  <RoleBadge role={entry.role} size="sm" />
                </div>
              </div>
            </div>

            {/* Mobile Stats Row */}
            <div className="col-span-12 sm:hidden grid grid-cols-3 gap-2 mt-2 text-center">
              <div className="bg-muted/30 p-2 rounded">
                <p className="text-[10px] text-muted-foreground">Streak</p>
                <p className="font-display text-sm text-primary">🔥 {entry.streakCount}</p>
              </div>
              <div className="bg-muted/30 p-2 rounded">
                <p className="text-[10px] text-muted-foreground">Rituals</p>
                <p className="font-display text-sm">{entry.totalRituals}</p>
              </div>
              <div className="bg-muted/30 p-2 rounded">
                <p className="text-[10px] text-muted-foreground">$RITUAL</p>
                <p className="font-display text-sm text-primary">{(entry.totalRewards / 1000).toFixed(1)}k</p>
              </div>
            </div>

            {/* Desktop Stats */}
            <div className="hidden sm:block col-span-2 text-center">
              <span className="font-display text-primary">
                🔥 {entry.streakCount}
              </span>
            </div>
            
            <div className="hidden sm:block col-span-2 text-center font-mono text-sm">
              {entry.totalRituals}
            </div>
            
            <div className="hidden sm:block col-span-3 text-right">
              <span className="font-display text-primary">
                {entry.totalRewards.toLocaleString()}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer Stats */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 p-4 bg-muted/20 border border-border/30 text-center"
      >
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-xl sm:text-2xl font-display text-primary">
              {mockLeaderboardData.reduce((sum, e) => sum + e.totalRituals, 0).toLocaleString()}
            </p>
            <p className="text-[10px] sm:text-xs text-muted-foreground">Total Rituals</p>
          </div>
          <div>
            <p className="text-xl sm:text-2xl font-display text-primary">
              {mockLeaderboardData.length * 12}+
            </p>
            <p className="text-[10px] sm:text-xs text-muted-foreground">Active Devotees</p>
          </div>
          <div>
            <p className="text-xl sm:text-2xl font-display text-primary">
              {(mockLeaderboardData.reduce((sum, e) => sum + e.totalRewards, 0) / 1000).toFixed(0)}k
            </p>
            <p className="text-[10px] sm:text-xs text-muted-foreground">$RITUAL Distributed</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
