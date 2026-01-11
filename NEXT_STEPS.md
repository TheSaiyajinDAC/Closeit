# Next Steps to Complete

## Smart Contracts
- Deploy Ritual Registry contract to all testnets
- Deploy Ritual NFT contract to all testnets
- Deploy Co-Founder NFT contract to all testnets
- Deploy Ritual Token contract to all testnets
- Update contract addresses in `src/lib/blockchain.ts` for each testnet
- Generate and update contract ABIs in `src/lib/blockchain.ts`
- Test all contract functions on testnet

## Backend API
- Set up backend server/database
- Implement user profile endpoints
- Implement ritual attempt endpoints
- Implement NFT tracking endpoints
- Implement referral system endpoints
- Implement leaderboard data endpoint
- Set `VITE_API_BASE_URL` environment variable
- Enable API by setting `VITE_USE_API=true`

## Blockchain Integration
- Integrate `useStartRitual` hook in Ritual page component
- Integrate `useSignRitualDay` hook in Ritual page component
- Test all blockchain hooks with deployed contracts
- Handle transaction errors and edge cases
- Add transaction status notifications
- Enable blockchain by setting `VITE_USE_BLOCKCHAIN=true`

## Environment Configuration
- Create `.env` file with all required variables
- Set `VITE_WALLETCONNECT_PROJECT_ID`
- Set `VITE_USE_BLOCKCHAIN` flag
- Set `VITE_USE_API` flag
- Set `VITE_API_BASE_URL`

## Testing
- Test ritual flow end-to-end
- Test NFT minting on all chains
- Test NFT burning and rewards
- Test co-founder ticket purchase
- Test referral system
- Test achievement system
- Test leaderboard functionality
- Test wallet connection on all supported chains

## Production Readiness
- Replace mock leaderboard data with real API calls
- Add error boundaries
- Add loading states for all async operations
- Add retry logic for failed transactions
- Add transaction confirmation UI
- Optimize bundle size
- Add analytics tracking
- Set up monitoring and error logging

## Documentation
- Document smart contract interfaces
- Document API endpoints
- Document environment variables
- Create deployment guide
- Create user guide

