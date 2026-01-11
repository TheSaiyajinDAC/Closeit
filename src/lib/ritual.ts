import { generateUUID } from './utils';

export type RitualStatus = 'not_started' | 'in_progress' | 'completed' | 'failed';
export type DayStatus = 'locked' | 'pending' | 'complete' | 'failed';

export interface RitualDay {
  day: number;
  status: DayStatus;
  signature?: string;
  signedAt?: string;
  expiresAt?: string;
}

export interface RitualAttempt {
  id: string;
  startedAt: string;
  status: RitualStatus;
  currentDay: number;
  days: RitualDay[];
  completedAt?: string;
  nftMinted?: boolean;
  nftBurned?: boolean;
  rewardsClaimed?: boolean;
}

export interface UserProfile {
  walletAddress: string;
  chainId: string;
  role: 'visitor' | 'participant' | 'og' | 'cofounder' | 'team';
  currentAttempt?: RitualAttempt;
  attempts: RitualAttempt[];
  nfts: UserNFT[];
  totalRewardsClaimed: number;
  totalCheckIns: number; // Total number of ritual days signed
  createdAt: string;
  updatedAt?: string;
}

export interface UserNFT {
  id: string;
  type: 'ritual' | 'cofounder' | 'team';
  tokenId: string;
  chainId: string;
  mintedAt: string;
  burnedAt?: string;
  isOG: boolean;
}

// Rolling 24-hour window (in milliseconds)
export const RITUAL_WINDOW_MS = 24 * 60 * 60 * 1000;

// Fixed ritual statement template
export const RITUAL_STATEMENT = (day: number, date: string) => 
  `I commit to the ritual. Day ${day}. ${date}. Close the door.`;

// Generate the ritual signature message
export const generateRitualMessage = (day: number): string => {
  const now = new Date();
  const dateStr = now.toISOString().split('T')[0];
  return RITUAL_STATEMENT(day, dateStr);
};

// Check if within the ritual window
export const isWithinRitualWindow = (lastSignedAt: string): boolean => {
  const lastSigned = new Date(lastSignedAt).getTime();
  const now = Date.now();
  return now - lastSigned < RITUAL_WINDOW_MS;
};

// Check if the window has expired (missed the ritual)
export const hasWindowExpired = (lastSignedAt: string): boolean => {
  const lastSigned = new Date(lastSignedAt).getTime();
  const now = Date.now();
  return now - lastSigned >= RITUAL_WINDOW_MS;
};

// Check if enough time has passed to sign the next day (24 hours)
export const canSignNextDay = (lastSignedAt: string): boolean => {
  const lastSigned = new Date(lastSignedAt).getTime();
  const now = Date.now();
  // Must wait at least 24 hours before signing next day
  return now - lastSigned >= RITUAL_WINDOW_MS;
};

// Get time until next day can be signed
export const getTimeUntilNextSign = (lastSignedAt: string): { hours: number; minutes: number; seconds: number } => {
  const lastSigned = new Date(lastSignedAt).getTime();
  const nextSignTime = lastSigned + RITUAL_WINDOW_MS;
  const remaining = Math.max(0, nextSignTime - Date.now());
  
  const hours = Math.floor(remaining / (1000 * 60 * 60));
  const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((remaining % (1000 * 60)) / 1000);
  
  return { hours, minutes, seconds };
};

// Calculate time remaining in current window
export const getTimeRemaining = (lastSignedAt: string): { hours: number; minutes: number; seconds: number } => {
  const lastSigned = new Date(lastSignedAt).getTime();
  const windowEnd = lastSigned + RITUAL_WINDOW_MS;
  const remaining = Math.max(0, windowEnd - Date.now());
  
  const hours = Math.floor(remaining / (1000 * 60 * 60));
  const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((remaining % (1000 * 60)) / 1000);
  
  return { hours, minutes, seconds };
};

// Create a new ritual attempt
export const createRitualAttempt = (): RitualAttempt => {
  const now = new Date().toISOString();
  return {
    id: generateUUID(),
    startedAt: now,
    status: 'in_progress',
    currentDay: 1,
    days: [
      { day: 1, status: 'pending' },
      { day: 2, status: 'locked' },
      { day: 3, status: 'locked' },
    ],
  };
};

// Record a successful day signature
export const recordDaySignature = (
  attempt: RitualAttempt,
  day: number,
  signature: string
): RitualAttempt => {
  const now = new Date().toISOString();
  const expiresAt = new Date(Date.now() + RITUAL_WINDOW_MS).toISOString();
  
  const updatedDays = attempt.days.map((d, index) => {
    if (d.day === day) {
      return { ...d, status: 'complete' as DayStatus, signature, signedAt: now };
    }
    if (d.day === day + 1 && index < attempt.days.length) {
      return { ...d, status: 'pending' as DayStatus, expiresAt };
    }
    return d;
  });

  const isCompleted = day === 3;
  
  return {
    ...attempt,
    currentDay: isCompleted ? 3 : day + 1,
    days: updatedDays,
    status: isCompleted ? 'completed' : 'in_progress',
    completedAt: isCompleted ? now : undefined,
  };
};

// Mark attempt as failed
export const markAttemptFailed = (attempt: RitualAttempt): RitualAttempt => {
  return {
    ...attempt,
    status: 'failed',
    days: attempt.days.map(d => ({
      ...d,
      status: d.status === 'complete' ? 'complete' : 'failed',
    })),
  };
};

// Check if user is eligible to mint
export const canMintNFT = (attempt?: RitualAttempt): boolean => {
  if (!attempt) return false;
  return attempt.status === 'completed' && !attempt.nftMinted;
};

// Check if user is eligible to burn
export const canBurnNFT = (nft?: UserNFT): boolean => {
  if (!nft) return false;
  return nft.type === 'ritual' && !nft.burnedAt;
};
