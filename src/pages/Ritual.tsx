import { motion } from 'framer-motion';
import { Layout } from '@/components/layout';
import { RitualDayCard, CountdownTimer } from '@/components/ritual';
import { useWallet } from '@/hooks/useWallet';
import { useRitual } from '@/hooks/useRitual';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export default function Ritual() {
  const { isConnected, address, signMessage } = useWallet();
  const { profile, timeRemaining, startRitual, signRitualDay, canMint } = useRitual(address);

  const handleSign = async () => {
    const result = await signRitualDay(signMessage);
    if (result.success) {
      console.log('Day signed:', result.day);
    }
  };

  if (!isConnected) {
    return (
      <Layout>
        <div className="min-h-[80vh] flex items-center justify-center">
          <div className="text-center">
            <span className="text-6xl mb-6 block">🔒</span>
            <h1 className="font-display text-3xl tracking-wider mb-4">Connect Your Wallet</h1>
            <p className="text-muted-foreground mb-6">You must connect a wallet to enter The Chamber</p>
          </div>
        </div>
      </Layout>
    );
  }

  const attempt = profile?.currentAttempt;

  return (
    <Layout>
      <div className="container mx-auto px-4 py-16">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mb-12">
          <h1 className="font-display text-4xl tracking-wider text-primary mb-4">THE CHAMBER</h1>
          <p className="font-body text-muted-foreground">Your ritual progress awaits</p>
        </motion.div>

        {!attempt ? (
          <div className="max-w-md mx-auto text-center scroll-card p-12">
            <span className="text-5xl mb-6 block">🕯️</span>
            <h2 className="font-display text-2xl tracking-wider mb-4">Begin Your Ritual</h2>
            <p className="text-muted-foreground mb-8">
              The three-day journey begins with a single commitment. Are you ready?
            </p>
            <Button onClick={startRitual} size="lg" className="font-display tracking-wider">
              Start Ritual
            </Button>
          </div>
        ) : (
          <>
            {attempt.status === 'in_progress' && attempt.currentDay > 1 && (
              <div className="flex justify-center mb-12">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-3 font-display tracking-wider">
                    TIME REMAINING FOR DAY {attempt.currentDay}
                  </p>
                  <CountdownTimer {...timeRemaining} />
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
              {attempt.days.map((day) => (
                <RitualDayCard
                  key={day.day}
                  day={day.day}
                  status={day.status}
                  signature={day.signature}
                  signedAt={day.signedAt}
                  isCurrentDay={attempt.currentDay === day.day}
                  onSign={handleSign}
                />
              ))}
            </div>

            {canMint && (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
                <div className="scroll-card p-8 max-w-md mx-auto animate-glow-pulse">
                  <span className="text-4xl mb-4 block">🎉</span>
                  <h3 className="font-display text-xl tracking-wider mb-2">Ritual Complete!</h3>
                  <p className="text-muted-foreground mb-6">You are now eligible to mint your Ritual NFT</p>
                  <Button asChild size="lg" className="font-display tracking-wider">
                    <Link to="/mint">Proceed to The Seal</Link>
                  </Button>
                </div>
              </motion.div>
            )}
          </>
        )}
      </div>
    </Layout>
  );
}
