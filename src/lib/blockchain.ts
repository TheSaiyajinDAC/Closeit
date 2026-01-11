/**
 * Blockchain Service Layer
 * Handles all smart contract interactions for Primum Tempus
 * Uses viem and wagmi hooks for blockchain interactions
 */

import { Address, parseEther, formatEther, encodeFunctionData, decodeEventLog } from 'viem';
import { useAccount, useWriteContract, useReadContract, useWaitForTransactionReceipt } from 'wagmi';

// Contract ABIs (these would be generated from your actual contracts)
export const RITUAL_NFT_ABI = [
  {
    name: 'mint',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'ritualId', type: 'uint256' },
    ],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    name: 'burn',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [{ name: 'tokenId', type: 'uint256' }],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    name: 'Transfer',
    type: 'event',
    inputs: [
      { name: 'from', type: 'address', indexed: true },
      { name: 'to', type: 'address', indexed: true },
      { name: 'tokenId', type: 'uint256', indexed: true },
    ],
  },
] as const;

export const COFOUNDER_NFT_ABI = [
  {
    name: 'mint',
    type: 'function',
    stateMutability: 'payable',
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'tier', type: 'uint256' },
    ],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    name: 'priceOf',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'tier', type: 'uint256' }],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    name: 'totalSupply',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'tier', type: 'uint256' }],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    name: 'maxSupply',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'tier', type: 'uint256' }],
    outputs: [{ name: '', type: 'uint256' }],
  },
] as const;

export const RITUAL_TOKEN_ABI = [
  {
    name: 'burn',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [{ name: 'tokenId', type: 'uint256' }],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    name: 'claimRewards',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [{ name: 'tokenId', type: 'uint256' }],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    name: 'rewardsOf',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'account', type: 'address' }],
    outputs: [{ name: '', type: 'uint256' }],
  },
] as const;

export const RITUAL_REGISTRY_ABI = [
  {
    name: 'startRitual',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    name: 'signDay',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'ritualId', type: 'uint256' },
      { name: 'day', type: 'uint256' },
      { name: 'signature', type: 'bytes' },
    ],
    outputs: [],
  },
  {
    name: 'getRitual',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'ritualId', type: 'uint256' }],
    outputs: [
      {
        name: '',
        type: 'tuple',
        components: [
          { name: 'id', type: 'uint256' },
          { name: 'participant', type: 'address' },
          { name: 'startedAt', type: 'uint256' },
          { name: 'currentDay', type: 'uint256' },
          { name: 'completed', type: 'bool' },
          { name: 'nftMinted', type: 'bool' },
        ],
      },
    ],
  },
  {
    name: 'RitualStarted',
    type: 'event',
    inputs: [
      { name: 'ritualId', type: 'uint256', indexed: true },
      { name: 'participant', type: 'address', indexed: true },
    ],
  },
  {
    name: 'DaySigned',
    type: 'event',
    inputs: [
      { name: 'ritualId', type: 'uint256', indexed: true },
      { name: 'day', type: 'uint256', indexed: true },
      { name: 'participant', type: 'address', indexed: true },
    ],
  },
] as const;

// Contract addresses for testnets (update with your deployed contract addresses)
export const CONTRACT_ADDRESSES: Record<string, {
  ritualNFT: Address;
  cofounderNFT: Address;
  ritualToken: Address;
  ritualRegistry: Address;
}> = {
  '11155111': { // Ethereum Sepolia
    ritualNFT: '0x0000000000000000000000000000000000000000' as Address,
    cofounderNFT: '0x0000000000000000000000000000000000000000' as Address,
    ritualToken: '0x0000000000000000000000000000000000000000' as Address,
    ritualRegistry: '0x0000000000000000000000000000000000000000' as Address,
  },
  '80002': { // Polygon Amoy
    ritualNFT: '0x0000000000000000000000000000000000000000' as Address,
    cofounderNFT: '0x0000000000000000000000000000000000000000' as Address,
    ritualToken: '0x0000000000000000000000000000000000000000' as Address,
    ritualRegistry: '0x0000000000000000000000000000000000000000' as Address,
  },
  '421614': { // Arbitrum Sepolia
    ritualNFT: '0x0000000000000000000000000000000000000000' as Address,
    cofounderNFT: '0x0000000000000000000000000000000000000000' as Address,
    ritualToken: '0x0000000000000000000000000000000000000000' as Address,
    ritualRegistry: '0x0000000000000000000000000000000000000000' as Address,
  },
  '84532': { // Base Sepolia
    ritualNFT: '0x0000000000000000000000000000000000000000' as Address,
    cofounderNFT: '0x0000000000000000000000000000000000000000' as Address,
    ritualToken: '0x0000000000000000000000000000000000000000' as Address,
    ritualRegistry: '0x0000000000000000000000000000000000000000' as Address,
  },
  '11155420': { // Optimism Sepolia
    ritualNFT: '0x0000000000000000000000000000000000000000' as Address,
    cofounderNFT: '0x0000000000000000000000000000000000000000' as Address,
    ritualToken: '0x0000000000000000000000000000000000000000' as Address,
    ritualRegistry: '0x0000000000000000000000000000000000000000' as Address,
  },
  '97': { // BSC Testnet
    ritualNFT: '0x0000000000000000000000000000000000000000' as Address,
    cofounderNFT: '0x0000000000000000000000000000000000000000' as Address,
    ritualToken: '0x0000000000000000000000000000000000000000' as Address,
    ritualRegistry: '0x0000000000000000000000000000000000000000' as Address,
  },
  '43113': { // Avalanche Fuji
    ritualNFT: '0x0000000000000000000000000000000000000000' as Address,
    cofounderNFT: '0x0000000000000000000000000000000000000000' as Address,
    ritualToken: '0x0000000000000000000000000000000000000000' as Address,
    ritualRegistry: '0x0000000000000000000000000000000000000000' as Address,
  },
};

