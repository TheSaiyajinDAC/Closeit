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

// ERC20 Token ABI for BORG and USDC payments
export const ERC20_ABI = [
  {
    name: 'transfer',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    outputs: [{ name: '', type: 'bool' }],
  },
  {
    name: 'approve',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'spender', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    outputs: [{ name: '', type: 'bool' }],
  },
  {
    name: 'balanceOf',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'account', type: 'address' }],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    name: 'allowance',
    type: 'function',
    stateMutability: 'view',
    inputs: [
      { name: 'owner', type: 'address' },
      { name: 'spender', type: 'address' },
    ],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    name: 'decimals',
    type: 'function',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ name: '', type: 'uint8' }],
  },
] as const;

// Quest Treasury Contract ABI (for tribute and token gate payments)
export const QUEST_TREASURY_ABI = [
  {
    name: 'payTribute',
    type: 'function',
    stateMutability: 'payable',
    inputs: [
      { name: 'questId', type: 'string' },
      { name: 'day', type: 'uint256' },
    ],
    outputs: [],
  },
  {
    name: 'payTokenGate',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'questId', type: 'string' },
      { name: 'tokenAddress', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    outputs: [],
  },
  {
    name: 'TributePaid',
    type: 'event',
    inputs: [
      { name: 'questId', type: 'string', indexed: true },
      { name: 'day', type: 'uint256', indexed: true },
      { name: 'amount', type: 'uint256' },
      { name: 'payer', type: 'address', indexed: true },
    ],
  },
  {
    name: 'TokenGatePaid',
    type: 'event',
    inputs: [
      { name: 'questId', type: 'string', indexed: true },
      { name: 'tokenAddress', type: 'address', indexed: true },
      { name: 'amount', type: 'uint256' },
      { name: 'payer', type: 'address', indexed: true },
    ],
  },
] as const;

