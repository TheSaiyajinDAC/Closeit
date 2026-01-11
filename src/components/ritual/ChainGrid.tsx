import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ChainGridProps {
  selectedChain?: string;
  onSelectChain?: (chainId: string) => void;
  chains: Array<{
    id: string;
    name: string;
    shortName: string;
    icon: string;
    isActive: boolean;
  }>;
}

export function ChainGrid({ selectedChain, onSelectChain, chains }: ChainGridProps) {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
      {chains.map((chain, index) => (
        <motion.button
          key={chain.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
          onClick={() => chain.isActive && onSelectChain?.(chain.id)}
          disabled={!chain.isActive}
          className={cn(
            'scroll-card p-4 flex flex-col items-center gap-2 transition-all duration-200',
            chain.isActive && 'cursor-pointer hover-glow',
            !chain.isActive && 'opacity-40 cursor-not-allowed',
            selectedChain === chain.id && 'ring-2 ring-primary bg-primary/10'
          )}
        >
          <span className="text-2xl">{chain.icon}</span>
          <span className="font-display text-xs tracking-wider text-center">
            {chain.shortName}
          </span>
          {!chain.isActive && (
            <span className="text-[9px] text-muted-foreground uppercase tracking-wider">
              Closed
            </span>
          )}
        </motion.button>
      ))}
    </div>
  );
}
