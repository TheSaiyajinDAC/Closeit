import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layout } from '@/components/layout';
import { Confetti } from '@/components/animations';
import { useWallet } from '@/hooks/useWallet';
import { useRitual } from '@/hooks/useRitual';
import { useReferral } from '@/hooks/useReferral';
import { useAchievements } from '@/hooks/useAchievements';
import { useMintRitualNFT } from '@/lib/blockchain';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Check, Loader2 } from 'lucide-react';
import { triggerFeedback } from '@/lib/feedback';
import { useToast } from '@/hooks/use-toast';
import { generateUUID } from '@/lib/utils';

const USE_BLOCKCHAIN = import.meta.env.VITE_USE_BLOCKCHAIN === 'true';

export default function Mint() {
  const { isConnected, address, chain, chainId } = useWallet();
  const { profile, canMint, mintNFT, updateProfile } = useRitual(address, chainId || undefined);
  const { referralCount } = useReferral(address);
  const [mintSuccess, setMintSuccess] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [mintedTokenId, setMintedTokenId] = useState<string | null>(null);

  // Enable achievement notifications
  useAchievements({ profile, referralCount, enabled: isConnected });

  // Get completed attempt for blockchain minting
  const completedAttempt = profile?.currentAttempt?.status === 'completed' 
    ? profile.currentAttempt 
    : profile?.attempts.find(a => a.status === 'completed' && !a.nftMinted);
  
  const ritualId = completedAttempt?.ritualId || completedAttempt?.id;

  // Use blockchain hook if ritual has on-chain ID
  const { mintNFT: mintNFTOnChain, hash, isPending, isSuccess, error: mintError, tokenId } = useMintRitualNFT(
    chainId || '',
    ritualId || '0'
  );

  // Watch for successful blockchain mint
  useEffect(() => {
    if (isSuccess && tokenId && hash) {
      setMintedTokenId(tokenId);
      setTxHash(hash);
      setMintSuccess(true);
      triggerFeedback('mint-success');
      
      // Update profile with minted NFT
      if (profile && completedAttempt && updateProfile) {
        const newNFT = {
          id: generateUUID(),
          type: 'ritual' as const,
          tokenId,
          chainId: chainId || profile.chainId,
          mintedAt: new Date().toISOString(),
          isOG: profile.role === 'og',
          status: 'active' as const,
          ritualAttemptId: completedAttempt.id,
          txHash: hash,
        };
        
        const updatedAttempt = {
          ...completedAttempt,
          nftMinted: true,
        };
        
        const updatedAttempts = profile.attempts.map(a => 
          a.id === completedAttempt.id ? updatedAttempt : a
        );
        
        updateProfile({
          currentAttempt: profile.currentAttempt?.id === completedAttempt.id ? undefined : profile.currentAttempt,
          attempts: updatedAttempts,
          nfts: [...(profile.nfts || []), newNFT],
        });
      }
    }
    if (mintError) {
      toast({
        title: 'Mint Failed',
        description: mintError,
        variant: 'destructive',
      });
    }
  }, [isSuccess, tokenId, hash, mintError, profile, completedAttempt, chainId, updateProfile]);

  const handleMint = async () => {
    if (!completedAttempt) return;
    
    // If ritual has on-chain ID, use blockchain
    if (USE_BLOCKCHAIN && ritualId && chainId) {
      await mintNFTOnChain();
    } else {
      // Fallback to local mint
      const result = await mintNFT();
      if (result.success) {
        setTxHash(result.txHash || null);
        setMintSuccess(true);
        triggerFeedback('mint-success');
      }
    }
  };

  if (!isConnected) {
    return (
      <Layout>
        <div className="min-h-[80vh] flex items-center justify-center px-4">
          <div className="text-center scroll-card p-6 sm:p-8 md:p-12 max-w-md w-full">
            <span className="text-4xl sm:text-5xl md:text-6xl mb-4 sm:mb-6 block">🔒</span>
            <h1 className="font-display text-xl sm:text-2xl md:text-3xl tracking-wider mb-3 sm:mb-4">Connect Your Wallet</h1>
            <p className="text-muted-foreground text-sm sm:text-base">You must connect a wallet to access The Seal</p>
          </div>
        </div>
      </Layout>
    );
  }

  const isOG = profile?.role === 'og' || (profile?.attempts.filter(a => a.status === 'completed').length || 0) < 100;

  return (
    <Layout>
      <Confetti isActive={mintSuccess} particleCount={80} duration={5000} />
      <div className="container mx-auto px-4 py-8 sm:py-12 md:py-16">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mb-8 sm:mb-12">
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl tracking-wider text-primary mb-2 sm:mb-4">THE SEAL</h1>
          <p className="font-body text-sm sm:text-base text-muted-foreground">Mint your proof of ritual completion</p>
        </motion.div>

        <AnimatePresence mode="wait">
          {mintSuccess ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-lg mx-auto text-center"
            >
              <div className="scroll-card p-6 sm:p-8 md:p-12 animate-glow-pulse">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', delay: 0.2 }}
                >
                  <span className="text-5xl sm:text-6xl md:text-7xl mb-4 sm:mb-6 block">🎉</span>
                </motion.div>
                <h2 className="font-display text-xl sm:text-2xl tracking-wider mb-3 sm:mb-4 text-primary">NFT Minted!</h2>
                <p className="text-muted-foreground text-sm sm:text-base mb-4 sm:mb-6">Your Ritual NFT has been sealed on {chain?.name}</p>
                
                {txHash && (
                  <div className="bg-muted/30 p-3 sm:p-4 mb-4 sm:mb-6 border border-border/50">
                    <p className="text-xs text-muted-foreground mb-1">Transaction Hash</p>
                    <p className="font-mono text-[10px] sm:text-xs truncate">{txHash}</p>
                  </div>
                )}
                
                {mintedTokenId && (
                  <div className="bg-muted/30 p-3 sm:p-4 mb-4 sm:mb-6 border border-border/50">
                    <p className="text-xs text-muted-foreground mb-1">Token ID</p>
                    <p className="font-mono text-[10px] sm:text-xs">{mintedTokenId}</p>
                  </div>
                )}

                <div className="flex flex-col gap-2 sm:gap-3">
                  <Button asChild className="font-display tracking-wider w-full">
                    <Link to="/burn">Proceed to The Release</Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full">
                    <Link to="/profile">View Profile</Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          ) : canMint || completedAttempt ? (
            <motion.div
              key="mint"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-2xl mx-auto"
            >
              {/* NFT Preview */}
              <div className="scroll-card p-4 sm:p-6 md:p-8 mb-6 sm:mb-8">
                <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                  <div className="aspect-square bg-muted/30 border border-border/50 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
                    <div className="text-center z-10">
                      <span className="text-4xl sm:text-5xl md:text-6xl block mb-3 sm:mb-4">📜</span>
                      <p className="font-display text-xs sm:text-sm tracking-wider text-primary">RITUAL PROOF</p>
                      <p className="font-script text-[10px] sm:text-xs italic text-muted-foreground mt-1">#{Date.now().toString().slice(-6)}</p>
                    </div>
                    {isOG && (
                      <div className="absolute top-2 sm:top-4 right-2 sm:right-4 bg-primary/20 border border-primary px-1.5 sm:px-2 py-0.5 sm:py-1">
                        <span className="font-display text-[10px] sm:text-xs text-primary tracking-wider">OG</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col justify-center">
                    <h3 className="font-display text-lg sm:text-xl tracking-wider mb-3 sm:mb-4">Ritual Completion NFT</h3>
                    
                    <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                      <div className="flex items-center gap-2 text-xs sm:text-sm">
                        <Check className="w-3 h-3 sm:w-4 sm:h-4 text-ritual-complete flex-shrink-0" />
                        <span>3-Day Ritual Completed</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs sm:text-sm">
                        <Check className="w-3 h-3 sm:w-4 sm:h-4 text-ritual-complete flex-shrink-0" />
                        <span>Signature Verified On-Chain</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs sm:text-sm">
                        <Check className="w-3 h-3 sm:w-4 sm:h-4 text-ritual-complete flex-shrink-0" />
                        <span>Burnable for $RITUAL Rewards</span>
                      </div>
                      {isOG && (
                        <div className="flex items-center gap-2 text-xs sm:text-sm text-primary">
                          <span>⭐</span>
                          <span>OG Status - 2x Rewards</span>
                        </div>
                      )}
                    </div>

                    <div className="bg-muted/30 p-3 sm:p-4 border border-border/50 mb-4 sm:mb-6">
                      <div className="flex justify-between text-xs sm:text-sm mb-2">
                        <span className="text-muted-foreground">Chain</span>
                        <span>{chain?.icon} {chain?.name}</span>
                      </div>
                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="text-muted-foreground">Est. Gas</span>
                        <span>~0.001 {chain?.symbol}</span>
                      </div>
                    </div>

                    <Button 
                      onClick={handleMint} 
                      disabled={isPending}
                      size="lg" 
                      className="font-display tracking-wider w-full"
                    >
                      {isPending ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin mr-2" />
                          Minting...
                        </>
                      ) : (
                        'Mint Ritual NFT'
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Eligibility Info */}
              <div className="text-center text-xs sm:text-sm text-muted-foreground">
                <p className="font-script italic">
                  "The seal binds the oath. Once minted, the proof is eternal."
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="not-eligible"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-md mx-auto text-center scroll-card p-6 sm:p-8 md:p-12"
            >
              <span className="text-4xl sm:text-5xl md:text-6xl mb-4 sm:mb-6 block opacity-50">📜</span>
              <h2 className="font-display text-xl sm:text-2xl tracking-wider mb-3 sm:mb-4">Not Yet Eligible</h2>
              <p className="text-muted-foreground text-sm sm:text-base mb-4 sm:mb-6">
                Complete the 3-day ritual to unlock the ability to mint your NFT.
              </p>
              <Button asChild variant="outline" className="font-display tracking-wider w-full sm:w-auto">
                <Link to="/ritual">Enter The Chamber</Link>
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}