// Token addresses (update with actual addresses)
export const TOKEN_ADDRESSES: Record<string, {
  borg: Address;
  usdc: Address;
  treasury: Address;
}> = {
  '11155111': { // Ethereum Sepolia
    borg: '0x0000000000000000000000000000000000000000' as Address,
    usdc: '0x94a9D9AC8a22534E3FaCa9F4e7F2E2cf85d5E4C8' as Address, // USDC on Sepolia
    treasury: '0x0000000000000000000000000000000000000000' as Address,
  },
  '80002': { // Polygon Amoy
    borg: '0x0000000000000000000000000000000000000000' as Address,
    usdc: '0x0000000000000000000000000000000000000000' as Address,
    treasury: '0x0000000000000000000000000000000000000000' as Address,
  },
  '421614': { // Arbitrum Sepolia
    borg: '0x0000000000000000000000000000000000000000' as Address,
    usdc: '0x0000000000000000000000000000000000000000' as Address,
    treasury: '0x0000000000000000000000000000000000000000' as Address,
  },
  '84532': { // Base Sepolia
    borg: '0x0000000000000000000000000000000000000000' as Address,
    usdc: '0x036CbD53842c5426634e7929541eC2318f3dCF7e' as Address, // USDC on Base Sepolia
    treasury: '0x0000000000000000000000000000000000000000' as Address,
  },
  '11155420': { // Optimism Sepolia
    borg: '0x0000000000000000000000000000000000000000' as Address,
    usdc: '0x0000000000000000000000000000000000000000' as Address,
    treasury: '0x0000000000000000000000000000000000000000' as Address,
  },
  '97': { // BSC Testnet
    borg: '0x0000000000000000000000000000000000000000' as Address,
    usdc: '0x0000000000000000000000000000000000000000' as Address,
    treasury: '0x0000000000000000000000000000000000000000' as Address,
  },
  '43113': { // Avalanche Fuji
    borg: '0x0000000000000000000000000000000000000000' as Address,
    usdc: '0x0000000000000000000000000000000000000000' as Address,
    treasury: '0x0000000000000000000000000000000000000000' as Address,
  },
};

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
    if (!address) {
      return { success: false, error: 'Wallet not connected' };
    }

    if (!nftAddress || nftAddress === '0x0000000000000000000000000000000000000000') {
      return { success: false, error: 'Contract not deployed on this chain. Please check contract addresses.' };
    }

    if (!ritualId || ritualId === '0') {
      return { success: false, error: 'Invalid ritual ID' };
    }

    try {
      writeContract({
        address: nftAddress,
        abi: RITUAL_NFT_ABI,
        functionName: 'mint',
        args: [address, BigInt(ritualId)],
      });
      
      return { success: true, hash };
    } catch (error: any) {
      return { success: false, error: error.message || 'Transaction failed' };
    }
  };

  // Extract token ID from receipt when available
  const tokenId = receipt ? (() => {
    try {
      const transferEvent = receipt.logs.find((log) => {
        try {
          const decoded = decodeEventLog({
            abi: RITUAL_NFT_ABI,
            data: log.data,
            topics: log.topics,
          });
          return decoded.eventName === 'Transfer' && 
                 decoded.args.to?.toLowerCase() === address?.toLowerCase() &&
                 decoded.args.from?.toLowerCase() === '0x0000000000000000000000000000000000000000';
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
    } catch (e) {
      console.error('Failed to extract token ID:', e);
    }
    return undefined;
  })() : undefined;

  return {
    mintNFT,
    hash,
    tokenId,
    isPending: isPending || isConfirming,
    isSuccess,
    error: error?.message,
  };
}

/**
 * Hook to burn ritual NFT and claim rewards on-chain
 */
export function useBurnRitualNFT(chainId: string, tokenId: string) {
  const { address } = useAccount();
  const tokenAddress = CONTRACT_ADDRESSES[chainId]?.ritualToken;
  
  const { writeContract, data: hash, isPending, error } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  const burnNFT = async () => {
    if (!address) {
      return { success: false, error: 'Wallet not connected' };
    }

    if (!tokenAddress || tokenAddress === '0x0000000000000000000000000000000000000000') {
      return { success: false, error: 'Contract not deployed on this chain. Please check contract addresses.' };
    }

    if (!tokenId || tokenId === '0') {
      return { success: false, error: 'Invalid token ID' };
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
    if (!address) {
      return { success: false, error: 'Wallet not connected' };
    }

    if (!nftAddress || nftAddress === '0x0000000000000000000000000000000000000000') {
      return { success: false, error: 'Contract not deployed on this chain. Please check contract addresses.' };
    }

    if (tier < 0 || tier > 2) {
      return { success: false, error: 'Invalid tier. Must be 0 (Silver), 1 (Gold), or 2 (Platinum)' };
    }

    try {
      const priceInWei = parseEther(price);
      writeContract({
        address: nftAddress,
        abi: COFOUNDER_NFT_ABI,
        functionName: 'mint',
        args: [address, BigInt(tier)],
        value: priceInWei,
      });
      
      return { success: true, hash };
    } catch (error: any) {
      return { success: false, error: error.message || 'Transaction failed' };
    }
  };

  // Extract token ID from receipt when available
  const tokenId = receipt ? (() => {
    try {
      const transferEvent = receipt.logs.find((log) => {
        try {
          const decoded = decodeEventLog({
            abi: COFOUNDER_NFT_ABI,
            data: log.data,
            topics: log.topics,
          });
          return decoded.eventName === 'Transfer' && 
                 decoded.args.to?.toLowerCase() === address?.toLowerCase() &&
                 decoded.args.from?.toLowerCase() === '0x0000000000000000000000000000000000000000';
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
    } catch (e) {
      console.error('Failed to extract token ID:', e);
    }
    return undefined;
  })() : undefined;

  return {
    mintNFT,
    hash,
    tokenId,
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

/**
 * Hook to pay tribute ($1 USD equivalent in native token)
 * For quest days that require tribute payment
 */
export function usePayTribute(chainId: string, questId: string, day: number) {
  const { address } = useAccount();
  const treasuryAddress = TOKEN_ADDRESSES[chainId]?.treasury;
  
  const { writeContract, data: hash, isPending, error } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  // Get ETH price in USD (simplified - in production, use an oracle)
  // For now, we'll use a fixed rate or fetch from an API
  const getTributeAmount = async (): Promise<bigint> => {
    // In production, fetch ETH price from an oracle or API
    // For now, using approximate $1 USD = 0.0004 ETH (assuming $2500/ETH)
    // This should be replaced with actual price fetching
    const ETH_PRICE_USD = 2500; // Example price
    const TRIBUTE_USD = 1;
    const amountInETH = (TRIBUTE_USD / ETH_PRICE_USD).toFixed(18);
    return parseEther(amountInETH);
  };

  const payTribute = async () => {
    if (!address) {
      return { success: false, error: 'Wallet not connected' };
    }

    // If treasury contract exists, use it
    if (treasuryAddress && treasuryAddress !== '0x0000000000000000000000000000000000000000') {
      try {
        const amount = await getTributeAmount();
        writeContract({
          address: treasuryAddress,
          abi: QUEST_TREASURY_ABI,
          functionName: 'payTribute',
          args: [questId, BigInt(day)],
          value: amount,
        });
        return { success: true, hash };
      } catch (error: any) {
        return { success: false, error: error.message || 'Transaction failed' };
      }
    }

    // Fallback: Direct ETH transfer (for testing without contract)
    // In production, this should always use the treasury contract
    try {
      const amount = await getTributeAmount();
      writeContract({
        address: address, // This is a placeholder - should be treasury address
        abi: [],
        functionName: 'fallback' as any,
        value: amount,
      } as any);
      return { success: true, hash: '0x' as `0x${string}` };
    } catch (error: any) {
      return { success: false, error: error.message || 'Transaction failed' };
    }
  };

  return {
    payTribute,
    hash,
    isPending: isPending || isConfirming,
    isSuccess,
    error: error?.message,
  };
}

/**
 * Hook to pay token gate with BORG or USDC
 */
export function usePayTokenGate(chainId: string, questId: string, paymentMethod: 'borg' | 'usdc' = 'borg') {
  const { address } = useAccount();
  const tokenAddress = paymentMethod === 'borg' 
    ? TOKEN_ADDRESSES[chainId]?.borg 
    : TOKEN_ADDRESSES[chainId]?.usdc;
  const treasuryAddress = TOKEN_ADDRESSES[chainId]?.treasury;
  
  const { writeContract, data: hash, isPending, error } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  // Get token decimals and calculate amount
  const { data: decimals } = useReadContract({
    address: tokenAddress,
    abi: ERC20_ABI,
    functionName: 'decimals',
    query: { enabled: !!tokenAddress },
  });

  const getTokenAmount = (): bigint => {
    if (!decimals) return 0n;
    const tokenDecimals = Number(decimals);
    // BORG price ~$0.50, USDC price ~$2.00 (2x penalty)
    const usdAmount = paymentMethod === 'borg' ? 0.5 : 2.0;
    // Convert USD amount to token amount (assuming 1 token = $1 for simplicity)
    // In production, fetch actual token price
    const amount = BigInt(Math.floor(usdAmount * Math.pow(10, tokenDecimals)));
    return amount;
  };

  const payTokenGate = async () => {
    if (!address || !tokenAddress || !treasuryAddress) {
      return { success: false, error: 'Wallet not connected or contract not deployed' };
    }

    try {
      const amount = getTokenAmount();

      // First, check and approve if needed
      const { data: allowance } = useReadContract({
        address: tokenAddress,
        abi: ERC20_ABI,
        functionName: 'allowance',
        args: [address, treasuryAddress],
      });

      // If treasury contract exists, approve and pay
      if (treasuryAddress !== '0x0000000000000000000000000000000000000000') {
        // Approve if needed
        if (!allowance || allowance < amount) {
          writeContract({
            address: tokenAddress,
            abi: ERC20_ABI,
            functionName: 'approve',
            args: [treasuryAddress, amount],
          });
        }

        // Pay token gate
        writeContract({
          address: treasuryAddress,
          abi: QUEST_TREASURY_ABI,
          functionName: 'payTokenGate',
          args: [questId, tokenAddress, amount],
        });
      } else {
        // Fallback: Direct transfer (for testing)
        writeContract({
          address: tokenAddress,
          abi: ERC20_ABI,
          functionName: 'transfer',
          args: [treasuryAddress || address, amount],
        });
      }

      return { success: true, hash };
    } catch (error: any) {
      return { success: false, error: error.message || 'Transaction failed' };
    }
  };

  return {
    payTokenGate,
    hash,
    isPending: isPending || isConfirming,
    isSuccess,
    error: error?.message,
  };
}

/**
 * Hook to check token balance
 */
export function useTokenBalance(chainId: string, tokenAddress: Address | undefined) {
  const { address } = useAccount();
  
  const { data, isLoading, error } = useReadContract({
    address: tokenAddress,
    abi: ERC20_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: {
      enabled: !!tokenAddress && !!address,
    },
  });

  return {
    balance: data,
    isLoading,
    error: error?.message,
  };
}
