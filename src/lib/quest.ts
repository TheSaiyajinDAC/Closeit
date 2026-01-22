/**
 * TheDoor Quest Flow System
 * 42-day modular quest structure with hidden routes, choices, and token gates
 */

import { generateUUID } from './utils';

// Core Quest Types
export type QuestStatus = 'not_started' | 'in_progress' | 'completed' | 'failed' | 'paused';
export type DayStatus = 'locked' | 'pending' | 'complete' | 'failed' | 'skipped';
export type DayType = 'action' | 'stillness' | 'ritual' | 'disturbance' | 'choice' | 'gate' | 'bridge';
export type PathChoice = 'left' | 'right' | null;
export type TokenPaymentMethod = 'borg' | 'usdc' | 'alternative';

// Day Configuration
export interface QuestDay {
  day: number;
  status: DayStatus;
  type: DayType;
  action?: string; // e.g., "CloseTheDoor", "KneelAndPray", "ChoosePath"
  signature?: string;
  signedAt?: string;
  expiresAt?: string;
  txHash?: string;
  tributePaid?: boolean;
  tributeAmount?: number; // in USD
  shortcutUsed?: boolean; // If Day 8 shortcut was used
  shortcutPrice?: number; // Price paid for shortcut
  metadata?: Record<string, any>; // For day-specific data
}

// Hidden Route System
export interface HiddenRoute {
  id: string;
  name: string; // e.g., "Fiore"
  triggerDay: number;
  availableUntil: number; // Last day it can be clicked
  clicked: boolean;
  clickedAt?: string;
  unlocked: boolean;
  icon?: string;
}

// Choice System
export interface QuestChoice {
  day: number;
  choice: PathChoice;
  chosenAt?: string;
  txHash?: string;
}

// Token Gate
export interface TokenGate {
  required: boolean;
  tokenSymbol: string; // "$OOO"
  paymentMethod?: TokenPaymentMethod;
  paid: boolean;
  paidAt?: string;
  txHash?: string;
  alternativePathCompleted?: boolean; // If user took alternative path
}

// Bridge Quest
export interface BridgeQuest {
  completed: boolean;
  bridgedAt?: string;
  txHash?: string;
  rewardRank?: number; // 1-70 for OG NFT, >70 for worthless NFT
  nftMinted?: boolean;
  nftTokenId?: string;
  nftType?: 'og' | 'worthless';
  disposed?: boolean; // If worthless NFT was sent away
  disposedAt?: string;
  returned?: boolean; // If user returned after disposing
  freeDaysGranted?: number; // 3 free days after return
}

// Quest Attempt
export interface QuestAttempt {
  id: string;
  chainId: string;
  startedAt: string;
  status: QuestStatus;
  currentDay: number;
  days: QuestDay[];
  hiddenRoutes: HiddenRoute[];
  choice?: QuestChoice;
  tokenGate?: TokenGate;
  bridgeQuest?: BridgeQuest;
  totalTributePaid: number; // Cumulative tribute
  completedAt?: string;
  failedAt?: string;
  pausedAt?: string;
}

// User Quest Profile
export interface QuestProfile {
  walletAddress: string;
  chainId: string;
  currentQuest?: QuestAttempt;
  questHistory: QuestAttempt[];
  totalTributePaid: number;
  totalDaysCompleted: number;
  pathsChosen: PathChoice[];
  hiddenRoutesUnlocked: string[];
  createdAt: string;
  updatedAt?: string;
}

// Constants
export const QUEST_WINDOW_MS = 24 * 60 * 60 * 1000; // 24 hours
export const MAX_QUEST_DAYS = 42;
export const TRIBUTE_AMOUNT = 1; // $1 USD per ritual transaction
export const OG_NFT_LIMIT = 70; // First 70 users get OG NFT
export const BRIDGE_FREE_DAYS = 3; // Free days after returning from bridge

// Day Type Definitions
export const DAY_TYPES: Record<number, DayType> = {
  1: 'action',
  2: 'action',
  3: 'action',
  4: 'stillness',
  5: 'ritual',
  6: 'ritual',
  7: 'disturbance',
  8: 'action',
  9: 'action',
  10: 'gate',
  11: 'choice',
  // Days 12-42 can be configured as needed
};

