/**
 * Supabase Client Configuration
 * Handles all database operations for Primum Tempus
 */

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials not configured. Using fallback storage.');
}

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Database Types
export interface DatabaseUser {
  wallet_address: string;
  chain_id: string;
  role: 'visitor' | 'participant' | 'og' | 'cofounder' | 'team';
  total_rewards_claimed: number;
  total_check_ins: number;
  created_at: string;
  updated_at: string;
}

export interface DatabaseRitualAttempt {
  id: string;
  user_wallet: string;
  ritual_id?: string;
  started_at: string;
  status: 'not_started' | 'in_progress' | 'completed' | 'failed';
  current_day: number;
  completed_at?: string;
  nft_minted?: boolean;
  nft_burned?: boolean;
  rewards_claimed?: boolean;
  tx_hash?: string;
}

export interface DatabaseRitualDay {
  id: string;
  attempt_id: string;
  day: number;
  status: 'locked' | 'pending' | 'complete' | 'failed';
  signature?: string;
  signed_at?: string;
  expires_at?: string;
  tx_hash?: string;
}

export interface DatabaseNFT {
  id: string;
  user_wallet: string;
  type: 'ritual' | 'cofounder' | 'team';
  token_id: string;
  chain_id: string;
  minted_at: string;
  burned_at?: string;
  is_og: boolean;
  tx_hash?: string;
}

export interface DatabaseReferral {
  id: string;
  referrer_wallet: string;
  referred_wallet: string;
  created_at: string;
}

/**
 * Check if Supabase is configured and available
 */
export function isSupabaseAvailable(): boolean {
  return supabase !== null;
}

