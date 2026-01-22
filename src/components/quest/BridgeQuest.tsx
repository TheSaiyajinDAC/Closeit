import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { OG_NFT_LIMIT } from '@/lib/quest';

interface BridgeQuestProps {
  rewardRank?: number;
  nftType?: 'og' | 'worthless';
  nftMinted?: boolean;
  disposed?: boolean;
  onBridge: () => void;
  onMintNFT: () => void;
  onDisposeNFT: () => void;
  onReturn: () => void;
  disabled?: boolean;
  isLoading?: boolean;
}

export function BridgeQuest({
  rewardRank,
  nftType,
  nftMinted,
  disposed,
  onBridge,
  onMintNFT,
  onDisposeNFT,
  onReturn,
  disabled = false,
  isLoading = false,
}: BridgeQuestProps) {
  const isOG = rewardRank !== undefined && rewardRank <= OG_NFT_LIMIT;
  const isWorthless = nftType === 'worthless';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto scroll-card p-8 sm:p-12"
    >
      <div className="text-center mb-8">
        <motion.span
          className="text-5xl sm:text-6xl mb-4 block"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          🌉
        </motion.span>
        <h2 className="font-display text-2xl sm:text-3xl tracking-wider mb-3">
          The Bridge
        </h2>
        <p className="text-muted-foreground text-sm sm:text-base">
          Cross to TheDoorOnTheOtherSide. This is a point of no return.
        </p>
      </div>

      {/* Bridge Status */}
      {!rewardRank && (
        <div className="mb-8">
          <div className="p-6 border-2 border-border rounded mb-4">
            <h3 className="font-display text-lg tracking-wider mb-3">
              Rite of Passage
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Bridge $OOO to TheDoorOnTheOtherSide. The first {OG_NFT_LIMIT} users receive an OG NFT.
            </p>
            <Button
              onClick={onBridge}
              className="w-full font-display tracking-wider"
              disabled={disabled || isLoading}
            >
              {isLoading ? 'Processing...' : 'Bridge $OOO'}
            </Button>
          </div>
        </div>
      )}

      {/* After Bridge - OG NFT */}
      {rewardRank && isOG && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8"
        >
          <div className="p-6 border-2 border-primary/50 rounded mb-4 bg-primary/5">
            <div className="text-center mb-4">
              <span className="text-4xl mb-2 block">⭐</span>
              <h3 className="font-display text-xl tracking-wider mb-2 text-primary">
                OG NFT Unlocked
              </h3>
              <p className="text-sm text-muted-foreground">
                Rank #{rewardRank} - You are among the first {OG_NFT_LIMIT}
              </p>
            </div>
            {!nftMinted && (
              <Button
                onClick={onMintNFT}
                className="w-full font-display tracking-wider"
                disabled={disabled || isLoading}
              >
                {isLoading ? 'Minting...' : 'Mint OG NFT'}
              </Button>
            )}
            {nftMinted && (
              <div className="text-center p-4 bg-muted/20 rounded">
                <p className="text-sm text-muted-foreground">
                  OG NFT Minted Successfully
                </p>
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* After Bridge - Worthless NFT */}
      {rewardRank && isWorthless && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8"
        >
          <div className="p-6 border-2 border-border rounded mb-4">
            <div className="text-center mb-4">
              <span className="text-4xl mb-2 block opacity-50">📄</span>
              <h3 className="font-display text-xl tracking-wider mb-2 text-muted-foreground">
                Worthless NFT
              </h3>
              <p className="text-sm text-muted-foreground">
                Rank #{rewardRank} - You arrived after the first {OG_NFT_LIMIT}
              </p>
            </div>

            {!nftMinted && (
              <Button
                onClick={onMintNFT}
                variant="outline"
                className="w-full font-display tracking-wider"
                disabled={disabled || isLoading}
              >
                {isLoading ? 'Minting...' : 'Mint Worthless NFT'}
              </Button>
            )}

            {nftMinted && !disposed && (
              <div className="space-y-4">
                <div className="p-4 bg-muted/20 rounded text-center">
                  <p className="text-sm text-muted-foreground mb-2">
                    This NFT must be sent to an active wallet.
                  </p>
                  <p className="text-xs text-muted-foreground font-script italic">
                    "Want to give up and run out?"
                  </p>
                </div>
                <Button
                  onClick={onDisposeNFT}
                  variant="outline"
                  className="w-full font-display tracking-wider"
                  disabled={disabled || isLoading}
                >
                  {isLoading ? 'Processing...' : 'Dispose NFT & Return'}
                </Button>
              </div>
            )}

            {disposed && (
              <div className="space-y-4">
                <div className="p-4 bg-primary/10 border border-primary/30 rounded text-center">
                  <p className="text-sm text-primary mb-2">
                    NFT Disposed. You may return.
                  </p>
                </div>
                <Button
                  onClick={onReturn}
                  className="w-full font-display tracking-wider"
                  disabled={disabled || isLoading}
                >
                  {isLoading ? 'Processing...' : 'Return & Receive 3 Free Days'}
                </Button>
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* Warning */}
      <div className="mt-8 pt-6 border-t border-border/30">
        <p className="text-xs text-center text-muted-foreground font-script italic">
          "The bridge is a point of no return. Choose wisely."
        </p>
      </div>
    </motion.div>
  );
}
