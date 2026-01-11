import { useState, useEffect, useCallback } from 'react';
import {
  RitualAttempt,
  UserProfile,
  createRitualAttempt,
  recordDaySignature,
  markAttemptFailed,
  hasWindowExpired,
  getTimeRemaining,
  getTimeUntilNextSign,
  canSignNextDay,
  generateRitualMessage,
  canMintNFT,
} from '@/lib/ritual';
import { generateUUID } from '@/lib/utils';

const PROFILE_STORAGE_KEY = 'primum_tempus_profile';

export function useRitual(walletAddress: string | null) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [timeRemaining, setTimeRemaining] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [timeUntilNextSign, setTimeUntilNextSign] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [canSignToday, setCanSignToday] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load profile from localStorage
  useEffect(() => {
    if (!walletAddress) {
      setProfile(null);
      setIsLoading(false);
      return;
    }

    const stored = localStorage.getItem(`${PROFILE_STORAGE_KEY}_${walletAddress}`);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setProfile(parsed);
      } catch (e) {
        // Create new profile
        const newProfile: UserProfile = {
          walletAddress,
          chainId: '',
          role: 'visitor',
          attempts: [],
          nfts: [],
          totalRewardsClaimed: 0,
          createdAt: new Date().toISOString(),
        };
        setProfile(newProfile);
        persistProfile(newProfile);
      }
    } else {
      const newProfile: UserProfile = {
        walletAddress,
        chainId: '',
        role: 'visitor',
        attempts: [],
        nfts: [],
        totalRewardsClaimed: 0,
        createdAt: new Date().toISOString(),
      };
      setProfile(newProfile);
      persistProfile(newProfile);
    }
    setIsLoading(false);
  }, [walletAddress]);

  // Update countdown timer and check if can sign next day
  useEffect(() => {
    if (!profile?.currentAttempt?.status) {
      setCanSignToday(true); // Day 1 can always be signed
      return;
    }
    if (profile.currentAttempt.status !== 'in_progress') return;

    const lastCompletedDay = profile.currentAttempt.days
      .filter(d => d.status === 'complete')
      .sort((a, b) => b.day - a.day)[0];

    // If no day completed yet (Day 1), allow signing
    if (!lastCompletedDay?.signedAt) {
      setCanSignToday(true);
      return;
    }

    const interval = setInterval(() => {
      const remaining = getTimeRemaining(lastCompletedDay.signedAt!);
      const untilNext = getTimeUntilNextSign(lastCompletedDay.signedAt!);
      const canSign = canSignNextDay(lastCompletedDay.signedAt!);
      
      setTimeRemaining(remaining);
      setTimeUntilNextSign(untilNext);
      setCanSignToday(canSign);

      // Check if window expired (48 hours total - they have a 24hr window after the 24hr wait)
      if (remaining.hours === 0 && remaining.minutes === 0 && remaining.seconds === 0) {
        if (hasWindowExpired(lastCompletedDay.signedAt!) && profile.currentAttempt!.currentDay < 4) {
          // Give them another 24 hours to sign, then fail
          const doubleWindowExpired = Date.now() - new Date(lastCompletedDay.signedAt!).getTime() >= 48 * 60 * 60 * 1000;
          if (doubleWindowExpired) {
            const failedAttempt = markAttemptFailed(profile.currentAttempt!);
            updateProfile({
              currentAttempt: undefined,
              attempts: [...profile.attempts, failedAttempt],
            });
          }
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [profile?.currentAttempt]);

  const persistProfile = useCallback((updatedProfile: UserProfile) => {
    localStorage.setItem(
      `${PROFILE_STORAGE_KEY}_${updatedProfile.walletAddress}`,
      JSON.stringify(updatedProfile)
    );
  }, []);

  const updateProfile = useCallback((updates: Partial<UserProfile>) => {
    setProfile(prev => {
      if (!prev) return null;
      const updated = { ...prev, ...updates };
      persistProfile(updated);
      return updated;
    });
  }, [persistProfile]);

  // Start a new ritual attempt
  const startRitual = useCallback(() => {
    if (!profile) {
      return { success: false, error: 'Profile not loaded' };
    }
    if (profile.currentAttempt?.status === 'in_progress') {
      return { success: false, error: 'Ritual already in progress' };
    }

    const attempt = createRitualAttempt();
    updateProfile({
      currentAttempt: attempt,
      role: profile.role === 'visitor' ? 'participant' : profile.role,
    });
    
    return { success: true };
  }, [profile, updateProfile]);

  // Sign the ritual statement for current day
  const signRitualDay = useCallback(async (
    signMessage: (message: string) => Promise<string | null>
  ) => {
    if (!profile?.currentAttempt) return { success: false, error: 'No active ritual' };
    
    const attempt = profile.currentAttempt;
    if (attempt.status !== 'in_progress') {
      return { success: false, error: 'Ritual not in progress' };
    }

    const currentDay = attempt.currentDay;
    const dayData = attempt.days.find(d => d.day === currentDay);
    
    if (!dayData || dayData.status !== 'pending') {
      return { success: false, error: 'Day not available for signing' };
    }

    // Check if 24 hours have passed since last signing (except for Day 1)
    if (currentDay > 1) {
      const previousDay = attempt.days.find(d => d.day === currentDay - 1);
      if (previousDay?.signedAt && !canSignNextDay(previousDay.signedAt)) {
        return { success: false, error: 'Must wait 24 hours between signings' };
      }
    }

    // Generate and sign the ritual message
    const message = generateRitualMessage(currentDay);
    const signature = await signMessage(message);

    if (!signature) {
      return { success: false, error: 'Failed to sign message' };
    }

    // Record the signature
    const updatedAttempt = recordDaySignature(attempt, currentDay, signature);
    
    // Check if this was the final day
    if (updatedAttempt.status === 'completed') {
      // Note: OG status is now granted when burning NFT, not on completion
      updateProfile({ currentAttempt: updatedAttempt });
    } else {
      updateProfile({ currentAttempt: updatedAttempt });
    }

    return { success: true, day: currentDay, signature };
  }, [profile, updateProfile]);

  // Mint the ritual NFT
  const mintNFT = useCallback(async () => {
    if (!profile?.currentAttempt) return { success: false, error: 'No completed ritual' };
    if (!canMintNFT(profile.currentAttempt)) {
      return { success: false, error: 'Not eligible to mint' };
    }

    // Mock mint - in production this would call the smart contract
    const nft = {
      id: generateUUID(),
      type: 'ritual' as const,
      tokenId: `${Date.now()}`,
      chainId: profile.chainId,
      mintedAt: new Date().toISOString(),
      isOG: profile.role === 'og',
    };

    const completedAttempt = {
      ...profile.currentAttempt,
      nftMinted: true,
    };

    updateProfile({
      currentAttempt: undefined,
      attempts: [...profile.attempts, completedAttempt],
      nfts: [...profile.nfts, nft],
    });

    return { success: true, nft };
  }, [profile, updateProfile]);

  // Burn NFT and claim rewards - also upgrades to OG status!
  const burnNFTAndClaim = useCallback(async (nftId: string) => {
    if (!profile) return { success: false, error: 'No profile' };
    
    const nft = profile.nfts.find(n => n.id === nftId);
    if (!nft || nft.type !== 'ritual' || nft.burnedAt) {
      return { success: false, error: 'Invalid NFT' };
    }

    // Mock burn and claim - in production this would call the smart contract
    const rewardAmount = nft.isOG ? 1000 : 500; // OG gets more rewards
    
    // Upgrade to OG status when burning NFT (if not already cofounder/team)
    const shouldUpgradeToOG = profile.role === 'visitor' || profile.role === 'participant';
    
    updateProfile({
      nfts: profile.nfts.map(n => 
        n.id === nftId 
          ? { ...n, burnedAt: new Date().toISOString() }
          : n
      ),
      totalRewardsClaimed: profile.totalRewardsClaimed + rewardAmount,
      role: shouldUpgradeToOG ? 'og' : profile.role,
    });

    return { success: true, rewardAmount, upgradedToOG: shouldUpgradeToOG };
  }, [profile, updateProfile]);

  return {
    profile,
    isLoading,
    timeRemaining,
    timeUntilNextSign,
    canSignToday,
    startRitual,
    signRitualDay,
    mintNFT,
    burnNFTAndClaim,
    canMint: profile?.currentAttempt ? canMintNFT(profile.currentAttempt) : false,
  };
}
