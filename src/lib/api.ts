/**
 * API Service Layer
 * Handles all backend/database operations for Primum Tempus
 * Can be configured to use either a traditional database or on-chain storage
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.primumtempus.com';

export interface UserProfile {
  walletAddress: string;
  chainId: string;
  role: 'visitor' | 'participant' | 'og' | 'cofounder' | 'team';
  currentAttempt?: RitualAttempt;
  attempts: RitualAttempt[];
  nfts: UserNFT[];
  totalRewardsClaimed: number;
  createdAt: string;
  updatedAt: string;
}

export interface RitualAttempt {
  id: string;
  ritualId?: string; // On-chain ritual ID
  startedAt: string;
  status: 'not_started' | 'in_progress' | 'completed' | 'failed';
  currentDay: number;
  days: RitualDay[];
  completedAt?: string;
  nftMinted?: boolean;
  nftBurned?: boolean;
  rewardsClaimed?: boolean;
  txHash?: string; // Transaction hash for on-chain operations
}

export interface RitualDay {
  day: number;
  status: 'locked' | 'pending' | 'complete' | 'failed';
  signature?: string;
  signedAt?: string;
  expiresAt?: string;
  txHash?: string; // Transaction hash for on-chain signature
}

export interface UserNFT {
  id: string;
  type: 'ritual' | 'cofounder' | 'team';
  tokenId: string;
  chainId: string;
  mintedAt: string;
  burnedAt?: string;
  isOG: boolean;
  txHash?: string; // Transaction hash for minting
  burnTxHash?: string; // Transaction hash for burning
}

/**
 * Fetch user profile from API
 */
export async function fetchUserProfile(walletAddress: string): Promise<{ success: boolean; profile?: UserProfile; error?: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/users/${walletAddress}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      if (response.status === 404) {
        // User doesn't exist yet, return empty profile
        return { success: true, profile: undefined };
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return { success: true, profile: data };
  } catch (error: any) {
    console.error('Failed to fetch user profile:', error);
    return { success: false, error: error.message || 'Failed to fetch profile' };
  }
}

/**
 * Save user profile to API
 */
export async function saveUserProfile(profile: UserProfile): Promise<{ success: boolean; error?: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/users/${profile.walletAddress}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...profile,
        updatedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return { success: true };
  } catch (error: any) {
    console.error('Failed to save user profile:', error);
    return { success: false, error: error.message || 'Failed to save profile' };
  }
}

/**
 * Create a new ritual attempt
 */
export async function createRitualAttempt(
  walletAddress: string,
  chainId: string,
  ritualId?: string,
  txHash?: string
): Promise<{ success: boolean; attempt?: RitualAttempt; error?: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/rituals`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        walletAddress,
        chainId,
        ritualId,
        txHash,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return { success: true, attempt: data };
  } catch (error: any) {
    console.error('Failed to create ritual attempt:', error);
    return { success: false, error: error.message || 'Failed to create ritual attempt' };
  }
}

/**
 * Update ritual day signature
 */
export async function updateRitualDaySignature(
  walletAddress: string,
  attemptId: string,
  day: number,
  signature: string,
  txHash?: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/rituals/${attemptId}/days/${day}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        signature,
        txHash,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return { success: true };
  } catch (error: any) {
    console.error('Failed to update ritual day signature:', error);
    return { success: false, error: error.message || 'Failed to update signature' };
  }
}

/**
 * Record NFT mint
 */
export async function recordNFTMint(
  walletAddress: string,
  nft: Omit<UserNFT, 'id' | 'mintedAt'>
): Promise<{ success: boolean; nft?: UserNFT; error?: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/nfts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        walletAddress,
        ...nft,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return { success: true, nft: data };
  } catch (error: any) {
    console.error('Failed to record NFT mint:', error);
    return { success: false, error: error.message || 'Failed to record NFT mint' };
  }
}

/**
 * Record NFT burn
 */
export async function recordNFTBurn(
  walletAddress: string,
  nftId: string,
  burnTxHash: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/nfts/${nftId}/burn`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        burnTxHash,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return { success: true };
  } catch (error: any) {
    console.error('Failed to record NFT burn:', error);
    return { success: false, error: error.message || 'Failed to record NFT burn' };
  }
}

/**
 * Sync profile with on-chain data
 * This function can be called to ensure local profile matches on-chain state
 */
export async function syncProfileWithChain(
  walletAddress: string,
  chainId: string
): Promise<{ success: boolean; profile?: UserProfile; error?: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/users/${walletAddress}/sync`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chainId,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return { success: true, profile: data };
  } catch (error: any) {
    console.error('Failed to sync profile with chain:', error);
    return { success: false, error: error.message || 'Failed to sync profile' };
  }
}

/**
 * Fallback to localStorage if API is not available
 */
export function useLocalStorageFallback() {
  const PROFILE_STORAGE_KEY = 'primum_tempus_profile';
  
  return {
    getProfile: (walletAddress: string): UserProfile | null => {
      const stored = localStorage.getItem(`${PROFILE_STORAGE_KEY}_${walletAddress}`);
      if (stored) {
        try {
          return JSON.parse(stored);
        } catch {
          return null;
        }
      }
      return null;
    },
    
    saveProfile: (profile: UserProfile): void => {
      localStorage.setItem(
        `${PROFILE_STORAGE_KEY}_${profile.walletAddress}`,
        JSON.stringify(profile)
      );
    },
  };
}

