import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout';
import { getActiveChains, Chain } from '@/lib/chains';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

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
  const [treasuryData, setTreasuryData] = useState<(Chain & { balance: number; usdValue: number })[]>([]);
  const [totalUSD, setTotalUSD] = useState(0);

  useEffect(() => {
    const data = generateTreasuryData();
    setTreasuryData(data);
    setTotalUSD(data.reduce((sum, c) => sum + c.usdValue, 0));
  }, []);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-16">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mb-12">
          <h1 className="font-display text-4xl tracking-wider text-primary mb-4">THE VAULT</h1>
          <p className="font-body text-muted-foreground">Unified treasury across all chains</p>
        </motion.div>

        {/* Total Value */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto mb-12"
        >
          <div className="scroll-card p-8 text-center">
            <p className="text-sm text-muted-foreground mb-2 uppercase tracking-wider">Total Treasury Value</p>
            <p className="text-5xl font-display text-gradient-gold mb-2">
              ${totalUSD.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-sm text-muted-foreground">Across {treasuryData.length} active chains</p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Distribution Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="scroll-card p-6"
          >
            <h3 className="font-display text-lg tracking-wider mb-6 text-center">Distribution Breakdown</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={DISTRIBUTION}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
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
                      borderRadius: '4px'
                    }}
                    formatter={(value: number) => [`${value}%`, '']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {DISTRIBUTION.map((item) => (
                <div key={item.name} className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3" style={{ backgroundColor: item.color }} />
                  <span className="text-muted-foreground">{item.name}</span>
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
            className="scroll-card p-6"
          >
            <h3 className="font-display text-lg tracking-wider mb-6 text-center">Chain Balances</h3>
            <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
              {treasuryData.sort((a, b) => b.usdValue - a.usdValue).map((chain, i) => (
                <motion.div
                  key={chain.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.05 }}
                  className="flex items-center gap-3 p-3 bg-muted/20 border border-border/30"
                >
                  <span className="text-xl">{chain.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-display">{chain.shortName}</p>
                    <p className="text-xs text-muted-foreground">{chain.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">{chain.balance.toFixed(2)} {chain.symbol}</p>
                    <p className="text-xs text-muted-foreground">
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
          className="scroll-card p-6"
        >
          <h3 className="font-display text-lg tracking-wider mb-6">Recent Payouts</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs text-muted-foreground uppercase tracking-wider">
                  <th className="pb-4">Type</th>
                  <th className="pb-4">Amount</th>
                  <th className="pb-4">Wallet</th>
                  <th className="pb-4 text-right">Time</th>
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
          className="text-center mt-12"
        >
          <p className="font-script italic text-muted-foreground">
            "All treasury movements are recorded on-chain. Transparency is sacred."
          </p>
        </motion.div>
      </div>
    </Layout>
  );
}
