import { Layout } from '@/components/layout';
import { motion } from 'framer-motion';

export default function CoFounder() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-16 min-h-[80vh] flex items-center justify-center">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center scroll-card p-12 max-w-lg">
          <span className="text-6xl mb-6 block">👑</span>
          <h1 className="font-display text-3xl tracking-wider text-primary mb-4">CO-FOUNDER TICKETS</h1>
          <p className="text-muted-foreground">Limited governance tickets with exclusive treasury benefits. Coming soon.</p>
        </motion.div>
      </div>
    </Layout>
  );
}
