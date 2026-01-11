import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout';
import { ChainGrid } from '@/components/ritual';
import { SUPPORTED_CHAINS } from '@/lib/chains';
import { Button } from '@/components/ui/button';

export default function Landing() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="min-h-[90vh] flex items-center justify-center relative overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="text-6xl mb-6 block animate-float">🚪</span>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl tracking-wider mb-4 text-gradient-gold">
              PRIMUM TEMPUS
            </h1>
            <p className="font-script text-xl md:text-2xl italic text-muted-foreground mb-8">
              Close The Door
            </p>
            <div className="sacred-divider max-w-md mx-auto">
              <span className="text-primary">✦</span>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="font-body text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            A ceremonial ritual economy spanning eleven chains. 
            Commit to the three-day ritual, sign your oath each day, 
            and earn your place among the initiated.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button asChild size="lg" className="font-display tracking-wider text-lg px-8 hover-glow">
              <Link to="/ritual">Begin Your Ritual</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="font-display tracking-wider">
              <Link to="/treasury">View The Vault</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* The Three Days */}
      <section className="py-24 bg-card/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl tracking-wider text-primary mb-4">
              THE THREE-DAY RITUAL
            </h2>
            <p className="font-body text-muted-foreground max-w-xl mx-auto">
              Each day you must return within 24 hours to sign your commitment. 
              Miss a window, and you must begin anew.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { day: 1, title: 'The First Oath', desc: 'Connect your wallet and sign your first commitment to the ritual.' },
              { day: 2, title: 'The Continuation', desc: 'Return within 24 hours to prove your dedication persists.' },
              { day: 3, title: 'The Completion', desc: 'Your final signature seals your commitment. You are now eligible to mint.' },
            ].map((item, i) => (
              <motion.div
                key={item.day}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="scroll-card p-8 text-center"
              >
                <div className="w-20 h-20 mx-auto mb-6 border-2 border-primary/50 rounded-full flex items-center justify-center">
                  <span className="font-display text-3xl text-primary">{item.day}</span>
                </div>
                <h3 className="font-display text-xl tracking-wider mb-3">{item.title}</h3>
                <p className="font-body text-muted-foreground text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Chains */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl tracking-wider text-primary mb-4">
              ELEVEN CHAINS, ONE RITUAL
            </h2>
            <p className="font-body text-muted-foreground">
              Choose your chain. The door opens on all paths.
            </p>
          </motion.div>
          <div className="max-w-3xl mx-auto">
            <ChainGrid chains={SUPPORTED_CHAINS} />
          </div>
        </div>
      </section>
    </Layout>
  );
}
