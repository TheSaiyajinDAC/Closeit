import { motion } from 'framer-motion';
import { Layout } from '@/components/layout';
import { Leaderboard } from '@/components/ritual';
import { useWallet } from '@/hooks/useWallet';

export default function LeaderboardPage() {
  const { address } = useWallet();

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 sm:py-12 md:py-16">
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          className="text-center mb-8 sm:mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="inline-block mb-3 sm:mb-4"
          >
            <span className="text-4xl sm:text-5xl">🏆</span>
          </motion.div>
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl tracking-wider text-primary mb-2 sm:mb-4">
            THE DEVOTED
          </h1>
          <p className="font-body text-sm sm:text-base text-muted-foreground max-w-md mx-auto">
            Those who close the door most faithfully rise to the top
          </p>
        </motion.div>

        {/* Leaderboard Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-8"
        >
          {['All Time', 'This Week', 'This Month'].map((filter, i) => (
            <button
              key={filter}
              className={`px-4 py-2 text-xs sm:text-sm font-display tracking-wider transition-all ${
                i === 0 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-muted/30 text-muted-foreground hover:bg-muted/50'
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Leaderboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-4xl mx-auto scroll-card p-4 sm:p-6"
        >
          <Leaderboard currentUserAddress={address || undefined} limit={10} />
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-8 sm:mt-12"
        >
          <p className="font-script text-sm italic text-muted-foreground">
            "Consistency breeds devotion. Devotion earns rewards."
          </p>
        </motion.div>
      </div>
    </Layout>
  );
}
