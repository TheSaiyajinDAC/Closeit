import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout';
import { RoleBadge } from '@/components/ritual';
import { useWallet } from '@/hooks/useWallet';
import { useRitual } from '@/hooks/useRitual';
import { useReferral } from '@/hooks/useReferral';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Check, Copy, Gift, Link2, Users } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Profile() {
  const { isConnected, address, formatAddress } = useWallet();
  const { profile } = useRitual(address);
  const { 
    referralCode, 
    referralLink, 
    referralCount, 
    totalEarnings, 
    pendingEarnings,
    copyReferralLink,
    claimEarnings 
  } = useReferral(address);
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const [claiming, setClaiming] = useState(false);

  const handleCopy = async () => {
    const success = await copyReferralLink();
    if (success) {
      setCopied(true);
      toast({ title: 'Copied!', description: 'Referral link copied to clipboard' });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleClaimEarnings = async () => {
    setClaiming(true);
    const result = await claimEarnings();
    if (result.success) {
      toast({ 
        title: 'Rewards Claimed!', 
        description: `You received ${result.amount} $RITUAL` 
      });
    }
    setClaiming(false);
  };

  const isOG = profile?.role === 'og' || profile?.role === 'cofounder' || profile?.role === 'team';

  if (!isConnected) {
    return (
      <Layout>
        <div className="min-h-[80vh] flex items-center justify-center">
          <div className="text-center scroll-card p-12">
            <span className="text-6xl mb-6 block">🔒</span>
            <h1 className="font-display text-3xl tracking-wider mb-4">Connect Your Wallet</h1>
            <p className="text-muted-foreground">Connect to view your profile and referral rewards</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-16">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-3xl mx-auto">
          {/* Profile Header */}
          <div className="scroll-card p-8 text-center mb-8">
            <motion.span 
              className="text-5xl mb-4 block"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring' }}
            >
              👤
            </motion.span>
            <h1 className="font-display text-2xl tracking-wider mb-2">Your Status</h1>
            <p className="font-mono text-sm text-muted-foreground mb-4">{formatAddress(address)}</p>
            {profile && <RoleBadge role={profile.role} size="lg" />}
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Ritual Attempts', value: profile?.attempts.length || 0, icon: '🕯️' },
              { label: 'NFTs Earned', value: profile?.nfts.length || 0, icon: '📜' },
              { label: 'Referrals', value: referralCount, icon: '👥' },
              { label: 'Total Earned', value: `${(profile?.totalRewardsClaimed || 0) + totalEarnings}`, icon: '💰' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="scroll-card p-4 text-center"
              >
                <span className="text-2xl block mb-2">{stat.icon}</span>
                <p className="text-2xl font-display text-primary">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Referral Section - Only for OG+ members */}
          {isOG && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="scroll-card p-6 mb-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-lg tracking-wider">Referral Program</h2>
                  <p className="text-xs text-muted-foreground">Earn 50 $RITUAL for each successful referral</p>
                </div>
              </div>

              {/* Referral Code */}
              <div className="bg-muted/30 p-4 border border-border/50 mb-6">
                <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wider">Your Referral Code</p>
                <div className="flex items-center gap-3">
                  <code className="flex-1 font-mono text-lg text-primary">{referralCode}</code>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCopy}
                    className="gap-2"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copied' : 'Copy'}
                  </Button>
                </div>
              </div>

              {/* Referral Link */}
              <div className="mb-6">
                <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wider">Share Link</p>
                <div className="flex gap-2">
                  <Input 
                    value={referralLink} 
                    readOnly 
                    className="font-mono text-xs bg-muted/20"
                  />
                  <Button variant="outline" size="icon" onClick={handleCopy}>
                    <Link2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Referral Stats */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-3 bg-muted/20 border border-border/30">
                  <p className="text-xl font-display text-primary">{referralCount}</p>
                  <p className="text-xs text-muted-foreground">Referrals</p>
                </div>
                <div className="text-center p-3 bg-muted/20 border border-border/30">
                  <p className="text-xl font-display text-primary">{totalEarnings}</p>
                  <p className="text-xs text-muted-foreground">Total Earned</p>
                </div>
                <div className="text-center p-3 bg-primary/10 border border-primary/30">
                  <p className="text-xl font-display text-primary">{pendingEarnings}</p>
                  <p className="text-xs text-muted-foreground">Pending</p>
                </div>
              </div>

              {/* Claim Button */}
              {pendingEarnings > 0 && (
                <Button 
                  onClick={handleClaimEarnings}
                  disabled={claiming}
                  className="w-full font-display tracking-wider gap-2"
                >
                  <Gift className="w-4 h-4" />
                  Claim {pendingEarnings} $RITUAL
                </Button>
              )}
            </motion.div>
          )}

          {/* Non-OG Referral Teaser */}
          {!isOG && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="scroll-card p-6 mb-8 text-center border-dashed"
            >
              <span className="text-4xl block mb-4">🔓</span>
              <h3 className="font-display text-lg tracking-wider mb-2">Unlock Referrals</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Complete your ritual to earn OG status and unlock the referral program.
                Earn 50 $RITUAL for each person you bring into the ritual.
              </p>
              <Button asChild variant="outline" className="font-display tracking-wider">
                <a href="/ritual">Start Your Ritual</a>
              </Button>
            </motion.div>
          )}

          {/* NFT Gallery */}
          {profile?.nfts && profile.nfts.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="scroll-card p-6"
            >
              <h2 className="font-display text-lg tracking-wider mb-4">Your NFTs</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {profile.nfts.map((nft) => (
                  <div 
                    key={nft.id} 
                    className={`p-4 border text-center ${
                      nft.burnedAt 
                        ? 'border-destructive/30 opacity-50' 
                        : 'border-border/50 hover:border-primary/50'
                    } transition-colors`}
                  >
                    <span className="text-3xl block mb-2">
                      {nft.type === 'ritual' ? '📜' : nft.type === 'cofounder' ? '👑' : '🔑'}
                    </span>
                    <p className="text-sm font-display">{nft.type.charAt(0).toUpperCase() + nft.type.slice(1)}</p>
                    <p className="text-xs text-muted-foreground font-mono">#{nft.tokenId.slice(-6)}</p>
                    {nft.isOG && <span className="text-xs text-primary">⭐ OG</span>}
                    {nft.burnedAt && <span className="text-xs text-destructive block">Burned</span>}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </Layout>
  );
}
