import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layout } from '@/components/layout';
import { useWallet } from '@/hooks/useWallet';
import { useRitual } from '@/hooks/useRitual';
import { useMintCoFounderNFT } from '@/lib/blockchain';
import { Button } from '@/components/ui/button';
import { ChainGrid } from '@/components/ritual';
import { SUPPORTED_CHAINS, getActiveChains } from '@/lib/chains';
import { Check, Crown, Loader2, Shield, Sparkles, Vote } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { generateUUID } from '@/lib/utils';

const TIERS = [
  {
    id: 'silver',
    name: 'Silver Founder',
    price: 0.5,
    supply: 500,
    remaining: 347,
    benefits: ['1x Treasury Share', 'Early Access', 'Discord Role'],
    icon: '🥈',
  },
  {
    id: 'gold',
    name: 'Gold Founder',
    price: 1.5,
    supply: 200,
    remaining: 89,
    benefits: ['3x Treasury Share', 'Governance Voting', 'Priority Support', 'Private Channel'],
    icon: '🥇',
    featured: true,
  },
  {
    id: 'platinum',
    name: 'Platinum Founder',
    price: 5,
    supply: 50,
    remaining: 12,
    benefits: ['10x Treasury Share', 'Veto Power', 'Revenue Share', 'Advisory Board', 'Direct Team Access'],
    icon: '💎',
  },
];

const TIER_MAP: Record<string, number> = {
  silver: 0,
  gold: 1,
  platinum: 2,
};