// Day Actions
export const DAY_ACTIONS: Record<number, string> = {
  1: 'CloseTheDoor',
  2: 'CloseTheDoor',
  3: 'CloseTheDoor',
  4: 'Stillness', // No action
  5: 'KneelAndPray',
  6: 'KneelAndPray',
  7: 'Disturbance', // Video event
  8: 'CloseTheDoor',
  9: 'CloseTheDoor',
  10: 'Gate', // Connector day
  11: 'ChoosePath',
};

// Hidden Routes Configuration
export const HIDDEN_ROUTES: Omit<HiddenRoute, 'clicked' | 'clickedAt' | 'unlocked'>[] = [
  {
    id: 'fiore',
    name: 'Fiore',
    triggerDay: 7,
    availableUntil: 9,
    icon: '🌸',
  },
];

// Token Gate Configuration
export const TOKEN_GATE_CONFIG = {
  tokenSymbol: '$OOO',
  borgPrice: 7, // ~$7 in BORG
  usdcPrice: 14, // ~$14 in USDC (penalty)
  alternativePathDays: 1, // 1 full day of community support
};

// Day 8 Shortcut Configuration
export const DAY_8_SHORTCUT = {
  enabled: true,
  price: 30, // $30 USD
  description: 'Save 1 day for $30',
  availableOnDay: 8,
};

// Quest Messages
export const QUEST_MESSAGE = (day: number, action: string, date: string): string => {
  if (action === 'CloseTheDoor') {
    return `I commit to the ritual. Day ${day}. ${date}. Close the door.`;
  }
  if (action === 'KneelAndPray') {
    return `I kneel and pray. Day ${day}. ${date}.`;
  }
  if (action === 'ChoosePath') {
    return `I make my choice. Day ${day}. ${date}.`;
  }
  return `I continue the quest. Day ${day}. ${date}.`;
};

// Create a new quest attempt
export const createQuestAttempt = (chainId: string): QuestAttempt => {
  const now = new Date().toISOString();
  const days: QuestDay[] = [];
  
  // Initialize days 1-42
  for (let i = 1; i <= MAX_QUEST_DAYS; i++) {
    const dayType = DAY_TYPES[i] || 'action';
    const action = DAY_ACTIONS[i] || 'CloseTheDoor';
    
    days.push({
      day: i,
      status: i === 1 ? 'pending' : 'locked',
      type: dayType,
      action,
    });
  }

  // Initialize hidden routes
  const hiddenRoutes: HiddenRoute[] = HIDDEN_ROUTES.map(route => ({
    ...route,
    clicked: false,
    unlocked: false,
  }));

  return {
    id: generateUUID(),
    chainId,
    startedAt: now,
    status: 'in_progress',
    currentDay: 1,
    days,
    hiddenRoutes,
    totalTributePaid: 0,
  };
};

// Record day completion
export const recordDayCompletion = (
  attempt: QuestAttempt,
  day: number,
  signature: string,
  txHash?: string,
  tributePaid: boolean = false
): QuestAttempt => {
  const now = new Date().toISOString();
  const expiresAt = new Date(Date.now() + QUEST_WINDOW_MS).toISOString();
  
  const updatedDays = attempt.days.map((d) => {
    if (d.day === day) {
      return {
        ...d,
        status: 'complete' as DayStatus,
        signature,
        signedAt: now,
        txHash,
        tributePaid,
        tributeAmount: tributePaid ? TRIBUTE_AMOUNT : undefined,
      };
    }
    if (d.day === day + 1 && d.status === 'locked') {
      return {
        ...d,
        status: 'pending' as DayStatus,
        expiresAt,
      };
    }
    return d;
  });

  const isCompleted = day === MAX_QUEST_DAYS;
  const totalTributePaid = attempt.totalTributePaid + (tributePaid ? TRIBUTE_AMOUNT : 0);

  return {
    ...attempt,
    currentDay: isCompleted ? day : day + 1,
    days: updatedDays,
    status: isCompleted ? 'completed' : 'in_progress',
    completedAt: isCompleted ? now : undefined,
    totalTributePaid,
  };
};

// Check if window expired (missed day = reset)
export const hasWindowExpired = (day: QuestDay): boolean => {
  if (!day.expiresAt || day.status !== 'pending') return false;
  const expiresAt = new Date(day.expiresAt).getTime();
  const now = Date.now();
  return now >= expiresAt;
};