/**
 * Hook to start a ritual on-chain
 */
export function useStartRitual(chainId: string) {
  const { address } = useAccount();
  const registryAddress = CONTRACT_ADDRESSES[chainId]?.ritualRegistry;
  
  const { writeContract, data: hash, isPending, error } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  const startRitual = async () => {
    if (!address || !registryAddress) {
      return { success: false, error: 'Wallet not connected or contract not deployed' };
    }

    try {
      writeContract({
        address: registryAddress,
        abi: RITUAL_REGISTRY_ABI,
        functionName: 'startRitual',
      });
      
      return { success: true, hash };
    } catch (error: any) {
      return { success: false, error: error.message || 'Transaction failed' };
    }
  };

  return {
    startRitual,
    hash,
    isPending: isPending || isConfirming,
    isSuccess,
    error: error?.message,
  };
}

/**
 * Hook to sign a ritual day on-chain
 */
export function useSignRitualDay(chainId: string, ritualId: string, day: number, signature: string) {
  const registryAddress = CONTRACT_ADDRESSES[chainId]?.ritualRegistry;
  
  const { writeContract, data: hash, isPending, error } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  const signDay = async () => {
    if (!registryAddress) {
      return { success: false, error: 'Contract not deployed on this chain' };
    }

    try {
      writeContract({
        address: registryAddress,
        abi: RITUAL_REGISTRY_ABI,
        functionName: 'signDay',
        args: [BigInt(ritualId), BigInt(day), signature as `0x${string}`],
      });
      
      return { success: true, hash };
    } catch (error: any) {
      return { success: false, error: error.message || 'Transaction failed' };
    }
  };

  return {
    signDay,
    hash,
    isPending: isPending || isConfirming,
    isSuccess,
    error: error?.message,
  };
}

/**
 * Hook to mint ritual NFT on-chain
 */
export function useMintRitualNFT(chainId: string, ritualId: string) {
  const { address } = useAccount();
  const nftAddress = CONTRACT_ADDRESSES[chainId]?.ritualNFT;
  
  const { writeContract, data: hash, isPending, error } = useWriteContract();
  const { isLoading: isConfirming, isSuccess, data: receipt } = useWaitForTransactionReceipt({ hash });

  const mintNFT = async () => {
    if (!address || !nftAddress) {
      return { success: false, error: 'Wallet not connected or contract not deployed' };
    }

    try {
      writeContract({
        address: nftAddress,
        abi: RITUAL_NFT_ABI,
        functionName: 'mint',
        args: [address, BigInt(ritualId)],
      });
      
      // Extract token ID from Transfer event after confirmation
      let tokenId: string | undefined;
      if (receipt) {
        const transferEvent = receipt.logs.find((log) => {
          try {
            const decoded = decodeEventLog({
              abi: RITUAL_NFT_ABI,
              data: log.data,
              topics: log.topics,
            });
            return decoded.eventName === 'Transfer' && decoded.args.to?.toLowerCase() === address.toLowerCase();
          } catch {
            return false;
          }
        });
        
        if (transferEvent) {
          const decoded = decodeEventLog({
            abi: RITUAL_NFT_ABI,
            data: transferEvent.data,
            topics: transferEvent.topics,
          });
          tokenId = decoded.args.tokenId?.toString();
        }
      }
      
      return { success: true, hash, tokenId };
    } catch (error: any) {
      return { success: false, error: error.message || 'Transaction failed' };
    }
  };

  return {
    mintNFT,
    hash,
    tokenId: receipt ? (() => {
      // Extract token ID from receipt
      const transferEvent = receipt.logs.find((log) => {
        try {
          const decoded = decodeEventLog({
            abi: RITUAL_NFT_ABI,
            data: log.data,
            topics: log.topics,
          });
          return decoded.eventName === 'Transfer';
        } catch {
          return false;
        }
      });
      if (transferEvent) {
        const decoded = decodeEventLog({
          abi: RITUAL_NFT_ABI,
          data: transferEvent.data,
          topics: transferEvent.topics,
        });
        return decoded.args.tokenId?.toString();
      }
      return undefined;
    })() : undefined,
    isPending: isPending || isConfirming,
    isSuccess,
    error: error?.message,
  };
}

