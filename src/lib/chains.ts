export interface Chain {
  id: string;
  name: string;
  shortName: string;
  symbol: string;
  type: 'evm' | 'solana' | 'sui' | 'xrpl';
  chainId?: number;
  rpcUrl?: string;
  explorerUrl: string;
  color: string;
  icon: string;
  isActive: boolean;
}

export const SUPPORTED_CHAINS: Chain[] = [
  {
    id: 'bsc',
    name: 'BNB Smart Chain',
    shortName: 'BSC',
    symbol: 'BNB',
    type: 'evm',
    chainId: 56,
    explorerUrl: 'https://bscscan.com',
    color: '#F0B90B',
    icon: '🟡',
    isActive: true,
  },
  {
    id: 'eth',
    name: 'Ethereum',
    shortName: 'ETH',
    symbol: 'ETH',
    type: 'evm',
    chainId: 1,
    explorerUrl: 'https://etherscan.io',
    color: '#627EEA',
    icon: '💎',
    isActive: true,
  },
  {
    id: 'sol',
    name: 'Solana',
    shortName: 'SOL',
    symbol: 'SOL',
    type: 'solana',
    explorerUrl: 'https://solscan.io',
    color: '#14F195',
    icon: '☀️',
    isActive: true,
  },
  {
    id: 'base',
    name: 'Base',
    shortName: 'BASE',
    symbol: 'ETH',
    type: 'evm',
    chainId: 8453,
    explorerUrl: 'https://basescan.org',
    color: '#0052FF',
    icon: '🔵',
    isActive: true,
  },
  {
    id: 'polygon',
    name: 'Polygon',
    shortName: 'MATIC',
    symbol: 'MATIC',
    type: 'evm',
    chainId: 137,
    explorerUrl: 'https://polygonscan.com',
    color: '#8247E5',
    icon: '💜',
    isActive: true,
  },
  {
    id: 'pls',
    name: 'PulseChain',
    shortName: 'PLS',
    symbol: 'PLS',
    type: 'evm',
    chainId: 369,
    explorerUrl: 'https://scan.pulsechain.com',
    color: '#00FF00',
    icon: '💚',
    isActive: true,
  },
  {
    id: 'monad',
    name: 'Monad',
    shortName: 'MONAD',
    symbol: 'MONAD',
    type: 'evm',
    explorerUrl: 'https://monad.xyz',
    color: '#7B3FE4',
    icon: '🟣',
    isActive: true,
  },
  {
    id: 'arb',
    name: 'Arbitrum',
    shortName: 'ARB',
    symbol: 'ETH',
    type: 'evm',
    chainId: 42161,
    explorerUrl: 'https://arbiscan.io',
    color: '#28A0F0',
    icon: '🔷',
    isActive: true,
  },
  {
    id: 'avax',
    name: 'Avalanche',
    shortName: 'AVAX',
    symbol: 'AVAX',
    type: 'evm',
    chainId: 43114,
    explorerUrl: 'https://snowtrace.io',
    color: '#E84142',
    icon: '🔺',
    isActive: true,
  },
  {
    id: 'sui',
    name: 'Sui',
    shortName: 'SUI',
    symbol: 'SUI',
    type: 'sui',
    explorerUrl: 'https://suiscan.xyz',
    color: '#6FBCF0',
    icon: '💧',
    isActive: true,
  },
  {
    id: 'xrpl',
    name: 'XRP Ledger',
    shortName: 'XRPL',
    symbol: 'XRP',
    type: 'xrpl',
    explorerUrl: 'https://xrpscan.com',
    color: '#23292F',
    icon: '⚫',
    isActive: true,
  },
  {
    id: 'metis',
    name: 'Metis',
    shortName: 'METIS',
    symbol: 'METIS',
    type: 'evm',
    chainId: 1088,
    explorerUrl: 'https://andromeda-explorer.metis.io',
    color: '#00DACC',
    icon: '🚪',
    isActive: false, // "The door stays closed"
  },
];

export const getChainById = (id: string): Chain | undefined => {
  return SUPPORTED_CHAINS.find(chain => chain.id === id);
};

export const getActiveChains = (): Chain[] => {
  return SUPPORTED_CHAINS.filter(chain => chain.isActive);
};

export const getEVMChains = (): Chain[] => {
  return SUPPORTED_CHAINS.filter(chain => chain.type === 'evm' && chain.isActive);
};
