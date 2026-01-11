/**
 * Wagmi Configuration
 * Supports multiple wallet providers including mobile wallets
 */

import { createConfig, http } from 'wagmi';
import { sepolia, polygonAmoy, arbitrumSepolia, baseSepolia, optimismSepolia, avalancheFuji, bscTestnet } from 'wagmi/chains';
import { injected, metaMask, walletConnect, coinbaseWallet } from 'wagmi/connectors';
import { defineChain } from 'viem';

// WalletConnect Project ID (get from https://cloud.walletconnect.com)
const WALLETCONNECT_PROJECT_ID = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID || '';

// Snow Testnet (Avalanche Fuji) - chain ID 43113
const snowTestnet = defineChain({
  id: 43113,
  name: 'Avalanche Snow Testnet',
  nativeCurrency: {
    decimals: 18,
    name: 'Avalanche',
    symbol: 'AVAX',
  },
  rpcUrls: {
    default: {
      http: ['https://api.avax-test.network/ext/bc/C/rpc'],
    },
  },
  blockExplorers: {
    default: {
      name: 'Snowtrace',
      url: 'https://testnet.snowtrace.io',
    },
  },
  testnet: true,
});

// Supported testnet chains
const chainMap: Record<number, any> = {
  11155111: sepolia, // Ethereum Sepolia
  80002: polygonAmoy, // Polygon Amoy
  421614: arbitrumSepolia, // Arbitrum Sepolia
  84532: baseSepolia, // Base Sepolia
  11155420: optimismSepolia, // Optimism Sepolia
  43113: snowTestnet, // Avalanche Snow Testnet
  97: bscTestnet, // BSC Testnet
};

// Get all supported chains
export const supportedChains = Object.values(chainMap);

// Create wagmi config
export const wagmiConfig = createConfig({
  chains: supportedChains,
  connectors: [
    injected(),
    metaMask(),
    ...(WALLETCONNECT_PROJECT_ID ? [walletConnect({ projectId: WALLETCONNECT_PROJECT_ID })] : []),
    coinbaseWallet({ appName: 'Primum Tempus' }),
  ],
  transports: {
    [sepolia.id]: http(),
    [polygonAmoy.id]: http(),
    [arbitrumSepolia.id]: http(),
    [baseSepolia.id]: http(),
    [optimismSepolia.id]: http(),
    [snowTestnet.id]: http('https://api.avax-test.network/ext/bc/C/rpc'),
    [bscTestnet.id]: http(),
  },
});