// Check if can sign next day (24 hours passed)
export const canSignNextDay = (lastSignedAt: string): boolean => {
  const lastSigned = new Date(lastSignedAt).getTime();
  const now = Date.now();
  return now - lastSigned >= QUEST_WINDOW_MS;
};

// Get time remaining in window
export const getTimeRemaining = (expiresAt: string): { hours: number; minutes: number; seconds: number } => {
  const expires = new Date(expiresAt).getTime();
  const remaining = Math.max(0, expires - Date.now());
  
  const hours = Math.floor(remaining / (1000 * 60 * 60));
  const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((remaining % (1000 * 60)) / 1000);
  
  return { hours, minutes, seconds };
};

// Get time until next day can be signed
export const getTimeUntilNextSign = (lastSignedAt: string): { hours: number; minutes: number; seconds: number } => {
  const lastSigned = new Date(lastSignedAt).getTime();
  const nextSignTime = lastSigned + QUEST_WINDOW_MS;
  const remaining = Math.max(0, nextSignTime - Date.now());
  
  const hours = Math.floor(remaining / (1000 * 60 * 60));
  const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((remaining % (1000 * 60)) / 1000);
  
  return { hours, minutes, seconds };
};

// Mark quest as failed (missed window)
export const markQuestFailed = (attempt: QuestAttempt): QuestAttempt => {
  return {
    ...attempt,
    status: 'failed',
    failedAt: new Date().toISOString(),
    days: attempt.days.map(d => ({
      ...d,
      status: d.status === 'complete' ? 'complete' : 'failed',
    })),
  };
};

// Handle hidden route click (e.g., Fiore)
export const clickHiddenRoute = (
  attempt: QuestAttempt,
  routeId: string,
  currentDay: number
): QuestAttempt => {
  const route = attempt.hiddenRoutes.find(r => r.id === routeId);
  if (!route) return attempt;

  // Check if route is available
  if (currentDay < route.triggerDay || currentDay > route.availableUntil) {
    return attempt;
  }

  const now = new Date().toISOString();
  
  const updatedRoutes = attempt.hiddenRoutes.map(r => {
    if (r.id === routeId) {
      return {
        ...r,
        clicked: true,
        clickedAt: now,
        unlocked: true,
      };
    }
    return r;
  });

  // If Fiore clicked on Day 7-9, jump to Day 10
  if (routeId === 'fiore' && currentDay >= 7 && currentDay <= 9) {
    const updatedDays = attempt.days.map(d => {
      if (d.day <= currentDay && d.status === 'pending') {
        return { ...d, status: 'complete' as DayStatus };
      }
      if (d.day === 10) {
        return { ...d, status: 'pending' as DayStatus };
      }
      return d;
    });

    return {
      ...attempt,
      currentDay: 10,
      days: updatedDays,
      hiddenRoutes: updatedRoutes,
    };
  }

  return {
    ...attempt,
    hiddenRoutes: updatedRoutes,
  };
};

// Record path choice (Day 11)
export const recordPathChoice = (
  attempt: QuestAttempt,
  choice: PathChoice,
  txHash?: string
): QuestAttempt => {
  const now = new Date().toISOString();
  
  return {
    ...attempt,
    choice: {
      day: 11,
      choice,
      chosenAt: now,
      txHash,
    },
  };
};

// Initialize token gate (after Day 11)
export const initializeTokenGate = (attempt: QuestAttempt): QuestAttempt => {
  if (attempt.tokenGate) return attempt;

  return {
    ...attempt,
    tokenGate: {
      required: true,
      tokenSymbol: TOKEN_GATE_CONFIG.tokenSymbol,
      paid: false,
    },
  };
};

// Record token payment
export const recordTokenPayment = (
  attempt: QuestAttempt,
  paymentMethod: TokenPaymentMethod,
  txHash?: string
): QuestAttempt => {
  if (!attempt.tokenGate) return attempt;

  const now = new Date().toISOString();
  
  return {
    ...attempt,
    tokenGate: {
      ...attempt.tokenGate,
      paymentMethod,
      paid: true,
      paidAt: now,
      txHash,
    },
  };
};

// Record alternative path completion (community support)
export const recordAlternativePath = (attempt: QuestAttempt): QuestAttempt => {
  if (!attempt.tokenGate) return attempt;

  return {
    ...attempt,
    tokenGate: {
      ...attempt.tokenGate,
      alternativePathCompleted: true,
      paid: true, // Alternative path counts as "paid"
    },
  };
};

