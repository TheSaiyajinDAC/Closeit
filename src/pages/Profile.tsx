import { Layout } from '@/components/layout';
import { RoleBadge } from '@/components/ritual';
import { useWallet } from '@/hooks/useWallet';
import { useRitual } from '@/hooks/useRitual';
import { motion } from 'framer-motion';

export default function Profile() {
  const { isConnected, address, formatAddress } = useWallet();
  const { profile } = useRitual(address);

  if (!isConnected) {
    return (
      <Layout>
        <div className="min-h-[80vh] flex items-center justify-center">
          <div className="text-center">
            <span className="text-6xl mb-6 block">🔒</span>
            <h1 className="font-display text-3xl tracking-wider mb-4">Connect Your Wallet</h1>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-16">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl mx-auto">
          <div className="scroll-card p-8 text-center mb-8">
            <span className="text-5xl mb-4 block">👤</span>
            <h1 className="font-display text-2xl tracking-wider mb-2">Your Status</h1>
            <p className="font-mono text-sm text-muted-foreground mb-4">{formatAddress(address)}</p>
            {profile && <RoleBadge role={profile.role} size="lg" />}
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="scroll-card p-6 text-center">
              <p className="text-3xl font-display text-primary">{profile?.attempts.length || 0}</p>
              <p className="text-sm text-muted-foreground">Ritual Attempts</p>
            </div>
            <div className="scroll-card p-6 text-center">
              <p className="text-3xl font-display text-primary">{profile?.nfts.length || 0}</p>
              <p className="text-sm text-muted-foreground">NFTs Earned</p>
            </div>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