/**
 * Hook to burn ritual NFT and claim rewards on-chain
 */
export function useBurnRitualNFT(chainId: string, tokenId: string) {
  const tokenAddress = CONTRACT_ADDRESSES[chainId]?.ritualToken;
  
  const { writeContract, data: hash, isPending, error } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  const burnNFT = async () => {
    if (!tokenAddress) {
      return { success: false, error: 'Contract not deployed on this chain' };
    }

    try {
      writeContract({
        address: tokenAddress,
        abi: RITUAL_TOKEN_ABI,
        functionName: 'burn',
        args: [BigInt(tokenId)],
      });
      
      return { success: true, hash };
    } catch (error: any) {
      return { success: false, error: error.message || 'Transaction failed' };
    }
  };

  return {
    burnNFT,
    hash,
    isPending: isPending || isConfirming,
    isSuccess,
    error: error?.message,
  };
}

/**
 * Hook to mint co-founder NFT on-chain
 */
export function useMintCoFounderNFT(chainId: string, tier: number, price: string) {
  const { address } = useAccount();
  const nftAddress = CONTRACT_ADDRESSES[chainId]?.cofounderNFT;
  
  const { writeContract, data: hash, isPending, error } = useWriteContract();
  const { isLoading: isConfirming, isSuccess, data: receipt } = useWaitForTransactionReceipt({ hash });

  const mintNFT = async () => {
    if (!address || !nftAddress) {
      return { success: false, error: 'Wallet not connected or contract not deployed' };
    }

    try {
      writeContract({
        address: nftAddress,
        abi: COFOUNDER_NFT_ABI,
        functionName: 'mint',
        args: [address, BigInt(tier)],
        value: parseEther(price),
      });
      
      // Extract token ID from Transfer event
      let tokenId: string | undefined;
      if (receipt) {
        const transferEvent = receipt.logs.find((log) => {
          try {
            const decoded = decodeEventLog({
              abi: COFOUNDER_NFT_ABI,
              data: log.data,
              topics: log.topics,
            });
            return decoded.eventName === 'Transfer' && decoded.args.to?.toLowerCase() === address.toLowerCase();
          } catch {
            return false;
          }
        });
        
        if (transferEvent) {
          const decoded = decodeEventLog({
            abi: COFOUNDER_NFT_ABI,
            data: transferEvent.data,
            topics: transferEvent.topics,
          });
          tokenId = decoded.args.tokenId?.toString();
        }
      }
      
      return { success: true, hash, tokenId };
    } catch (error: any) {
      return { success: false, error: error.message || 'Transaction failed' };
    }
  };

  return {
    mintNFT,
    hash,
    tokenId: receipt ? (() => {
      // Extract token ID from receipt
      const transferEvent = receipt.logs.find((log) => {
        try {
          const decoded = decodeEventLog({
            abi: COFOUNDER_NFT_ABI,
            data: log.data,
            topics: log.topics,
          });
          return decoded.eventName === 'Transfer';
        } catch {
          return false;
        }
      });
      if (transferEvent) {
        const decoded = decodeEventLog({
          abi: COFOUNDER_NFT_ABI,
          data: transferEvent.data,
          topics: transferEvent.topics,
        });
        return decoded.args.tokenId?.toString();
      }
      return undefined;
    })() : undefined,
    isPending: isPending || isConfirming,
    isSuccess,
    error: error?.message,
  };
}

/**
 * Get ritual data from on-chain
 */
export function useGetRitual(chainId: string, ritualId: string) {
  const registryAddress = CONTRACT_ADDRESSES[chainId]?.ritualRegistry;
  
  const { data, isLoading, error } = useReadContract({
    address: registryAddress,
    abi: RITUAL_REGISTRY_ABI,
    functionName: 'getRitual',
    args: [BigInt(ritualId)],
    query: {
      enabled: !!registryAddress && !!ritualId,
    },
  });

  return {
    ritual: data ? {
      id: data[0].toString(),
      participant: data[1],
      startedAt: data[2].toString(),
      currentDay: data[3].toString(),
      completed: data[4],
      nftMinted: data[5],
    } : null,
    isLoading,
    error: error?.message,
  };
}