export default function CoFounder() {
  const { toast } = useToast();
  const { isConnected, address, chain, connect, chainId } = useWallet();
  const { profile, updateProfile } = useRitual(address, chainId || undefined);
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [selectedChain, setSelectedChain] = useState<string | null>(null);
  const [step, setStep] = useState<'browse' | 'chain' | 'confirm' | 'minting' | 'success'>('browse');
  const [mintedTokenId, setMintedTokenId] = useState<string | null>(null);

  const tierData = TIERS.find(t => t.id === selectedTier);
  const activeChains = getActiveChains();
  const tierNumber = selectedTier ? TIER_MAP[selectedTier] : 0;
  const price = tierData?.price.toString() || '0';

  // Use blockchain hook for minting
  const { mintNFT, hash, isPending, isSuccess, error: mintError, tokenId } = useMintCoFounderNFT(
    chainId || '',
    tierNumber,
    price
  );

  // Watch for successful mint
  useEffect(() => {
    if (isSuccess && tokenId) {
      setMintedTokenId(tokenId);
      setStep('success');
      
      // Update profile with new co-founder NFT
      if (profile && address && chainId && updateProfile) {
        const newNFT = {
          id: generateUUID(),
          type: 'cofounder' as const,
          tokenId,
          chainId,
          mintedAt: new Date().toISOString(),
          isOG: true,
          status: 'active' as const,
          txHash: hash || undefined,
        };
        updateProfile({
          nfts: [...(profile.nfts || []), newNFT],
          role: 'cofounder',
        });
      }

      toast({
        title: 'Co-Founder NFT Minted!',
        description: `Your ${tierData?.name} ticket has been minted successfully.`,
      });
    }
    if (mintError) {
      toast({
        title: 'Mint Failed',
        description: mintError,
        variant: 'destructive',
      });
      setStep('confirm');
    }
  }, [isSuccess, tokenId, mintError, hash, profile, address, chainId, tierData, updateProfile, toast]);

  const handleMint = async () => {
    if (!chainId || !selectedTier || !tierData) return;
    
    setStep('minting');
    await mintNFT();
  };

  const totalRemaining = TIERS.reduce((sum, t) => sum + t.remaining, 0);
  const totalSupply = TIERS.reduce((sum, t) => sum + t.supply, 0);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 sm:py-12 md:py-16">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mb-8 sm:mb-12">
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl tracking-wider text-primary mb-2 sm:mb-4">CO-FOUNDER TICKETS</h1>
          <p className="font-body text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">Limited governance access with treasury benefits</p>
          
          {/* Supply Ticker */}
          <div className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-4 bg-card border border-border/50 px-4 sm:px-6 py-2 sm:py-3">
            <div className="text-center">
              <p className="text-xl sm:text-2xl font-display text-primary">{totalRemaining}</p>
              <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider">Remaining</p>
            </div>
            <div className="w-px h-8 sm:h-10 bg-border/50 hidden sm:block" />
            <div className="text-center">
              <p className="text-xl sm:text-2xl font-display text-muted-foreground">{totalSupply}</p>
              <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider">Total Supply</p>
            </div>
            <div className="w-px h-8 sm:h-10 bg-border/50 hidden sm:block" />
            <div className="w-24 sm:w-32 h-2 bg-muted/30 overflow-hidden">
              <div 
                className="h-full bg-primary transition-all"
                style={{ width: `${((totalSupply - totalRemaining) / totalSupply) * 100}%` }}
              />
            </div>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {step === 'success' ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-lg mx-auto text-center"
            >
              <div className="scroll-card p-6 sm:p-8 md:p-12 animate-glow-pulse">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring' }}
                >
                  <Crown className="w-16 h-16 sm:w-20 sm:h-20 mx-auto text-primary mb-4 sm:mb-6" />
                </motion.div>
                <h2 className="font-display text-xl sm:text-2xl tracking-wider mb-3 sm:mb-4 text-primary">
                  Welcome, Co-Founder!
                </h2>
                <p className="text-muted-foreground text-sm sm:text-base mb-4 sm:mb-6">
                  Your {tierData?.name} ticket has been minted. You now have governance access.
                </p>
                {hash && (
                  <div className="bg-muted/30 p-3 mb-4 border border-border/50">
                    <p className="text-xs text-muted-foreground mb-1">Transaction Hash</p>
                    <p className="font-mono text-[10px] truncate">{hash}</p>
                  </div>
                )}
                {mintedTokenId && (
                  <div className="bg-muted/30 p-3 mb-4 border border-border/50">
                    <p className="text-xs text-muted-foreground mb-1">Token ID</p>
                    <p className="font-mono text-[10px]">{mintedTokenId}</p>
                  </div>
                )}
                <Button onClick={() => setStep('browse')} className="font-display tracking-wider w-full sm:w-auto">
                  View Benefits
                </Button>
              </div>
            </motion.div>
          ) : step === 'minting' ? (
            <motion.div
              key="minting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-md mx-auto text-center scroll-card p-6 sm:p-8 md:p-12"
            >
              <Loader2 className="w-12 h-12 sm:w-16 sm:h-16 mx-auto text-primary animate-spin mb-4 sm:mb-6" />
              <h2 className="font-display text-lg sm:text-xl tracking-wider mb-3 sm:mb-4">Minting Your Ticket...</h2>
              <p className="text-muted-foreground text-xs sm:text-sm mb-4">Securing your place in the founders' circle</p>
              {hash && (
                <div className="bg-muted/30 p-3 border border-border/50">
                  <p className="text-xs text-muted-foreground mb-1">Transaction Hash</p>
                  <p className="font-mono text-[10px] truncate">{hash}</p>
                </div>
              )}
            </motion.div>
          ) : step === 'confirm' && tierData ? (
            <motion.div
              key="confirm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-md mx-auto"
            >
              <div className="scroll-card p-4 sm:p-6 md:p-8">
                <div className="text-center mb-4 sm:mb-6">
                  <span className="text-4xl sm:text-5xl block mb-3 sm:mb-4">{tierData.icon}</span>
                  <h3 className="font-display text-lg sm:text-xl tracking-wider">{tierData.name}</h3>
                </div>

                <div className="bg-muted/30 p-3 sm:p-4 border border-border/50 mb-4 sm:mb-6 space-y-2">
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-muted-foreground">Price</span>
                    <span className="font-display">{tierData.price} ETH</span>
                  </div>
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-muted-foreground">Chain</span>
                    <span>{getActiveChains().find(c => c.id === selectedChain)?.name}</span>
                  </div>
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-muted-foreground">Remaining</span>
                    <span className="text-primary">{tierData.remaining} / {tierData.supply}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  <Button variant="outline" onClick={() => setStep('chain')} className="flex-1">
                    Back
                  </Button>
                  <Button 
                    onClick={handleMint} 
                    disabled={isPending}
                    className="flex-1 font-display tracking-wider"
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                        Minting...
                      </>
                    ) : (
                      'Confirm Mint'
                    )}
                  </Button>
                </div>
              </div>
            </motion.div>
          ) : step === 'chain' ? (
            <motion.div
              key="chain"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-2xl mx-auto"
            >
              <div className="scroll-card p-4 sm:p-6 md:p-8 mb-4 sm:mb-6">
                <h3 className="font-display text-base sm:text-lg tracking-wider text-center mb-4 sm:mb-6">Select Your Chain</h3>
                <ChainGrid 
                  chains={SUPPORTED_CHAINS} 
                  selectedChain={selectedChain || undefined}
                  onSelectChain={(id) => setSelectedChain(id)}
                />
              </div>
              <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-3">
                <Button variant="outline" onClick={() => setStep('browse')} className="w-full sm:w-auto">
                  Back
                </Button>
                <Button 
                  onClick={() => {
                    if (selectedChain && !isConnected) {
                      connect(selectedChain);
                    }
                    setStep('confirm');
                  }}
                  disabled={!selectedChain}
                  className="font-display tracking-wider w-full sm:w-auto"
                >
                  Continue
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="browse"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-5xl mx-auto"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-8">
                {TIERS.map((tier, i) => (
                  <motion.div
                    key={tier.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => setSelectedTier(tier.id)}
                    className={`scroll-card p-4 sm:p-6 cursor-pointer transition-all relative ${
                      selectedTier === tier.id ? 'ring-2 ring-primary' : ''
                    } ${tier.featured ? 'md:-mt-4 md:mb-4' : ''}`}
                  >
                    {tier.featured && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 font-display tracking-wider whitespace-nowrap">
                        MOST POPULAR
                      </div>
                    )}
                    
                    <div className="text-center mb-3 sm:mb-4">
                      <span className="text-3xl sm:text-4xl block mb-2 sm:mb-3">{tier.icon}</span>
                      <h3 className="font-display text-base sm:text-lg tracking-wider">{tier.name}</h3>
                      <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">
                        {tier.remaining} / {tier.supply} remaining
                      </p>
                    </div>

                    <div className="text-center mb-4 sm:mb-6">
                      <span className="text-2xl sm:text-3xl font-display text-primary">{tier.price}</span>
                      <span className="text-muted-foreground ml-1 text-sm">ETH</span>
                    </div>

                    <ul className="space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                      {tier.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-center gap-2 text-xs sm:text-sm">
                          <Check className="w-3 h-3 sm:w-4 sm:h-4 text-ritual-complete flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    <Button 
                      className="w-full font-display tracking-wider text-xs sm:text-sm"
                      variant={tier.featured ? 'default' : 'outline'}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedTier(tier.id);
                        setStep('chain');
                      }}
                    >
                      Select
                    </Button>
                  </motion.div>
                ))}
              </div>

              {/* Benefits Overview */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-12">
                {[
                  { icon: <Shield className="w-6 h-6 sm:w-8 sm:h-8" />, title: 'Treasury Access', desc: 'Share in protocol revenue' },
                  { icon: <Vote className="w-6 h-6 sm:w-8 sm:h-8" />, title: 'Governance', desc: 'Vote on key decisions' },
                  { icon: <Sparkles className="w-6 h-6 sm:w-8 sm:h-8" />, title: 'Exclusive Benefits', desc: 'Early access & perks' },
                ].map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="text-center p-4"
                  >
                    <div className="text-primary mb-2 sm:mb-3 flex justify-center">{item.icon}</div>
                    <h4 className="font-display tracking-wider text-sm sm:text-base mb-1">{item.title}</h4>
                    <p className="text-xs sm:text-sm text-muted-foreground">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}
