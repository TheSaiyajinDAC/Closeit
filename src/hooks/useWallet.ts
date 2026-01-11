import { useState, useEffect, useCallback } from 'react';
import { useAccount, useConnect, useDisconnect, useSwitchChain, useSignMessage, useChainId } from 'wagmi';
import { Chain, getChainById, SUPPORTED_CHAINS } from '@/lib/chains';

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
  const { address, isConnected: wagmiConnected, chainId: wagmiChainId } = useAccount();
  const { connect: wagmiConnect, connectors, isPending: isConnecting, error: connectError } = useConnect();
  const { disconnect: wagmiDisconnect } = useDisconnect();
  const { switchChain: wagmiSwitchChain } = useSwitchChain();
  const { signMessageAsync } = useSignMessage();
  const chainId = useChainId();

  const [state, setState] = useState<WalletState>({
    isConnected: false,
    address: null,
    chainId: null,
    chain: null,
    isConnecting: false,
    error: null,
  });

  // Sync wagmi state with local state
  useEffect(() => {
    if (wagmiConnected && address) {
      const chainIdStr = wagmiChainId?.toString() || chainId.toString();
      const chain = getChainById(chainIdStr);
      
      setState({
        isConnected: true,
        address,
        chainId: chainIdStr,
        chain: chain || null,
        isConnecting: false,
        error: null,
      });

      // Persist to localStorage
      localStorage.setItem(WALLET_STORAGE_KEY, JSON.stringify({ address, chainId: chainIdStr }));
    } else {
      setState(prev => ({
        ...prev,
        isConnected: false,
        address: null,
        chainId: null,
        chain: null,
      }));
    }
  }, [wagmiConnected, address, wagmiChainId, chainId]);

  // Update connecting state
  useEffect(() => {
    setState(prev => ({ ...prev, isConnecting }));
  }, [isConnecting]);

  // Update error state
  useEffect(() => {
    if (connectError) {
      setState(prev => ({ ...prev, error: connectError.message }));
    }
  }, [connectError]);

  // Load wallet state from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(WALLET_STORAGE_KEY);
    if (stored && !wagmiConnected) {
      try {
        const parsed = JSON.parse(stored);
        const chain = getChainById(parsed.chainId);
        // Don't auto-connect, just remember the preference
      } catch (e) {
        localStorage.removeItem(WALLET_STORAGE_KEY);
      }
    }
  }, []);

  // Connect wallet
  const connect = useCallback(async (targetChainId: string) => {
    setState(prev => ({ ...prev, isConnecting: true, error: null }));
    
    try {
      // Find a suitable connector
      // Prefer injected (MetaMask, etc.) on desktop, WalletConnect on mobile
      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
      
      let connector;
      if (isMobile) {
        // On mobile, prefer WalletConnect
        connector = connectors.find(c => c.id === 'walletConnect') || 
                   connectors.find(c => c.id === 'injected') ||
                   connectors[0];
      } else {
        // On desktop, prefer injected (MetaMask)
        connector = connectors.find(c => c.id === 'injected' || c.id === 'metaMask') ||
                   connectors.find(c => c.id === 'walletConnect') ||
                   connectors[0];
      }

      if (!connector) {
        throw new Error('No wallet connector available');
      }

      // Convert chain ID to number
      const chainIdNum = parseInt(targetChainId, 10);
      
      wagmiConnect({ 
        connector,
        chainId: chainIdNum,
      });

      return true;
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        isConnecting: false,
        error: error.message || 'Failed to connect wallet',
      }));
      return false;
    }
  }, [wagmiConnect, connectors]);

  // Disconnect wallet
  const disconnect = useCallback(() => {
    localStorage.removeItem(WALLET_STORAGE_KEY);
    wagmiDisconnect();
    setState({
      isConnected: false,
      address: null,
      chainId: null,
      chain: null,
      isConnecting: false,
      error: null,
    });
  }, [wagmiDisconnect]);

  // Switch chain
  const switchChain = useCallback(async (targetChainId: string) => {
    if (!state.address) return false;
    
    try {
      const chainIdNum = parseInt(targetChainId, 10);
      await wagmiSwitchChain({ chainId: chainIdNum });
      return true;
    } catch (error) {
      console.error('Failed to switch chain:', error);
      return false;
    }
  }, [state.address, wagmiSwitchChain]);

  // Sign message
  const signMessage = useCallback(async (message: string): Promise<string | null> => {
    if (!state.address) return null;
    
    try {
      const signature = await signMessageAsync({ message });
      return signature;
    } catch (error) {
      console.error('Failed to sign message:', error);
      return null;
    }
  }, [state.address, signMessageAsync]);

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
    connectors, // Expose connectors for UI
  };
}
