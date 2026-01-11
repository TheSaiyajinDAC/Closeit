import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layout } from '@/components/layout';
import { useWallet } from '@/hooks/useWallet';
import { useRitual } from '@/hooks/useRitual';
import { useReferral } from '@/hooks/useReferral';
import { useAchievements } from '@/hooks/useAchievements';
import { useBurnRitualNFT } from '@/lib/blockchain';
import { useI18n } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Link } from 'react-router-dom';
import { AlertTriangle, Flame, Loader2, Star } from 'lucide-react';
import { Confetti } from '@/components/animations';
import { RoleBadge } from '@/components/ritual';
import { useToast } from '@/hooks/use-toast';

const USE_BLOCKCHAIN = import.meta.env.VITE_USE_BLOCKCHAIN === 'true';

export default function Burn() {
  const { toast } = useToast();
  const { isConnected, address, chain, chainId } = useWallet();
  const { profile, burnNFTAndClaim, updateProfile } = useRitual(address, chainId || undefined);
  const { referralCount } = useReferral(address);
  const { t } = useI18n();
  const [selectedNFT, setSelectedNFT] = useState<string | null>(null);
  const [confirmText, setConfirmText] = useState('');
  const [step, setStep] = useState<'select' | 'confirm' | 'burning' | 'success'>('select');
  const [rewardAmount, setRewardAmount] = useState(0);
  const [upgradedToOG, setUpgradedToOG] = useState(false);
  const [burnTxHash, setBurnTxHash] = useState<string | null>(null);

  // Enable achievement notifications
  useAchievements({ profile, referralCount, enabled: isConnected });

  const burnableNFTs = profile?.nfts.filter(n => n.type === 'ritual' && !n.burnedAt && n.status !== 'burned') || [];
  const selectedNFTData = burnableNFTs.find(n => n.id === selectedNFT);
  const expectedReward = selectedNFTData?.isOG ? 1000 : 500;

  // Use blockchain hook for burning
  const { burnNFT: burnNFTOnChain, hash, isPending, isSuccess, error: burnError } = useBurnRitualNFT(
    chainId || '',
    selectedNFTData?.tokenId || '0'
  );

  // Watch for successful burn
  useEffect(() => {
    if (isSuccess && hash && selectedNFT) {
      setBurnTxHash(hash);
      setStep('success');
      
      // Update profile with burn result
      if (profile && selectedNFTData && updateProfile) {
        const rewardAmount = selectedNFTData.isOG ? 1000 : 500;
        const shouldUpgradeToOG = profile.role === 'visitor' || profile.role === 'participant';
        
        updateProfile({
          nfts: profile.nfts.map(n => 
            n.id === selectedNFT 
              ? { ...n, burnedAt: new Date().toISOString(), burnTxHash: hash }
              : n
          ),
          totalRewardsClaimed: profile.totalRewardsClaimed + rewardAmount,
          role: shouldUpgradeToOG ? 'og' : profile.role,
        });
        
        setRewardAmount(rewardAmount);
        setUpgradedToOG(shouldUpgradeToOG);
      }

      toast({
        title: t('burn.success'),
        description: `You received ${expectedReward} $RITUAL`,
      });
    }
    if (burnError) {
      toast({
        title: t('common.error'),
        description: burnError,
        variant: 'destructive',
      });
      setStep('confirm');
    }
  }, [isSuccess, hash, burnError, selectedNFT, profile, selectedNFTData, updateProfile, expectedReward, toast, t]);

  const handleBurn = async () => {
    if (!selectedNFT || confirmText !== 'RELEASE') return;
    if (!selectedNFTData) return;
    
    setStep('burning');
    
    // If using blockchain, burn on-chain
    if (USE_BLOCKCHAIN && chainId && selectedNFTData.tokenId) {
      await burnNFTOnChain();
    } else {
      // Fallback to local burn
      await new Promise(resolve => setTimeout(resolve, 2000));
      const result = await burnNFTAndClaim(selectedNFT);
      if (result.success) {
        setRewardAmount(result.rewardAmount || 0);
        setUpgradedToOG(result.upgradedToOG || false);
        setBurnTxHash(result.txHash || null);
        setStep('success');
      } else {
        setStep('confirm');
      }
    }
  };

  if (!isConnected) {
    return (
      <Layout>
        <div className="min-h-[80vh] flex items-center justify-center px-4">
          <div className="text-center scroll-card p-6 sm:p-8 md:p-12 max-w-md w-full">
            <span className="text-4xl sm:text-5xl md:text-6xl mb-4 sm:mb-6 block">🔒</span>
            <h1 className="font-display text-xl sm:text-2xl md:text-3xl tracking-wider mb-3 sm:mb-4">{t('common.connect_wallet')}</h1>
            <p className="text-muted-foreground text-sm sm:text-base">You must connect a wallet to access The Release</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 sm:py-12 md:py-16">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mb-8 sm:mb-12">
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl tracking-wider text-primary mb-2 sm:mb-4">{t('burn.title')}</h1>
          <p className="font-body text-sm sm:text-base text-muted-foreground">{t('burn.description')}</p>
        </motion.div>

        <AnimatePresence mode="wait">
          {step === 'success' ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-lg mx-auto text-center"
            >
              <Confetti isActive={true} />
              <div className="scroll-card p-6 sm:p-8 md:p-12 relative overflow-hidden">
                {/* Celebration particles */}
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 0, x: 0 }}
                    animate={{ 
                      opacity: [0, 1, 0],
                      y: -200 - Math.random() * 100,
                      x: (Math.random() - 0.5) * 200
                    }}
                    transition={{ duration: 2, delay: i * 0.1 }}
                    className="absolute bottom-0 left-1/2 text-lg sm:text-2xl"
                    style={{ left: `${30 + Math.random() * 40}%` }}
                  >
                    {['✨', '🔥', '💫', '⭐'][Math.floor(Math.random() * 4)]}
                  </motion.div>
                ))}

                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', delay: 0.3 }}
                >
                  <span className="text-5xl sm:text-6xl md:text-7xl mb-4 sm:mb-6 block">🔥</span>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <h2 className="font-display text-xl sm:text-2xl tracking-wider mb-2 text-primary">{t('burn.success')}</h2>
                  <p className="text-muted-foreground text-sm sm:text-base mb-4 sm:mb-6">The ritual is complete. Your rewards await.</p>
                  
                  {/* OG Status Upgrade Notice */}
                  {upgradedToOG && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.7 }}
                      className="bg-primary/20 border border-primary/50 p-4 mb-4 sm:mb-6"
                    >
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <Star className="w-5 h-5 text-primary" />
                        <span className="font-display text-lg text-primary">{t('burn.og_unlocked')}</span>
                        <Star className="w-5 h-5 text-primary" />
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">You are now an Original Guardian</p>
                      <RoleBadge role="og" size="lg" />
                    </motion.div>
                  )}
                  
                  <div className="bg-primary/10 border border-primary/30 p-4 sm:p-6 mb-4 sm:mb-6">
                    <p className="text-xs sm:text-sm text-muted-foreground mb-2">{t('burn.rewards_claimed')}</p>
                    <p className="text-3xl sm:text-4xl font-display text-primary">{rewardAmount.toLocaleString()}</p>
                    <p className="text-xs sm:text-sm text-primary">$RITUAL</p>
                  </div>
                  
                  {burnTxHash && (
                    <div className="bg-muted/30 p-3 sm:p-4 mb-4 sm:mb-6 border border-border/50">
                      <p className="text-xs text-muted-foreground mb-1">Transaction Hash</p>
                      <p className="font-mono text-[10px] sm:text-xs truncate">{burnTxHash}</p>
                    </div>
                  )}

                  <Button asChild className="font-display tracking-wider w-full sm:w-auto">
                    <Link to="/profile">{t('nav.profile')}</Link>
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          ) : step === 'burning' ? (
            <motion.div
              key="burning"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-md mx-auto text-center scroll-card p-6 sm:p-8 md:p-12"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1], opacity: [1, 0.8, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Flame className="w-16 h-16 sm:w-20 sm:h-20 mx-auto text-destructive mb-4 sm:mb-6" />
              </motion.div>
              <h2 className="font-display text-lg sm:text-xl tracking-wider mb-3 sm:mb-4">Releasing...</h2>
              <p className="text-muted-foreground text-xs sm:text-sm mb-4">The flames consume the seal...</p>
              {hash && (
                <div className="bg-muted/30 p-3 border border-border/50">
                  <p className="text-xs text-muted-foreground mb-1">Transaction Hash</p>
                  <p className="font-mono text-[10px] truncate">{hash}</p>
                </div>
              )}
            </motion.div>
          ) : step === 'confirm' && selectedNFTData ? (
            <motion.div
              key="confirm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-md mx-auto"
            >
              <div className="scroll-card p-4 sm:p-6 md:p-8 border-destructive/30">
                <div className="flex items-center gap-2 sm:gap-3 text-destructive mb-4 sm:mb-6">
                  <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6" />
                  <h3 className="font-display text-base sm:text-lg tracking-wider">{t('burn.confirm_burn')}</h3>
                </div>

                <p className="text-muted-foreground text-xs sm:text-sm mb-4 sm:mb-6">
                  This action is <strong className="text-foreground">irreversible</strong>. 
                  Your Ritual NFT will be permanently destroyed.
                </p>

                {/* OG Status Preview */}
                {(profile?.role === 'visitor' || profile?.role === 'participant') && (
                  <div className="bg-primary/10 border border-primary/30 p-3 mb-4 text-center">
                    <p className="text-xs text-muted-foreground mb-1">Burning unlocks</p>
                    <div className="flex items-center justify-center gap-2">
                      <Star className="w-4 h-4 text-primary" />
                      <span className="font-display text-primary">OG Status</span>
                      <Star className="w-4 h-4 text-primary" />
                    </div>
                  </div>
                )}

                <div className="bg-muted/30 p-3 sm:p-4 border border-border/50 mb-4 sm:mb-6">
                  <div className="flex justify-between text-xs sm:text-sm mb-2">
                    <span className="text-muted-foreground">NFT ID</span>
                    <span className="font-mono text-[10px] sm:text-xs">{selectedNFTData.tokenId}</span>
                  </div>
                  <div className="flex justify-between text-xs sm:text-sm mb-2">
                    <span className="text-muted-foreground">Status</span>
                    <span>{selectedNFTData.isOG ? '⭐ OG' : 'Standard'}</span>
                  </div>
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-muted-foreground">Expected Reward</span>
                    <span className="text-primary font-display">{expectedReward} $RITUAL</span>
                  </div>
                </div>

                <div className="mb-4 sm:mb-6">
                  <label className="text-xs sm:text-sm text-muted-foreground block mb-2">
                    {t('burn.type_release')}
                  </label>
                  <Input
                    value={confirmText}
                    onChange={(e) => setConfirmText(e.target.value)}
                    placeholder="RELEASE"
                    className="text-center font-display tracking-widest text-sm"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  <Button 
                    variant="outline" 
                    onClick={() => { setStep('select'); setConfirmText(''); }}
                    className="flex-1"
                  >
                    {t('common.cancel')}
                  </Button>
                  <Button 
                    variant="destructive"
                    onClick={handleBurn}
                    disabled={confirmText !== 'RELEASE' || isPending}
                    className="flex-1 font-display tracking-wider"
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                        Burning...
                      </>
                    ) : (
                      <>
                        <Flame className="w-4 h-4 mr-2" />
                        {t('burn.burn_nft')}
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </motion.div>
          ) : burnableNFTs.length > 0 ? (
            <motion.div
              key="select"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-2xl mx-auto"
            >
              <div className="grid gap-3 sm:gap-4 mb-6 sm:mb-8">
                {burnableNFTs.map((nft) => (
                  <motion.div
                    key={nft.id}
                    whileHover={{ scale: 1.01 }}
                    onClick={() => setSelectedNFT(nft.id)}
                    className={`scroll-card p-4 sm:p-6 cursor-pointer transition-all ${
                      selectedNFT === nft.id 
                        ? 'ring-2 ring-primary bg-primary/5' 
                        : 'hover:bg-muted/20'
                    }`}
                  >
                    <div className="flex items-center gap-3 sm:gap-6">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 bg-muted/30 border border-border/50 flex items-center justify-center flex-shrink-0">
                        <span className="text-xl sm:text-2xl">📜</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-display tracking-wider text-sm sm:text-base">Ritual NFT</span>
                          {nft.isOG && (
                            <span className="bg-primary/20 text-primary text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 font-display">OG</span>
                          )}
                        </div>
                        <p className="text-[10px] sm:text-xs text-muted-foreground font-mono">#{nft.tokenId}</p>
                        <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">
                          Minted: {new Date(nft.mintedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-xs sm:text-sm text-muted-foreground">Reward</p>
                        <p className="font-display text-primary text-sm sm:text-base">{nft.isOG ? '1,000' : '500'}</p>
                        <p className="text-[10px] sm:text-xs text-muted-foreground">$RITUAL</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="text-center">
                <Button
                  onClick={() => selectedNFT && setStep('confirm')}
                  disabled={!selectedNFT}
                  size="lg"
                  className="font-display tracking-wider w-full sm:w-auto"
                >
                  Proceed to Burn
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-md mx-auto text-center scroll-card p-6 sm:p-8 md:p-12"
            >
              <span className="text-4xl sm:text-5xl md:text-6xl mb-4 sm:mb-6 block opacity-50">🔥</span>
              <h2 className="font-display text-xl sm:text-2xl tracking-wider mb-3 sm:mb-4">{t('burn.no_nfts')}</h2>
              <p className="text-muted-foreground text-sm sm:text-base mb-4 sm:mb-6">
                {t('burn.complete_first')}
              </p>
              <Button asChild variant="outline" className="font-display tracking-wider w-full sm:w-auto">
                <Link to="/ritual">{t('nav.ritual')}</Link>
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}