// Initialize bridge quest
export const initializeBridgeQuest = (attempt: QuestAttempt): QuestAttempt => {
  if (attempt.bridgeQuest) return attempt;

  return {
    ...attempt,
    bridgeQuest: {
      completed: false,
    },
  };
};

// Complete bridge quest
export const completeBridgeQuest = (
  attempt: QuestAttempt,
  rewardRank: number,
  txHash?: string
): QuestAttempt => {
  if (!attempt.bridgeQuest) return attempt;

  const now = new Date().toISOString();
  const isOG = rewardRank <= OG_NFT_LIMIT;

  return {
    ...attempt,
    bridgeQuest: {
      ...attempt.bridgeQuest,
      completed: true,
      bridgedAt: now,
      txHash,
      rewardRank,
      nftType: isOG ? 'og' : 'worthless',
    },
  };
};

// Mint bridge NFT
export const mintBridgeNFT = (
  attempt: QuestAttempt,
  tokenId: string,
  txHash?: string
): QuestAttempt => {
  if (!attempt.bridgeQuest) return attempt;

  return {
    ...attempt,
    bridgeQuest: {
      ...attempt.bridgeQuest,
      nftMinted: true,
      nftTokenId: tokenId,
    },
  };
};

// Dispose worthless NFT
export const disposeWorthlessNFT = (
  attempt: QuestAttempt,
  txHash?: string
): QuestAttempt => {
  if (!attempt.bridgeQuest || attempt.bridgeQuest.nftType !== 'worthless') {
    return attempt;
  }

  const now = new Date().toISOString();

  return {
    ...attempt,
    bridgeQuest: {
      ...attempt.bridgeQuest,
      disposed: true,
      disposedAt: now,
    },
  };
};

// Return from bridge (after disposing worthless NFT)
export const returnFromBridge = (attempt: QuestAttempt): QuestAttempt => {
  if (!attempt.bridgeQuest || !attempt.bridgeQuest.disposed) {
    return attempt;
  }

  const now = new Date().toISOString();

  // Grant 3 free days
  const updatedDays = attempt.days.map(d => {
    if (d.day <= attempt.currentDay + BRIDGE_FREE_DAYS && d.status === 'locked') {
      return { ...d, status: 'pending' as DayStatus };
    }
    return d;
  });

  return {
    ...attempt,
    bridgeQuest: {
      ...attempt.bridgeQuest,
      returned: true,
      freeDaysGranted: BRIDGE_FREE_DAYS,
    },
    days: updatedDays,
  };
};

// Check if day requires tribute
export const requiresTribute = (day: number): boolean => {
  // Days that require $1 tribute payment
  const tributeDays = [1, 2, 3, 5, 6, 8, 9, 11]; // Action and ritual days
  return tributeDays.includes(day);
};

// Use Day 8 shortcut (skip to Day 9)
export const useDay8Shortcut = (
  attempt: QuestAttempt,
  txHash?: string
): QuestAttempt => {
  if (attempt.currentDay !== 8) return attempt;
  
  const now = new Date().toISOString();
  const expiresAt = new Date(Date.now() + QUEST_WINDOW_MS).toISOString();
  
  // Mark Day 8 as complete (skipped)
  // Mark Day 9 as pending (unlocked)
  const updatedDays = attempt.days.map((d) => {
    if (d.day === 8) {
      return {
        ...d,
        status: 'complete' as DayStatus,
        shortcutUsed: true,
        shortcutPrice: DAY_8_SHORTCUT.price,
        signedAt: now,
        txHash,
      };
    }
    if (d.day === 9 && d.status === 'locked') {
      return {
        ...d,
        status: 'pending' as DayStatus,
        expiresAt,
      };
    }
    return d;
  });

  return {
    ...attempt,
    currentDay: 9,
    days: updatedDays,
    totalTributePaid: attempt.totalTributePaid + DAY_8_SHORTCUT.price,
  };
};

// Generate quest message for signing
export const generateQuestMessage = (day: number): string => {
  const now = new Date();
  const dateStr = now.toISOString().split('T')[0];
  const action = DAY_ACTIONS[day] || 'CloseTheDoor';
  return QUEST_MESSAGE(day, action, dateStr);
};
