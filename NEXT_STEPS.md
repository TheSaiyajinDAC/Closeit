# Next Steps to Complete

## NFT System Implementation
- Implement Ritual NFT lifecycle: Eligible → Mint → Active → Locked → Burn
- Ensure Ritual NFTs are burnable (releases rewards)
- Ensure Co-Founder NFTs are non-burnable
- Ensure Team NFTs are non-burnable
- Implement "missed day = ritual reset" logic
- Add NFT locked state when ritual is in progress
- Add NFT active state after minting
- Implement burn → reward release flow

## User Roles System
- Visitor: View-only access, no wallet interaction
- Participant: Wallet connected, can enter ritual, submits daily proofs
- OG Member: Completed rituals early, higher rewards, special badge
- Co-Founder: Purchased co-founder NFT, governance + treasury influence
- Team: Access to internal community tools
- Implement role-based access control
- Update role when user completes first ritual
- Update role when user becomes OG
- Update role when user purchases co-founder NFT

## Supabase Integration
- Deploy Ritual Registry contract to all testnets
- Deploy Ritual NFT contract to all testnets
- Deploy Co-Founder NFT contract to all testnets
- Deploy Ritual Token contract to all testnets
- Update contract addresses in `src/lib/blockchain.ts` for each testnet
- Generate and update contract ABIs in `src/lib/blockchain.ts`
- Test all contract functions on testnet

## Supabase Integration
- Install Supabase client library
- Set up Supabase project and database
- Create database schema:
  - users table (wallet_address, chain_id, role, total_rewards_claimed, total_check_ins, created_at, updated_at)
  - ritual_attempts table (id, user_wallet, ritual_id, started_at, status, current_day, completed_at, nft_minted, nft_burned, rewards_claimed, tx_hash)
  - ritual_days table (id, attempt_id, day, status, signature, signed_at, expires_at, tx_hash)
  - nfts table (id, user_wallet, type, token_id, chain_id, minted_at, burned_at, is_og, tx_hash)
  - referrals table (id, referrer_wallet, referred_wallet, created_at)
  - leaderboard view (aggregated stats)
- Set up Row Level Security (RLS) policies
- Create Supabase service functions
- Replace API calls with Supabase client calls
- Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` environment variables
- Enable Supabase by setting `VITE_USE_SUPABASE=true`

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

