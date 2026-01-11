import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layout } from '@/components/layout';
import { useWallet } from '@/hooks/useWallet';
import { useRitual } from '@/hooks/useRitual';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Link } from 'react-router-dom';
import { AlertTriangle, Flame, Loader2 } from 'lucide-react';

export default function Burn() {
  const { isConnected, address, chain } = useWallet();
  const { profile, burnNFTAndClaim } = useRitual(address);
  const [selectedNFT, setSelectedNFT] = useState<string | null>(null);
  const [confirmText, setConfirmText] = useState('');
  const [step, setStep] = useState<'select' | 'confirm' | 'burning' | 'success'>('select');
  const [rewardAmount, setRewardAmount] = useState(0);

  const burnableNFTs = profile?.nfts.filter(n => n.type === 'ritual' && !n.burnedAt) || [];
  const selectedNFTData = burnableNFTs.find(n => n.id === selectedNFT);
  const expectedReward = selectedNFTData?.isOG ? 1000 : 500;

  const handleBurn = async () => {
    if (!selectedNFT || confirmText !== 'RELEASE') return;
    setStep('burning');
    await new Promise(resolve => setTimeout(resolve, 3000));
    const result = await burnNFTAndClaim(selectedNFT);
    if (result.success) {
      setRewardAmount(result.rewardAmount || 0);
      setStep('success');
    }
  };

  if (!isConnected) {
    return (
      <Layout>
        <div className="min-h-[80vh] flex items-center justify-center">
          <div className="text-center scroll-card p-12">
            <span className="text-6xl mb-6 block">🔒</span>
            <h1 className="font-display text-3xl tracking-wider mb-4">Connect Your Wallet</h1>
            <p className="text-muted-foreground">You must connect a wallet to access The Release</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-16">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mb-12">
          <h1 className="font-display text-4xl tracking-wider text-primary mb-4">THE RELEASE</h1>
          <p className="font-body text-muted-foreground">Burn your NFT to claim $RITUAL rewards</p>
        </motion.div>

        <AnimatePresence mode="wait">
          {step === 'success' ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-lg mx-auto text-center"
            >
              <div className="scroll-card p-12 relative overflow-hidden">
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
                    className="absolute bottom-0 left-1/2 text-2xl"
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
                  <span className="text-7xl mb-6 block">🔥</span>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <h2 className="font-display text-2xl tracking-wider mb-2 text-primary">NFT Released!</h2>
                  <p className="text-muted-foreground mb-6">The ritual is complete. Your rewards await.</p>
                  
                  <div className="bg-primary/10 border border-primary/30 p-6 mb-6">
                    <p className="text-sm text-muted-foreground mb-2">Rewards Claimed</p>
                    <p className="text-4xl font-display text-primary">{rewardAmount.toLocaleString()}</p>
                    <p className="text-sm text-primary">$RITUAL</p>
                  </div>

                  <Button asChild className="font-display tracking-wider">
                    <Link to="/profile">View Profile</Link>
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          ) : step === 'burning' ? (
            <motion.div
              key="burning"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-md mx-auto text-center scroll-card p-12"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1], opacity: [1, 0.8, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Flame className="w-20 h-20 mx-auto text-destructive mb-6" />
              </motion.div>
              <h2 className="font-display text-xl tracking-wider mb-4">Releasing...</h2>
              <p className="text-muted-foreground text-sm">The flames consume the seal...</p>
            </motion.div>
          ) : step === 'confirm' && selectedNFTData ? (
            <motion.div
              key="confirm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-md mx-auto"
            >
              <div className="scroll-card p-8 border-destructive/30">
                <div className="flex items-center gap-3 text-destructive mb-6">
                  <AlertTriangle className="w-6 h-6" />
                  <h3 className="font-display text-lg tracking-wider">Confirm Burn</h3>
                </div>

                <p className="text-muted-foreground text-sm mb-6">
                  This action is <strong className="text-foreground">irreversible</strong>. 
                  Your Ritual NFT will be permanently destroyed.
                </p>

                <div className="bg-muted/30 p-4 border border-border/50 mb-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">NFT ID</span>
                    <span className="font-mono text-xs">{selectedNFTData.tokenId}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Status</span>
                    <span>{selectedNFTData.isOG ? '⭐ OG' : 'Standard'}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Expected Reward</span>
                    <span className="text-primary font-display">{expectedReward} $RITUAL</span>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="text-sm text-muted-foreground block mb-2">
                    Type <span className="text-foreground font-bold">RELEASE</span> to confirm
                  </label>
                  <Input
                    value={confirmText}
                    onChange={(e) => setConfirmText(e.target.value)}
                    placeholder="RELEASE"
                    className="text-center font-display tracking-widest"
                  />
                </div>

                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    onClick={() => { setStep('select'); setConfirmText(''); }}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button 
                    variant="destructive"
                    onClick={handleBurn}
                    disabled={confirmText !== 'RELEASE'}
                    className="flex-1 font-display tracking-wider"
                  >
                    <Flame className="w-4 h-4 mr-2" />
                    Burn NFT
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
              <div className="grid gap-4 mb-8">
                {burnableNFTs.map((nft) => (
                  <motion.div
                    key={nft.id}
                    whileHover={{ scale: 1.01 }}
                    onClick={() => setSelectedNFT(nft.id)}
                    className={`scroll-card p-6 cursor-pointer transition-all ${
                      selectedNFT === nft.id 
                        ? 'ring-2 ring-primary bg-primary/5' 
                        : 'hover:bg-muted/20'
                    }`}
                  >
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 bg-muted/30 border border-border/50 flex items-center justify-center">
                        <span className="text-2xl">📜</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-display tracking-wider">Ritual NFT</span>
                          {nft.isOG && (
                            <span className="bg-primary/20 text-primary text-xs px-2 py-0.5 font-display">OG</span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground font-mono">#{nft.tokenId}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Minted: {new Date(nft.mintedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Reward</p>
                        <p className="font-display text-primary">{nft.isOG ? '1,000' : '500'}</p>
                        <p className="text-xs text-muted-foreground">$RITUAL</p>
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
                  className="font-display tracking-wider"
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
              className="max-w-md mx-auto text-center scroll-card p-12"
            >
              <span className="text-6xl mb-6 block opacity-50">🔥</span>
              <h2 className="font-display text-2xl tracking-wider mb-4">No NFTs to Burn</h2>
              <p className="text-muted-foreground mb-6">
                Complete the ritual and mint your NFT first.
              </p>
              <Button asChild variant="outline" className="font-display tracking-wider">
                <Link to="/ritual">Enter The Chamber</Link>
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}
