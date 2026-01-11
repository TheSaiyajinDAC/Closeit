import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layout } from '@/components/layout';
import { useWallet } from '@/hooks/useWallet';
import { useRitual } from '@/hooks/useRitual';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Check, Loader2 } from 'lucide-react';

export default function Mint() {
  const { isConnected, address, chain } = useWallet();
  const { profile, canMint, mintNFT } = useRitual(address);
  const [isMinting, setIsMinting] = useState(false);
  const [mintSuccess, setMintSuccess] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);

  const handleMint = async () => {
    setIsMinting(true);
    // Simulate transaction delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    const result = await mintNFT();
    if (result.success) {
      setTxHash(`0x${Array(64).fill(0).map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`);
      setMintSuccess(true);
    }
    setIsMinting(false);
  };

  if (!isConnected) {
    return (
      <Layout>
        <div className="min-h-[80vh] flex items-center justify-center">
          <div className="text-center scroll-card p-12">
            <span className="text-6xl mb-6 block">🔒</span>
            <h1 className="font-display text-3xl tracking-wider mb-4">Connect Your Wallet</h1>
            <p className="text-muted-foreground">You must connect a wallet to access The Seal</p>
          </div>
        </div>
      </Layout>
    );
  }

  const completedAttempt = profile?.currentAttempt?.status === 'completed' 
    ? profile.currentAttempt 
    : profile?.attempts.find(a => a.status === 'completed' && !a.nftMinted);

  const isOG = profile?.role === 'og' || (profile?.attempts.filter(a => a.status === 'completed').length || 0) < 100;

  return (
    <Layout>
      <div className="container mx-auto px-4 py-16">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mb-12">
          <h1 className="font-display text-4xl tracking-wider text-primary mb-4">THE SEAL</h1>
          <p className="font-body text-muted-foreground">Mint your proof of ritual completion</p>
        </motion.div>

        <AnimatePresence mode="wait">
          {mintSuccess ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-lg mx-auto text-center"
            >
              <div className="scroll-card p-12 animate-glow-pulse">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', delay: 0.2 }}
                >
                  <span className="text-7xl mb-6 block">🎉</span>
                </motion.div>
                <h2 className="font-display text-2xl tracking-wider mb-4 text-primary">NFT Minted!</h2>
                <p className="text-muted-foreground mb-6">Your Ritual NFT has been sealed on {chain?.name}</p>
                
                {txHash && (
                  <div className="bg-muted/30 p-4 mb-6 border border-border/50">
                    <p className="text-xs text-muted-foreground mb-1">Transaction Hash</p>
                    <p className="font-mono text-xs truncate">{txHash}</p>
                  </div>
                )}

                <div className="flex flex-col gap-3">
                  <Button asChild className="font-display tracking-wider">
                    <Link to="/burn">Proceed to The Release</Link>
                  </Button>
                  <Button asChild variant="outline">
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
              <div className="scroll-card p-8 mb-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="aspect-square bg-muted/30 border border-border/50 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
                    <div className="text-center z-10">
                      <span className="text-6xl block mb-4">📜</span>
                      <p className="font-display text-sm tracking-wider text-primary">RITUAL PROOF</p>
                      <p className="font-script text-xs italic text-muted-foreground mt-1">#{Date.now().toString().slice(-6)}</p>
                    </div>
                    {isOG && (
                      <div className="absolute top-4 right-4 bg-primary/20 border border-primary px-2 py-1">
                        <span className="font-display text-xs text-primary tracking-wider">OG</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col justify-center">
                    <h3 className="font-display text-xl tracking-wider mb-4">Ritual Completion NFT</h3>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-ritual-complete" />
                        <span>3-Day Ritual Completed</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-ritual-complete" />
                        <span>Signature Verified On-Chain</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-ritual-complete" />
                        <span>Burnable for $RITUAL Rewards</span>
                      </div>
                      {isOG && (
                        <div className="flex items-center gap-2 text-sm text-primary">
                          <span>⭐</span>
                          <span>OG Status - 2x Rewards</span>
                        </div>
                      )}
                    </div>

                    <div className="bg-muted/30 p-4 border border-border/50 mb-6">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Chain</span>
                        <span>{chain?.icon} {chain?.name}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Est. Gas</span>
                        <span>~0.001 {chain?.symbol}</span>
                      </div>
                    </div>

                    <Button 
                      onClick={handleMint} 
                      disabled={isMinting}
                      size="lg" 
                      className="font-display tracking-wider w-full"
                    >
                      {isMinting ? (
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
              <div className="text-center text-sm text-muted-foreground">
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
              className="max-w-md mx-auto text-center scroll-card p-12"
            >
              <span className="text-6xl mb-6 block opacity-50">📜</span>
              <h2 className="font-display text-2xl tracking-wider mb-4">Not Yet Eligible</h2>
              <p className="text-muted-foreground mb-6">
                Complete the 3-day ritual to unlock the ability to mint your NFT.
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
