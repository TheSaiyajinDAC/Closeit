import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout';
import { getActiveChains, Chain } from '@/lib/chains';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useI18n } from '@/lib/i18n';

// Mock treasury data
const generateTreasuryData = () => {
  const chains = getActiveChains();
  return chains.map(chain => ({
    ...chain,
    balance: Math.random() * 100 + 10,
    usdValue: Math.random() * 50000 + 5000,
  }));
};

const DISTRIBUTION = [
  { name: 'Reward Pool', value: 60, color: 'hsl(43, 65%, 55%)' },
  { name: 'Development', value: 20, color: 'hsl(30, 45%, 35%)' },
  { name: 'Co-Founder Share', value: 15, color: 'hsl(18, 60%, 35%)' },
  { name: 'Operations', value: 5, color: 'hsl(35, 25%, 40%)' },
];

const RECENT_PAYOUTS = [
  { id: 1, type: 'Ritual Burn', amount: 500, token: '$RITUAL', wallet: '0x1234...5678', time: '2 hours ago' },
  { id: 2, type: 'OG Burn', amount: 1000, token: '$RITUAL', wallet: '0xabcd...efgh', time: '5 hours ago' },
  { id: 3, type: 'Ritual Burn', amount: 500, token: '$RITUAL', wallet: '0x9876...5432', time: '8 hours ago' },
  { id: 4, type: 'Co-Founder Reward', amount: 2500, token: '$RITUAL', wallet: '0xfedc...ba98', time: '1 day ago' },
];

export default function Treasury() {
  const { t } = useI18n();
  const [treasuryData, setTreasuryData] = useState<(Chain & { balance: number; usdValue: number })[]>([]);
  const [totalUSD, setTotalUSD] = useState(0);

  useEffect(() => {
    const data = generateTreasuryData();
    setTreasuryData(data);
    setTotalUSD(data.reduce((sum, c) => sum + c.usdValue, 0));
  }, []);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 sm:py-12 md:py-16">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mb-8 sm:mb-12">
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl tracking-wider text-primary mb-2 sm:mb-4">{t('treasury.title')}</h1>
          <p className="font-body text-sm sm:text-base text-muted-foreground">{t('treasury.subtitle')}</p>
        </motion.div>

        {/* Total Value */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto mb-8 sm:mb-12"
        >
          <div className="scroll-card p-4 sm:p-6 md:p-8 text-center">
            <p className="text-xs sm:text-sm text-muted-foreground mb-1 sm:mb-2 uppercase tracking-wider">{t('treasury.total_value')}</p>
            <p className="text-3xl sm:text-4xl md:text-5xl font-display text-gradient-gold mb-1 sm:mb-2">
              ${totalUSD.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground">{t('treasury.across_chains').replace('{count}', treasuryData.length.toString())}</p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-12">
          {/* Distribution Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="scroll-card p-4 sm:p-6"
          >
            <h3 className="font-display text-base sm:text-lg tracking-wider mb-4 sm:mb-6 text-center">{t('treasury.distribution')}</h3>
            <div className="h-48 sm:h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={DISTRIBUTION}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {DISTRIBUTION.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      background: 'hsl(35, 20%, 12%)', 
                      border: '1px solid hsl(35, 20%, 20%)',
                      borderRadius: '4px',
                      fontSize: '12px'
                    }}
                    formatter={(value: number) => [`${value}%`, '']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-3 sm:mt-4">
              {DISTRIBUTION.map((item) => (
                <div key={item.name} className="flex items-center gap-2 text-xs sm:text-sm">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 flex-shrink-0" style={{ backgroundColor: item.color }} />
                  <span className="text-muted-foreground truncate">{item.name}</span>
                  <span className="ml-auto">{item.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Chain Balances */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="scroll-card p-4 sm:p-6"
          >
            <h3 className="font-display text-base sm:text-lg tracking-wider mb-4 sm:mb-6 text-center">{t('treasury.chain_balances')}</h3>
            <div className="space-y-2 sm:space-y-3 max-h-60 sm:max-h-80 overflow-y-auto pr-2">
              {treasuryData.sort((a, b) => b.usdValue - a.usdValue).map((chain, i) => (
                <motion.div
                  key={chain.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.05 }}
                  className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-muted/20 border border-border/30"
                >
                  <span className="text-lg sm:text-xl">{chain.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm font-display truncate">{chain.shortName}</p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground truncate">{chain.name}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-xs sm:text-sm">{chain.balance.toFixed(2)} {chain.symbol}</p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground">
                      ${chain.usdValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Recent Payouts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="scroll-card p-4 sm:p-6"
        >
          <h3 className="font-display text-base sm:text-lg tracking-wider mb-4 sm:mb-6">{t('treasury.recent_payouts')}</h3>
          
          {/* Mobile: Card layout */}
          <div className="sm:hidden space-y-3">
            {RECENT_PAYOUTS.map((payout) => (
              <div key={payout.id} className="bg-muted/20 border border-border/30 p-3">
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-sm ${payout.type.includes('OG') ? 'text-primary' : ''}`}>
                    {payout.type}
                  </span>
                  <span className="text-xs text-muted-foreground">{payout.time}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-mono text-xs text-muted-foreground">{payout.wallet}</span>
                  <span className="font-display text-sm">
                    {payout.amount.toLocaleString()} <span className="text-muted-foreground text-xs">{payout.token}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop: Table layout */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs text-muted-foreground uppercase tracking-wider">
                  <th className="pb-4">{t('treasury.type')}</th>
                  <th className="pb-4">{t('treasury.amount')}</th>
                  <th className="pb-4">{t('treasury.wallet')}</th>
                  <th className="pb-4 text-right">{t('treasury.time')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/30">
                {RECENT_PAYOUTS.map((payout) => (
                  <tr key={payout.id} className="text-sm">
                    <td className="py-4">
                      <span className={payout.type.includes('OG') ? 'text-primary' : ''}>
                        {payout.type}
                      </span>
                    </td>
                    <td className="py-4 font-display">
                      {payout.amount.toLocaleString()} <span className="text-muted-foreground">{payout.token}</span>
                    </td>
                    <td className="py-4 font-mono text-xs text-muted-foreground">{payout.wallet}</td>
                    <td className="py-4 text-right text-muted-foreground">{payout.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Transparency Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-center mt-8 sm:mt-12"
        >
          <p className="font-script text-xs sm:text-sm italic text-muted-foreground">
            "{t('treasury.transparency')}"
          </p>
        </motion.div>
      </div>
    </Layout>
  );
}
