/**
 * Quest Hook
 * Manages TheDoor quest flow state and interactions
 */

import { useState, useEffect, useCallback } from 'react';
import {
  QuestAttempt,
  QuestProfile,
  createQuestAttempt,
  recordDayCompletion,
  hasWindowExpired,
  getTimeRemaining,
  getTimeUntilNextSign,
  canSignNextDay,
  markQuestFailed,
  clickHiddenRoute,
  recordPathChoice,
  initializeTokenGate,
  recordTokenPayment,
  recordAlternativePath,
  initializeBridgeQuest,
  completeBridgeQuest,
  mintBridgeNFT as recordBridgeNFTMint,
  disposeWorthlessNFT,
  returnFromBridge,
  useDay8Shortcut,
  requiresTribute,
  generateQuestMessage,
  QUEST_WINDOW_MS,
} from '@/lib/quest';
import { generateUUID } from '@/lib/utils';
import {
  fetchUserProfile,
  saveUserProfile,
  useLocalStorageFallback,
} from '@/lib/api';

const QUEST_PROFILE_STORAGE_KEY = 'thedoor_quest_profile';
const USE_API = import.meta.env.VITE_USE_API === 'true';

export function useQuest(walletAddress: string | null, chainId?: string) {
  const [profile, setProfile] = useState<QuestProfile | null>(null);
  const [timeRemaining, setTimeRemaining] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [timeUntilNextSign, setTimeUntilNextSign] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [canSignToday, setCanSignToday] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const localStorageFallback = useLocalStorageFallback();

  // Load quest profile
  useEffect(() => {
    if (!walletAddress) {
      setProfile(null);
      setIsLoading(false);
      return;
    }

    const loadProfile = async () => {
      // For now, use localStorage (can be extended to API)
      const stored = localStorage.getItem(`${QUEST_PROFILE_STORAGE_KEY}_${walletAddress}_${chainId}`);
      
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setProfile(parsed);
        } catch (e) {
          console.error('Failed to parse quest profile:', e);
          createNewProfile();
        }
      } else {
        createNewProfile();
      }
      
      setIsLoading(false);
    };

    const createNewProfile = () => {
      const newProfile: QuestProfile = {
        walletAddress,
        chainId: chainId || '',
        questHistory: [],
        totalTributePaid: 0,
        totalDaysCompleted: 0,
        pathsChosen: [],
        hiddenRoutesUnlocked: [],
        createdAt: new Date().toISOString(),
      };
      setProfile(newProfile);
      saveQuestProfile(newProfile);
    };

    loadProfile();
  }, [walletAddress, chainId]);

  // Update countdown timer and check if can sign next day
  useEffect(() => {
    if (!profile?.currentQuest || profile.currentQuest.status !== 'in_progress') {
      setCanSignToday(!!profile?.currentQuest && profile.currentQuest.currentDay === 1);
      return;
    }

    const quest = profile.currentQuest;
    const currentDayData = quest.days.find(d => d.day === quest.currentDay);
    
    if (!currentDayData) {
      setCanSignToday(false);
      return;
    }

    // Day 1 can always be signed
    if (quest.currentDay === 1 && !currentDayData.signature) {
      setCanSignToday(true);
      return;
    }

    // Check if current day window expired
    if (currentDayData.status === 'pending' && currentDayData.expiresAt) {
      if (hasWindowExpired(currentDayData)) {
        // Mark quest as failed
        const failedQuest = markQuestFailed(quest);
        updateProfile({
          currentQuest: undefined,
          questHistory: [...profile.questHistory, failedQuest],
        });
        return;
      }
    }

    // For days after 1, check if 24 hours passed
    const lastCompletedDay = quest.days
      .filter(d => d.status === 'complete' && d.signedAt)
      .sort((a, b) => b.day - a.day)[0];

    if (lastCompletedDay?.signedAt) {
      const interval = setInterval(() => {
        if (currentDayData.expiresAt) {
          const remaining = getTimeRemaining(currentDayData.expiresAt);
          setTimeRemaining(remaining);
        }

        const untilNext = getTimeUntilNextSign(lastCompletedDay.signedAt!);
        const canSign = canSignNextDay(lastCompletedDay.signedAt!);
        
        setTimeUntilNextSign(untilNext);
        setCanSignToday(canSign && currentDayData.status === 'pending');
      }, 1000);

      return () => clearInterval(interval);
    } else {
      setCanSignToday(currentDayData.status === 'pending');
    }
  }, [profile?.currentQuest]);

  const saveQuestProfile = useCallback(async (updatedProfile: QuestProfile) => {
    if (USE_API) {
      // TODO: Implement API save
      console.log('API save not yet implemented for quest profile');
    }
    
    // Save to localStorage
    localStorage.setItem(
      `${QUEST_PROFILE_STORAGE_KEY}_${updatedProfile.walletAddress}_${updatedProfile.chainId}`,
      JSON.stringify(updatedProfile)
    );
  }, []);

  const updateProfile = useCallback((updates: Partial<QuestProfile>) => {
    setProfile(prev => {
      if (!prev) return null;
      const updated = {
        ...prev,
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      saveQuestProfile(updated);
      return updated;
    });
  }, [saveQuestProfile]);

  // Start a new quest
  const startQuest = useCallback(async () => {
    if (!walletAddress) {
      return { success: false, error: 'Wallet not connected' };
    }
    
    // Use profile if available, otherwise create new
    const currentProfile = profile || {
      walletAddress,
      chainId: chainId || '',
      questHistory: [],
      totalTributePaid: 0,
      totalDaysCompleted: 0,
      pathsChosen: [],
      hiddenRoutesUnlocked: [],
      createdAt: new Date().toISOString(),
    };

    if (currentProfile.currentQuest?.status === 'in_progress') {
      return { success: false, error: 'Quest already in progress' };
    }

    // Use chainId from profile or parameter
    const questChainId = currentProfile.chainId || chainId || '1'; // Default to chain 1 if not specified
    
    const quest = createQuestAttempt(questChainId);
    
    const updatedProfile = {
      ...currentProfile,
      currentQuest: quest,
      chainId: questChainId,
    };
    
    updateProfile(updatedProfile);

    return { success: true, questId: quest.id };
  }, [walletAddress, profile, chainId, updateProfile]);

  // Sign quest day
  const signQuestDay = useCallback(async (
    signMessage: (message: string) => Promise<string | null>,
    tributePaid: boolean = false
  ) => {
    if (!profile?.currentQuest) {
      return { success: false, error: 'No active quest' };
    }

    const quest = profile.currentQuest;
    if (quest.status !== 'in_progress') {
      return { success: false, error: 'Quest not in progress' };
    }

    const currentDay = quest.currentDay;
    const dayData = quest.days.find(d => d.day === currentDay);

    if (!dayData || dayData.status !== 'pending') {
      return { success: false, error: 'Day not available for signing' };
    }

    // Check if tribute required
    const tributeRequired = requiresTribute(currentDay);
    if (tributeRequired && !tributePaid) {
      return { success: false, error: 'Tribute payment required', requiresTribute: true };
    }

    // Check if 24 hours passed (except Day 1)
    if (currentDay > 1) {
      const previousDay = quest.days.find(d => d.day === currentDay - 1);
      if (previousDay?.signedAt && !canSignNextDay(previousDay.signedAt)) {
        return { success: false, error: 'Must wait 24 hours between signings' };
      }
    }

    // Generate and sign message
    const message = generateQuestMessage(currentDay);
    const signature = await signMessage(message);

    if (!signature) {
      return { success: false, error: 'Failed to sign message' };
    }

    // Record day completion
    const updatedQuest = recordDayCompletion(quest, currentDay, signature, undefined, tributePaid);

    // Check if quest completed
    if (updatedQuest.status === 'completed') {
      updateProfile({
        currentQuest: undefined,
        questHistory: [...profile.questHistory, updatedQuest],
        totalDaysCompleted: profile.totalDaysCompleted + 1,
        totalTributePaid: profile.totalTributePaid + (tributePaid ? 1 : 0),
      });
    } else {
      updateProfile({
        currentQuest: updatedQuest,
        totalDaysCompleted: profile.totalDaysCompleted + 1,
        totalTributePaid: profile.totalTributePaid + (tributePaid ? 1 : 0),
      });
    }

    return { success: true, day: currentDay, signature };
  }, [profile, updateProfile]);

  // Click hidden route (e.g., Fiore)
  const clickRoute = useCallback((routeId: string) => {
    if (!profile?.currentQuest) {
      return { success: false, error: 'No active quest' };
    }

    const quest = profile.currentQuest;
    const updatedQuest = clickHiddenRoute(quest, routeId, quest.currentDay);

    updateProfile({
      currentQuest: updatedQuest,
      hiddenRoutesUnlocked: [
        ...profile.hiddenRoutesUnlocked,
        ...updatedQuest.hiddenRoutes
          .filter(r => r.unlocked && !profile.hiddenRoutesUnlocked.includes(r.id))
          .map(r => r.id),
      ],
    });

    return { success: true };
  }, [profile, updateProfile]);

  // Record path choice (Day 11)
  const choosePath = useCallback((choice: 'left' | 'right', txHash?: string) => {
    if (!profile?.currentQuest) {
      return { success: false, error: 'No active quest' };
    }

    const quest = profile.currentQuest;
    if (quest.currentDay !== 11) {
      return { success: false, error: 'Not at choice point' };
    }

    const updatedQuest = recordPathChoice(quest, choice, txHash);
    const questWithTokenGate = initializeTokenGate(updatedQuest);

    updateProfile({
      currentQuest: questWithTokenGate,
      pathsChosen: [...profile.pathsChosen, choice],
    });

    return { success: true, choice };
  }, [profile, updateProfile]);

  // Pay token gate
  const payTokenGate = useCallback((paymentMethod: 'borg' | 'usdc', txHash?: string) => {
    if (!profile?.currentQuest?.tokenGate) {
      return { success: false, error: 'Token gate not initialized' };
    }

    const quest = profile.currentQuest;
    const updatedQuest = recordTokenPayment(quest, paymentMethod, txHash);

    updateProfile({
      currentQuest: updatedQuest,
    });

    return { success: true };
  }, [profile, updateProfile]);

  // Complete alternative path (community support)
  const completeAlternativePath = useCallback(() => {
    if (!profile?.currentQuest?.tokenGate) {
      return { success: false, error: 'Token gate not initialized' };
    }

    const quest = profile.currentQuest;
    const updatedQuest = recordAlternativePath(quest);

    updateProfile({
      currentQuest: updatedQuest,
    });

    return { success: true };
  }, [profile, updateProfile]);

  // Complete bridge quest
  const bridgeQuest = useCallback((rewardRank: number, txHash?: string) => {
    if (!profile?.currentQuest) {
      return { success: false, error: 'No active quest' };
    }

    const quest = profile.currentQuest;
    const questWithBridge = initializeBridgeQuest(quest);
    const updatedQuest = completeBridgeQuest(questWithBridge, rewardRank, txHash);

    updateProfile({
      currentQuest: updatedQuest,
    });

    return { success: true, rewardRank, isOG: rewardRank <= 70 };
  }, [profile, updateProfile]);

  // Mint bridge NFT
  const mintBridgeNFT = useCallback((tokenId: string, txHash?: string) => {
    if (!profile?.currentQuest?.bridgeQuest) {
      return { success: false, error: 'Bridge quest not initialized' };
    }

    const quest = profile.currentQuest;
    const updatedQuest = recordBridgeNFTMint(quest, tokenId, txHash);

    updateProfile({
      currentQuest: updatedQuest,
    });

    return { success: true, tokenId };
  }, [profile, updateProfile]);

  // Dispose worthless NFT
  const disposeNFT = useCallback((txHash?: string) => {
    if (!profile?.currentQuest?.bridgeQuest) {
      return { success: false, error: 'No bridge quest' };
    }

    const quest = profile.currentQuest;
    const updatedQuest = disposeWorthlessNFT(quest, txHash);

    updateProfile({
      currentQuest: updatedQuest,
    });

    return { success: true };
  }, [profile, updateProfile]);

  // Return from bridge
  const returnFromBridgeQuest = useCallback(() => {
    if (!profile?.currentQuest?.bridgeQuest) {
      return { success: false, error: 'No bridge quest' };
    }

    const quest = profile.currentQuest;
    const updatedQuest = returnFromBridge(quest);

    updateProfile({
      currentQuest: updatedQuest,
    });

    return { success: true, freeDays: 3 };
  }, [profile, updateProfile]);

  // Use Day 8 shortcut
  const useShortcut = useCallback((txHash?: string) => {
    if (!profile?.currentQuest) {
      return { success: false, error: 'No active quest' };
    }

    const quest = profile.currentQuest;
    if (quest.currentDay !== 8) {
      return { success: false, error: 'Shortcut only available on Day 8' };
    }

    const updatedQuest = useDay8Shortcut(quest, txHash);

    updateProfile({
      currentQuest: updatedQuest,
    });

    return { success: true };
  }, [profile, updateProfile]);

  return {
    profile,
    isLoading,
    timeRemaining,
    timeUntilNextSign,
    canSignToday,
    startQuest,
    signQuestDay,
    clickRoute,
    choosePath,
    payTokenGate,
    completeAlternativePath,
    bridgeQuest,
    mintBridgeNFT,
    disposeNFT,
    returnFromBridgeQuest,
    useShortcut,
    updateProfile,
  };
}
