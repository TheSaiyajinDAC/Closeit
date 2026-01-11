import { useState, useEffect, useCallback } from 'react';
import { Chain, getChainById } from '@/lib/chains';

interface WalletState {
  isConnected: boolean;
  address: string | null;
  chainId: string | null;
  chain: Chain | null;
  isConnecting: boolean;
  error: string | null;
}

const WALLET_STORAGE_KEY = 'primum_tempus_wallet';

export function useWallet() {
  const [state, setState] = useState<WalletState>({
    isConnected: false,
    address: null,
    chainId: null,
    chain: null,
    isConnecting: false,
    error: null,
  });

  // Load wallet state from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(WALLET_STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        const chain = parsed.chainId ? getChainById(parsed.chainId) : null;
        setState({
          isConnected: true,
          address: parsed.address,
          chainId: parsed.chainId,
          chain,
          isConnecting: false,
          error: null,
        });
      } catch (e) {
        localStorage.removeItem(WALLET_STORAGE_KEY);
      }
    }
  }, []);

  // Persist wallet state
  const persistWallet = useCallback((address: string, chainId: string) => {
    localStorage.setItem(WALLET_STORAGE_KEY, JSON.stringify({ address, chainId }));
  }, []);

  // Connect wallet (mock for now - will be replaced with actual wallet integration)
  const connect = useCallback(async (chainId: string) => {
    setState(prev => ({ ...prev, isConnecting: true, error: null }));
    
    try {
      // Check if MetaMask is available
      if (typeof window !== 'undefined' && (window as any).ethereum) {
        const ethereum = (window as any).ethereum;
        
        // Request account access
        const accounts = await ethereum.request({ method: 'eth_requestAccounts' });
        const address = accounts[0];
        
        if (address) {
          const chain = getChainById(chainId);
          persistWallet(address, chainId);
          setState({
            isConnected: true,
            address,
            chainId,
            chain: chain || null,
            isConnecting: false,
            error: null,
          });
          return true;
        }
      } else {
        // Fallback: create a mock address for demo purposes
        const mockAddress = `0x${Array(40).fill(0).map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`;
        const chain = getChainById(chainId);
        persistWallet(mockAddress, chainId);
        setState({
          isConnected: true,
          address: mockAddress,
          chainId,
          chain: chain || null,
          isConnecting: false,
          error: null,
        });
        return true;
      }
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        isConnecting: false,
        error: error.message || 'Failed to connect wallet',
      }));
      return false;
    }
    
    return false;
  }, [persistWallet]);

  // Disconnect wallet
  const disconnect = useCallback(() => {
    localStorage.removeItem(WALLET_STORAGE_KEY);
    setState({
      isConnected: false,
      address: null,
      chainId: null,
      chain: null,
      isConnecting: false,
      error: null,
    });
  }, []);

  // Switch chain
  const switchChain = useCallback(async (chainId: string) => {
    if (!state.address) return false;
    
    const chain = getChainById(chainId);
    if (chain) {
      persistWallet(state.address, chainId);
      setState(prev => ({ ...prev, chainId, chain }));
      return true;
    }
    return false;
  }, [state.address, persistWallet]);

  // Sign message
  const signMessage = useCallback(async (message: string): Promise<string | null> => {
    if (!state.address) return null;
    
    try {
      if (typeof window !== 'undefined' && (window as any).ethereum) {
        const ethereum = (window as any).ethereum;
        const signature = await ethereum.request({
          method: 'personal_sign',
          params: [message, state.address],
        });
        return signature;
      } else {
        // Mock signature for demo
        const mockSignature = `0x${Array(130).fill(0).map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`;
        return mockSignature;
      }
    } catch (error) {
      console.error('Failed to sign message:', error);
      return null;
    }
  }, [state.address]);

  // Format address for display
  const formatAddress = useCallback((addr?: string | null) => {
    const address = addr || state.address;
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  }, [state.address]);

  return {
    ...state,
    connect,
    disconnect,
    switchChain,
    signMessage,
    formatAddress,
  };
}
