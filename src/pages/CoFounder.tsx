import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layout } from '@/components/layout';
import { useWallet } from '@/hooks/useWallet';
import { Button } from '@/components/ui/button';
import { ChainGrid } from '@/components/ritual';
import { SUPPORTED_CHAINS, getActiveChains } from '@/lib/chains';
import { Check, Crown, Loader2, Shield, Sparkles, Vote } from 'lucide-react';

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

export default function CoFounder() {
  const { isConnected, chain, connect } = useWallet();
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [selectedChain, setSelectedChain] = useState<string | null>(null);
  const [step, setStep] = useState<'browse' | 'chain' | 'confirm' | 'minting' | 'success'>('browse');
  const [isMinting, setIsMinting] = useState(false);

  const tierData = TIERS.find(t => t.id === selectedTier);
  const activeChains = getActiveChains();

  const handleMint = async () => {
    setStep('minting');
    await new Promise(resolve => setTimeout(resolve, 3000));
    setStep('success');
  };

  const totalRemaining = TIERS.reduce((sum, t) => sum + t.remaining, 0);
  const totalSupply = TIERS.reduce((sum, t) => sum + t.supply, 0);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-16">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mb-12">
          <h1 className="font-display text-4xl tracking-wider text-primary mb-4">CO-FOUNDER TICKETS</h1>
          <p className="font-body text-muted-foreground mb-6">Limited governance access with treasury benefits</p>
          
          {/* Supply Ticker */}
          <div className="inline-flex items-center gap-4 bg-card border border-border/50 px-6 py-3">
            <div className="text-center">
              <p className="text-2xl font-display text-primary">{totalRemaining}</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Remaining</p>
            </div>
            <div className="w-px h-10 bg-border/50" />
            <div className="text-center">
              <p className="text-2xl font-display text-muted-foreground">{totalSupply}</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Total Supply</p>
            </div>
            <div className="w-px h-10 bg-border/50" />
            <div className="w-32 h-2 bg-muted/30 overflow-hidden">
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
              <div className="scroll-card p-12 animate-glow-pulse">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring' }}
                >
                  <Crown className="w-20 h-20 mx-auto text-primary mb-6" />
                </motion.div>
                <h2 className="font-display text-2xl tracking-wider mb-4 text-primary">
                  Welcome, Co-Founder!
                </h2>
                <p className="text-muted-foreground mb-6">
                  Your {tierData?.name} ticket has been minted. You now have governance access.
                </p>
                <Button onClick={() => setStep('browse')} className="font-display tracking-wider">
                  View Benefits
                </Button>
              </div>
            </motion.div>
          ) : step === 'minting' ? (
            <motion.div
              key="minting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-md mx-auto text-center scroll-card p-12"
            >
              <Loader2 className="w-16 h-16 mx-auto text-primary animate-spin mb-6" />
              <h2 className="font-display text-xl tracking-wider mb-4">Minting Your Ticket...</h2>
              <p className="text-muted-foreground text-sm">Securing your place in the founders' circle</p>
            </motion.div>
          ) : step === 'confirm' && tierData ? (
            <motion.div
              key="confirm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-md mx-auto"
            >
              <div className="scroll-card p-8">
                <div className="text-center mb-6">
                  <span className="text-5xl block mb-4">{tierData.icon}</span>
                  <h3 className="font-display text-xl tracking-wider">{tierData.name}</h3>
                </div>

                <div className="bg-muted/30 p-4 border border-border/50 mb-6 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Price</span>
                    <span className="font-display">{tierData.price} ETH</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Chain</span>
                    <span>{getActiveChains().find(c => c.id === selectedChain)?.name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Remaining</span>
                    <span className="text-primary">{tierData.remaining} / {tierData.supply}</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setStep('chain')} className="flex-1">
                    Back
                  </Button>
                  <Button onClick={handleMint} className="flex-1 font-display tracking-wider">
                    Confirm Mint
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
              <div className="scroll-card p-8 mb-6">
                <h3 className="font-display text-lg tracking-wider text-center mb-6">Select Your Chain</h3>
                <ChainGrid 
                  chains={SUPPORTED_CHAINS} 
                  selectedChain={selectedChain || undefined}
                  onSelectChain={(id) => setSelectedChain(id)}
                />
              </div>
              <div className="flex justify-center gap-3">
                <Button variant="outline" onClick={() => setStep('browse')}>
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
                  className="font-display tracking-wider"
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
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {TIERS.map((tier, i) => (
                  <motion.div
                    key={tier.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => setSelectedTier(tier.id)}
                    className={`scroll-card p-6 cursor-pointer transition-all relative ${
                      selectedTier === tier.id ? 'ring-2 ring-primary' : ''
                    } ${tier.featured ? 'md:-mt-4 md:mb-4' : ''}`}
                  >
                    {tier.featured && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs px-3 py-1 font-display tracking-wider">
                        MOST POPULAR
                      </div>
                    )}
                    
                    <div className="text-center mb-4">
                      <span className="text-4xl block mb-3">{tier.icon}</span>
                      <h3 className="font-display text-lg tracking-wider">{tier.name}</h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        {tier.remaining} / {tier.supply} remaining
                      </p>
                    </div>

                    <div className="text-center mb-6">
                      <span className="text-3xl font-display text-primary">{tier.price}</span>
                      <span className="text-muted-foreground ml-1">ETH</span>
                    </div>

                    <ul className="space-y-2 mb-6">
                      {tier.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-center gap-2 text-sm">
                          <Check className="w-4 h-4 text-ritual-complete flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    <Button 
                      className="w-full font-display tracking-wider"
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
              <div className="grid md:grid-cols-3 gap-6 mt-12">
                {[
                  { icon: <Shield className="w-8 h-8" />, title: 'Treasury Access', desc: 'Share in protocol revenue' },
                  { icon: <Vote className="w-8 h-8" />, title: 'Governance', desc: 'Vote on key decisions' },
                  { icon: <Sparkles className="w-8 h-8" />, title: 'Exclusive Benefits', desc: 'Early access & perks' },
                ].map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-primary mb-3 flex justify-center">{item.icon}</div>
                    <h4 className="font-display tracking-wider mb-1">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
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
