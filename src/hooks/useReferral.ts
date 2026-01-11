import { useState, useCallback, useEffect } from 'react';

interface ReferralData {
  code: string;
  referredBy?: string;
  referrals: string[];
  totalEarnings: number;
  pendingEarnings: number;
}

const REFERRAL_STORAGE_KEY = 'primum_tempus_referral';
const REFERRAL_BONUS = 50; // $RITUAL per successful referral

export function useReferral(walletAddress: string | null) {
  const [referralData, setReferralData] = useState<ReferralData | null>(null);

  // Generate a unique referral code based on wallet
  const generateCode = (address: string): string => {
    const hash = address.slice(2, 10).toUpperCase();
    return `PT-${hash}`;
  };

  // Load referral data
  useEffect(() => {
    if (!walletAddress) {
      setReferralData(null);
      return;
    }

    const stored = localStorage.getItem(`${REFERRAL_STORAGE_KEY}_${walletAddress}`);
    if (stored) {
      setReferralData(JSON.parse(stored));
    } else {
      // Create new referral data
      const newData: ReferralData = {
        code: generateCode(walletAddress),
        referrals: [],
        totalEarnings: 0,
        pendingEarnings: 0,
      };
      setReferralData(newData);
      localStorage.setItem(`${REFERRAL_STORAGE_KEY}_${walletAddress}`, JSON.stringify(newData));
    }

    // Check for referral code in URL
    const urlParams = new URLSearchParams(window.location.search);
    const refCode = urlParams.get('ref');
    if (refCode && refCode !== generateCode(walletAddress)) {
      // Store the referrer
      const updatedData = { ...referralData, referredBy: refCode } as ReferralData;
      if (updatedData.code) {
        setReferralData(updatedData);
        localStorage.setItem(`${REFERRAL_STORAGE_KEY}_${walletAddress}`, JSON.stringify(updatedData));
      }
    }
  }, [walletAddress]);

  // Persist referral data
  const persistData = useCallback((data: ReferralData) => {
    if (!walletAddress) return;
    localStorage.setItem(`${REFERRAL_STORAGE_KEY}_${walletAddress}`, JSON.stringify(data));
    setReferralData(data);
  }, [walletAddress]);

  // Get the referral link
  const getReferralLink = useCallback(() => {
    if (!referralData?.code) return '';
    const baseUrl = window.location.origin;
    return `${baseUrl}?ref=${referralData.code}`;
  }, [referralData?.code]);

  // Record a successful referral (called when referred user completes ritual)
  const recordReferral = useCallback((referredAddress: string) => {
    if (!referralData) return;
    
    // Don't count duplicate referrals
    if (referralData.referrals.includes(referredAddress)) return;

    const updated: ReferralData = {
      ...referralData,
      referrals: [...referralData.referrals, referredAddress],
      pendingEarnings: referralData.pendingEarnings + REFERRAL_BONUS,
    };
    persistData(updated);
  }, [referralData, persistData]);

  // Claim pending referral earnings
  const claimEarnings = useCallback(async () => {
    if (!referralData || referralData.pendingEarnings === 0) return { success: false };

    // Simulate claiming
    await new Promise(resolve => setTimeout(resolve, 1000));

    const earnings = referralData.pendingEarnings;
    const updated: ReferralData = {
      ...referralData,
      totalEarnings: referralData.totalEarnings + earnings,
      pendingEarnings: 0,
    };
    persistData(updated);

    return { success: true, amount: earnings };
  }, [referralData, persistData]);

  // Copy referral link to clipboard
  const copyReferralLink = useCallback(async () => {
    const link = getReferralLink();
    if (!link) return false;
    
    try {
      await navigator.clipboard.writeText(link);
      return true;
    } catch (e) {
      console.error('Failed to copy:', e);
      return false;
    }
  }, [getReferralLink]);

  return {
    referralData,
    referralCode: referralData?.code,
    referralLink: getReferralLink(),
    referralCount: referralData?.referrals.length || 0,
    totalEarnings: referralData?.totalEarnings || 0,
    pendingEarnings: referralData?.pendingEarnings || 0,
    wasReferred: !!referralData?.referredBy,
    recordReferral,
    claimEarnings,
    copyReferralLink,
  };
}
