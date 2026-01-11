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
  checkForMissedDay,
  lockNFT,
  unlockNFT,
} from '@/lib/ritual';
import { generateUUID } from '@/lib/utils';
import { 
  fetchUserProfile, 
  saveUserProfile, 
  createRitualAttempt as createRitualAttemptAPI,
  updateRitualDaySignature as updateRitualDaySignatureAPI,
  recordNFTMint,
  recordNFTBurn,
  useLocalStorageFallback 
} from '@/lib/api';

const PROFILE_STORAGE_KEY = 'primum_tempus_profile';
const USE_API = import.meta.env.VITE_USE_API === 'true';
const USE_BLOCKCHAIN = import.meta.env.VITE_USE_BLOCKCHAIN === 'true';

export function useRitual(walletAddress: string | null, chainId?: string) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [timeRemaining, setTimeRemaining] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [timeUntilNextSign, setTimeUntilNextSign] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [canSignToday, setCanSignToday] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const localStorageFallback = useLocalStorageFallback();

  // Load profile from API or localStorage
  useEffect(() => {
    if (!walletAddress) {
      setProfile(null);
      setIsLoading(false);
      return;
    }

    const loadProfile = async () => {
      if (USE_API) {
        const result = await fetchUserProfile(walletAddress);
        if (result.success && result.profile) {
          setProfile(result.profile);
        } else if (result.success && !result.profile) {
          // Create new profile
          const newProfile: UserProfile = {
            walletAddress,
            chainId: chainId || '',
            role: 'visitor',
            attempts: [],
            nfts: [],
            totalRewardsClaimed: 0,
            totalCheckIns: 0,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          setProfile(newProfile);
          await saveUserProfile(newProfile);
        }
      } else {
        // Use localStorage fallback
        const stored = localStorageFallback.getProfile(walletAddress);
        if (stored) {
          setProfile(stored);
        } else {
          const newProfile: UserProfile = {
            walletAddress,
            chainId: chainId || '',
            role: 'visitor',
            attempts: [],
            nfts: [],
            totalRewardsClaimed: 0,
            totalCheckIns: 0,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          setProfile(newProfile);
          localStorageFallback.saveProfile(newProfile);
        }
      }
      setIsLoading(false);
    };

    loadProfile();
  }, [walletAddress, chainId]);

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

      // Check if day was missed (missed day = ritual reset)
      if (profile.currentAttempt && checkForMissedDay(profile.currentAttempt)) {
        const failedAttempt = markAttemptFailed(profile.currentAttempt);
        // Unlock any locked NFTs
        const unlockedNFTs = profile.nfts.map(nft => unlockNFT(nft));
        updateProfile({
          currentAttempt: undefined,
          attempts: [...profile.attempts, failedAttempt],
          nfts: unlockedNFTs,
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [profile?.currentAttempt, profile?.attempts]);

  const persistProfile = useCallback(async (updatedProfile: UserProfile) => {
    if (USE_API) {
      await saveUserProfile(updatedProfile);
    } else {
      localStorageFallback.saveProfile(updatedProfile);
    }
  }, []);

  const updateProfile = useCallback((updates: Partial<UserProfile>) => {
    setProfile(prev => {
      if (!prev) return null;
      const updated = { 
        ...prev, 
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      persistProfile(updated);
      return updated;
    });
  }, [persistProfile]);

  // Start a new ritual attempt
  const startRitual = useCallback(async () => {
    if (!profile) {
      return { success: false, error: 'Profile not loaded' };
    }
    if (profile.currentAttempt?.status === 'in_progress') {
      return { success: false, error: 'Ritual already in progress' };
    }

    const attempt = createRitualAttempt();
    let ritualId: string | undefined;
    let txHash: string | undefined;

    // Note: Blockchain interactions are handled in the components using the blockchain hooks
    // This hook only manages local state

    // Save to API if enabled
    if (USE_API) {
      const result = await createRitualAttemptAPI(
        profile.walletAddress,
        chainId || profile.chainId,
        ritualId,
        txHash
      );
      if (!result.success) {
        console.warn('Failed to save ritual attempt to API:', result.error);
      }
    }

    // Lock any active ritual NFTs when starting a new ritual
    const lockedNFTs = profile.nfts.map(nft => {
      if (nft.type === 'ritual' && nft.status === 'active' && !nft.burnedAt) {
        return lockNFT(nft);
      }
      return nft;
    });

    updateProfile({
      currentAttempt: attempt,
      role: profile.role === 'visitor' ? 'participant' : profile.role,
      nfts: lockedNFTs,
    });
    
    return { success: true, ritualId, txHash };
  }, [profile, chainId, updateProfile]);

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

    let txHash: string | undefined;

    // Note: Blockchain interactions for signing are handled in the Ritual component
    // This hook only manages local state

    // Record the signature
    const updatedAttempt = recordDaySignature(attempt, currentDay, signature);
    
    // Add txHash to the day if available
    if (txHash) {
      const dayIndex = updatedAttempt.days.findIndex(d => d.day === currentDay);
      if (dayIndex !== -1) {
        updatedAttempt.days[dayIndex].txHash = txHash;
      }
    }

    // Save to API if enabled
    if (USE_API && attempt.id) {
      await updateRitualDaySignatureAPI(
        profile.walletAddress,
        attempt.id,
        currentDay,
        signature,
        txHash
      );
    }
    
    // Calculate total check-ins (count all completed days across all attempts + current)
    const allAttempts = [...profile.attempts, ...(profile.currentAttempt ? [profile.currentAttempt] : [])];
    const totalCheckIns = allAttempts.reduce((sum, attempt) => {
      return sum + attempt.days.filter(d => d.status === 'complete').length;
    }, 0);
    
    // Add 1 for the day we just signed
    const newTotalCheckIns = totalCheckIns + 1;

    // Check if this was the final day - move to attempts array
    if (updatedAttempt.status === 'completed') {
      updateProfile({
        currentAttempt: undefined,
        attempts: [...profile.attempts, updatedAttempt], // FIX: Move completed attempt to attempts array
        totalCheckIns: newTotalCheckIns,
      });
    } else {
      updateProfile({ 
        currentAttempt: updatedAttempt,
        totalCheckIns: newTotalCheckIns,
      });
    }

    return { success: true, day: currentDay, signature, txHash };
  }, [profile, chainId, updateProfile]);

  // Mint the ritual NFT
  const mintNFT = useCallback(async () => {
    if (!profile) return { success: false, error: 'No profile' };
    
    // Find completed attempt that hasn't been minted
    const completedAttempt = profile.currentAttempt?.status === 'completed' 
      ? profile.currentAttempt 
      : profile.attempts.find(a => a.status === 'completed' && !a.nftMinted);
    
    if (!completedAttempt) {
      return { success: false, error: 'No completed ritual' };
    }
    
    if (!canMintNFT(completedAttempt)) {
      return { success: false, error: 'Not eligible to mint' };
    }

    let tokenId: string | undefined;
    let txHash: string | undefined;

    // Note: Blockchain interactions for minting are handled in the Mint component
    // This hook only manages local state - generate mock token ID for local storage
    tokenId = `${Date.now()}`;

    const nft = {
      id: generateUUID(),
      type: 'ritual' as const,
      tokenId: tokenId!,
      chainId: chainId || profile.chainId,
      mintedAt: new Date().toISOString(),
      isOG: profile.role === 'og',
      status: 'active' as const,
      ritualAttemptId: completedAttempt.id,
      txHash,
    };

    const updatedAttempt = {
      ...completedAttempt,
      nftMinted: true,
    };

    // Update the attempt in the attempts array
    const updatedAttempts = profile.attempts.map(a => 
      a.id === completedAttempt.id ? updatedAttempt : a
    );

    // If it was in currentAttempt, remove it
    const newCurrentAttempt = profile.currentAttempt?.id === completedAttempt.id 
      ? undefined 
      : profile.currentAttempt;

    // Save to API if enabled
    if (USE_API) {
      await recordNFTMint(profile.walletAddress, nft);
    }

    updateProfile({
      currentAttempt: newCurrentAttempt,
      attempts: updatedAttempts,
      nfts: [...profile.nfts, nft],
    });

    return { success: true, nft, txHash };
  }, [profile, chainId, updateProfile]);

  // Burn NFT and claim rewards - also upgrades to OG status!
  const burnNFTAndClaim = useCallback(async (nftId: string) => {
    if (!profile) return { success: false, error: 'No profile' };
    
    const nft = profile.nfts.find(n => n.id === nftId);
    // Only ritual NFTs can be burned, cofounder and team NFTs are non-burnable
    if (!nft || nft.type !== 'ritual' || nft.burnedAt || nft.status === 'burned') {
      return { success: false, error: 'Invalid NFT or not burnable' };
    }

    let rewardAmount = nft.isOG ? 1000 : 500;
    let burnTxHash: string | undefined;

    // Note: Blockchain interactions for burning are handled in the Burn component
    // This hook only manages local state
    
    // Upgrade to OG status when burning NFT (if not already cofounder/team)
    const shouldUpgradeToOG = profile.role === 'visitor' || profile.role === 'participant';
    
    const updatedNft = {
      ...nft,
      burnedAt: new Date().toISOString(),
      status: 'burned' as const,
      burnTxHash,
    };

    // Save to API if enabled
    if (USE_API) {
      await recordNFTBurn(profile.walletAddress, nftId, burnTxHash || '');
    }

    updateProfile({
      nfts: profile.nfts.map(n => n.id === nftId ? updatedNft : n),
      totalRewardsClaimed: profile.totalRewardsClaimed + rewardAmount,
      role: shouldUpgradeToOG ? 'og' : profile.role,
    });

    return { success: true, rewardAmount, upgradedToOG: shouldUpgradeToOG, txHash: burnTxHash };
  }, [profile, chainId, updateProfile]);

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
    updateProfile, // Export for external use
    canMint: profile?.currentAttempt 
      ? canMintNFT(profile.currentAttempt) 
      : profile?.attempts.some(a => canMintNFT(a)) || false,
  };
}
