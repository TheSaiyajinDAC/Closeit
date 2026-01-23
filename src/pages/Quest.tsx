import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout';
import { QuestDayCard, FioreIcon, PathChoice, TokenGate, BridgeQuest, Day8Shortcut, AlternativePath } from '@/components/quest';
import { CountdownTimer } from '@/components/ritual';
import { useWallet } from '@/hooks/useWallet';
import { useQuest } from '@/hooks/useQuest';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { requiresTribute } from '@/lib/quest';
import { DoorCloseAnimation } from '@/components/animations';

export default function Quest() {
  const { toast } = useToast();
  const { isConnected, address, signMessage, chainId } = useWallet();
  const {
    profile,
    isLoading,
    timeRemaining,
    timeUntilNextSign,
    canSignToday,
    startQuest,
    signQuestDay,
    payTribute,
    clickRoute,
    choosePath,
    payTokenGate,
    startAlternativePath,
    addCommunityTask,
    completeAlternativePath,
    communitySupportSession,
    bridgeQuest,
    mintBridgeNFT,
    disposeNFT,
    returnFromBridgeQuest,
    useShortcut,
    updateProfile,
    isTributePending,
    isTokenGatePending,
  } = useQuest(address, chainId || undefined);

  const [showDoorClose, setShowDoorClose] = useState(false);
  const [lastSignedDay, setLastSignedDay] = useState<number | null>(null);
  const [showFiore, setShowFiore] = useState(false);
  const [showPathChoice, setShowPathChoice] = useState(false);
  const [showTokenGate, setShowTokenGate] = useState(false);
  const [showBridgeQuest, setShowBridgeQuest] = useState(false);
  const [showDay8Shortcut, setShowDay8Shortcut] = useState(false);
  const [tributeModalOpen, setTributeModalOpen] = useState(false);
  const [pendingDay, setPendingDay] = useState<number | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showAlternativePath, setShowAlternativePath] = useState(false);

  const quest = profile?.currentQuest;

  // Show Fiore icon on Days 7-9
  useEffect(() => {
    if (quest && quest.currentDay >= 7 && quest.currentDay <= 9) {
      const fioreRoute = quest.hiddenRoutes.find(r => r.id === 'fiore');
      if (fioreRoute && !fioreRoute.clicked) {
        setShowFiore(true);
      }
    } else {
      setShowFiore(false);
    }
  }, [quest]);

  // Show path choice on Day 11
  useEffect(() => {
    if (quest && quest.currentDay === 11 && !quest.choice) {
      setShowPathChoice(true);
    } else {
      setShowPathChoice(false);
    }
  }, [quest]);

  // Show Day 8 shortcut
  useEffect(() => {
    if (quest && quest.currentDay === 8) {
      const day8 = quest.days.find(d => d.day === 8);
      if (day8 && !day8.shortcutUsed && day8.status === 'pending') {
        setShowDay8Shortcut(true);
      } else {
        setShowDay8Shortcut(false);
      }
    } else {
      setShowDay8Shortcut(false);
    }
  }, [quest]);

  // Show token gate after Day 11 if not paid
  useEffect(() => {
    if (quest && quest.currentDay > 11 && quest.tokenGate && !quest.tokenGate.paid) {
      // Show alternative path if user hasn't started it yet
      if (quest.tokenGate.alternativePathCompleted) {
        setShowTokenGate(false);
        setShowAlternativePath(false);
      } else if (communitySupportSession) {
        setShowTokenGate(false);
        setShowAlternativePath(true);
      } else {
        setShowTokenGate(true);
        setShowAlternativePath(false);
      }
    } else {
      setShowTokenGate(false);
      setShowAlternativePath(false);
    }
  }, [quest, communitySupportSession]);

  // Show bridge quest when ready
  useEffect(() => {
    if (quest && quest.tokenGate?.paid && quest.currentDay >= 12) {
      // Show bridge quest at appropriate day (e.g., Day 20 or when ready)
      if (quest.currentDay >= 20 || quest.bridgeQuest) {
        setShowBridgeQuest(true);
      }
    }
  }, [quest]);

  const handleStartQuest = async () => {
    const result = await startQuest();
    if (result.success) {
      toast({
        title: 'Quest Begun',
        description: 'The door opens. Your journey begins.',
      });
    } else {
      toast({
        title: 'Error',
        description: result.error || 'Failed to start quest',
        variant: 'destructive',
      });
    }
  };

  const handleSignDay = async (day: number) => {
    const dayData = quest?.days.find(d => d.day === day);
    const needsTribute = requiresTribute(day);

    if (needsTribute) {
      // For now, we'll allow signing without tribute (can be enhanced with payment flow)
      setPendingDay(day);
      setTributeModalOpen(true);
      return;
    }

    const result = await signQuestDay(signMessage, false);
    if (result.success) {
      setLastSignedDay(result.day || null);
      setShowDoorClose(true);
      toast({
        title: 'Day Completed',
        description: `Day ${result.day} completed.`,
      });
    } else if (result.error) {
      toast({
        title: 'Error',
        description: result.error,
        variant: 'destructive',
      });
    }
  };

  const handleSignWithTribute = async () => {
    if (pendingDay === null) return;

    // First pay tribute
    setIsProcessing(true);
    const tributeResult = await payTribute(pendingDay);
    if (!tributeResult.success) {
      setIsProcessing(false);
      toast({
        title: 'Payment Failed',
        description: tributeResult.error || 'Failed to process tribute payment',
        variant: 'destructive',
      });
      return;
    }

    // Then sign the day
    const result = await signQuestDay(signMessage, true);
    setIsProcessing(false);
    if (result.success) {
      setTributeModalOpen(false);
      setPendingDay(null);
      setLastSignedDay(result.day || null);
      setShowDoorClose(true);
      toast({
        title: 'Day Completed',
        description: `Day ${result.day} completed with tribute.`,
      });
    } else {
      toast({
        title: 'Error',
        description: result.error || 'Failed to complete day',
        variant: 'destructive',
      });
    }
  };

  const handleFioreClick = () => {
    const result = clickRoute('fiore');
    if (result.success) {
      setShowFiore(false);
      toast({
        title: 'Hidden Route Unlocked',
        description: 'You noticed the flower. Path accelerated.',
      });
    }
  };

  const handlePathChoice = async (choice: 'left' | 'right') => {
    const result = choosePath(choice);
    if (result.success) {
      setShowPathChoice(false);
      toast({
        title: 'Path Chosen',
        description: `You chose the ${choice} path.`,
      });
    }
  };

  const handlePayWithBorg = async () => {
    setIsProcessing(true);
    const result = await payTokenGate('borg');
    setIsProcessing(false);
    if (result.success) {
      setShowTokenGate(false);
      toast({
        title: 'Token Gate Paid',
        description: 'Payment with BORG successful. You may proceed.',
      });
    } else {
      toast({
        title: 'Payment Failed',
        description: result.error || 'Failed to process payment',
        variant: 'destructive',
      });
    }
  };

  const handlePayWithUsdc = async () => {
    setIsProcessing(true);
    const result = await payTokenGate('usdc');
    setIsProcessing(false);
    if (result.success) {
      setShowTokenGate(false);
      toast({
        title: 'Token Gate Paid',
        description: 'Payment with USDC successful. You may proceed.',
      });
    } else {
      toast({
        title: 'Payment Failed',
        description: result.error || 'Failed to process payment',
        variant: 'destructive',
      });
    }
  };

  const handleStartAlternativePath = async () => {
    setIsProcessing(true);
    const result = startAlternativePath();
    setIsProcessing(false);
    if (result.success) {
      setShowTokenGate(false);
      setShowAlternativePath(true);
      toast({
        title: 'Alternative Path Started',
        description: 'Begin completing community support tasks.',
      });
    } else {
      toast({
        title: 'Failed to Start',
        description: result.error || 'Failed to start alternative path',
        variant: 'destructive',
      });
    }
  };

  const handleAddCommunityTask = (type: 'discord' | 'twitter' | 'github' | 'content' | 'translation' | 'moderation' | 'other', title?: string, description?: string) => {
    const result = addCommunityTask(type, title, description);
    if (result.success) {
      toast({
        title: 'Task Added',
        description: 'Task added to your community support session.',
      });
    } else {
      toast({
        title: 'Failed to Add Task',
        description: result.error || 'Failed to add task',
        variant: 'destructive',
      });
    }
  };

  const handleCompleteAlternativePath = async () => {
    setIsProcessing(true);
    const result = await completeAlternativePath();
    setIsProcessing(false);
    if (result.success) {
      setShowAlternativePath(false);
      toast({
        title: 'Alternative Path Completed',
        description: 'Community support verified. You may proceed.',
      });
    } else {
      toast({
        title: 'Verification Failed',
        description: result.error || 'Failed to verify community support',
        variant: 'destructive',
      });
    }
  };

  const handleBridge = async () => {
    setIsProcessing(true);
    // Calculate reward rank (mock for now - would come from contract)
    const rewardRank = Math.floor(Math.random() * 100) + 1;
    const result = await bridgeQuest(rewardRank);
    setIsProcessing(false);
    if (result.success) {
      toast({
        title: 'Bridge Completed',
        description: result.isOG ? 'OG NFT unlocked!' : 'Bridge completed.',
      });
    } else {
      toast({
        title: 'Bridge Failed',
        description: result.error || 'Failed to complete bridge',
        variant: 'destructive',
      });
    }
  };

  const handleMintBridgeNFT = async () => {
    setIsProcessing(true);
    // Mock token ID - would come from contract
    const tokenId = `bridge-${Date.now()}`;
    const result = await mintBridgeNFT(tokenId);
    setIsProcessing(false);
    if (result.success) {
      toast({
        title: 'NFT Minted',
        description: 'Bridge NFT minted successfully.',
      });
    } else {
      toast({
        title: 'Mint Failed',
        description: result.error || 'Failed to mint NFT',
        variant: 'destructive',
      });
    }
  };

  const handleDisposeNFT = async () => {
    setIsProcessing(true);
    const result = await disposeNFT();
    setIsProcessing(false);
    if (result.success) {
      toast({
        title: 'NFT Disposed',
        description: 'Worthless NFT disposed. You may return.',
      });
    } else {
      toast({
        title: 'Disposal Failed',
        description: result.error || 'Failed to dispose NFT',
        variant: 'destructive',
      });
    }
  };

  const handleReturn = async () => {
    setIsProcessing(true);
    const result = await returnFromBridgeQuest();
    setIsProcessing(false);
    if (result.success) {
      toast({
        title: 'Returned',
        description: `You received ${result.freeDays} free days.`,
      });
    } else {
      toast({
        title: 'Return Failed',
        description: result.error || 'Failed to return',
        variant: 'destructive',
      });
    }
  };

  const handleUseShortcut = async () => {
    setIsProcessing(true);
    const result = await useShortcut();
    setIsProcessing(false);
    if (result.success) {
      setShowDay8Shortcut(false);
      toast({
        title: 'Shortcut Used',
        description: 'You skipped ahead to Day 9. Your path continues.',
      });
    } else {
      toast({
        title: 'Shortcut Failed',
        description: result.error || 'Failed to use shortcut',
        variant: 'destructive',
      });
    }
  };

  const handleDoorCloseComplete = () => {
    setShowDoorClose(false);
  };

  if (!isConnected) {
    return (
      <Layout>
        <div className="min-h-[80vh] flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center scroll-card p-6 sm:p-8 md:p-12 max-w-md w-full"
          >
            <motion.span
              className="text-4xl sm:text-5xl md:text-6xl mb-4 sm:mb-6 block"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🔒
            </motion.span>
            <h1 className="font-display text-xl sm:text-2xl md:text-3xl tracking-wider mb-3 sm:mb-4">
              Connect Wallet
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base">
              Connect your wallet to begin the quest.
            </p>
          </motion.div>
        </div>
      </Layout>
    );
  }

  // Fiore Icon
  const fioreRoute = quest?.hiddenRoutes.find(r => r.id === 'fiore');
  const fioreVisible = showFiore && quest && quest.currentDay >= 7 && quest.currentDay <= 9;
  const fioreAvailable = fioreVisible && fioreRoute && !fioreRoute.clicked;

  return (
    <Layout>
      {/* Door Close Animation */}
      <DoorCloseAnimation
        trigger={showDoorClose}
        onComplete={handleDoorCloseComplete}
        dayCompleted={lastSignedDay || 1}
        nextSignTime={null}
      />

      {/* Fiore Icon */}
      {fioreVisible && (
        <FioreIcon
          visible={fioreVisible}
          available={!!fioreAvailable}
          clicked={fioreRoute?.clicked || false}
          onClick={handleFioreClick}
        />
      )}

      {/* Path Choice Modal */}
      {showPathChoice && quest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
          <PathChoice
            onChoose={handlePathChoice}
            disabled={false}
          />
        </div>
      )}

      {/* Token Gate Modal */}
      {showTokenGate && quest && quest.tokenGate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm overflow-y-auto">
          <TokenGate
            onPayWithBorg={handlePayWithBorg}
            onPayWithUsdc={handlePayWithUsdc}
            onAlternativePath={handleStartAlternativePath}
            disabled={isProcessing || isTokenGatePending}
            isLoading={isProcessing || isTokenGatePending}
          />
        </div>
      )}

      {/* Alternative Path Modal */}
      {showAlternativePath && quest && quest.tokenGate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm overflow-y-auto">
          <AlternativePath
            session={communitySupportSession || null}
            onStart={handleStartAlternativePath}
            onAddTask={handleAddCommunityTask}
            onComplete={handleCompleteAlternativePath}
            disabled={isProcessing}
            isLoading={isProcessing}
          />
        </div>
      )}

      {/* Bridge Quest Modal */}
      {showBridgeQuest && quest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm overflow-y-auto">
          <BridgeQuest
            rewardRank={quest.bridgeQuest?.rewardRank}
            nftType={quest.bridgeQuest?.nftType}
            nftMinted={quest.bridgeQuest?.nftMinted}
            disposed={quest.bridgeQuest?.disposed}
            onBridge={handleBridge}
            onMintNFT={handleMintBridgeNFT}
            onDisposeNFT={handleDisposeNFT}
            onReturn={handleReturn}
            disabled={isProcessing}
            isLoading={isProcessing}
          />
        </div>
      )}

      {/* Day 8 Shortcut Modal */}
      {showDay8Shortcut && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm overflow-y-auto">
          <Day8Shortcut
            onUseShortcut={handleUseShortcut}
            disabled={isProcessing}
            isLoading={isProcessing}
          />
        </div>
      )}

      {/* Tribute Modal */}
      {tributeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="scroll-card p-6 sm:p-8 max-w-md w-full"
          >
            <h3 className="font-display text-xl sm:text-2xl tracking-wider mb-4">
              Tribute Required
            </h3>
            <p className="text-muted-foreground mb-6">
              Day {pendingDay} requires a $1 tribute payment to the treasury.
            </p>
            <div className="flex gap-3">
              <Button
                onClick={handleSignWithTribute}
                disabled={isProcessing || isTributePending}
                className="flex-1 font-display tracking-wider"
              >
                {isProcessing || isTributePending ? 'Processing...' : 'Pay Tribute & Sign'}
              </Button>
              <Button
                onClick={() => {
                  setTributeModalOpen(false);
                  setPendingDay(null);
                }}
                variant="outline"
                className="flex-1 font-display tracking-wider"
                disabled={isProcessing || isTributePending}
              >
                Cancel
              </Button>
            </div>
            <div className="flex gap-4">
              <Button
                onClick={handleSignWithTribute}
                className="flex-1"
              >
                Pay $1 & Continue
              </Button>
              <Button
                onClick={() => {
                  setTributeModalOpen(false);
                  setPendingDay(null);
                }}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </motion.div>
        </div>
      )}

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
            <span className="text-4xl sm:text-5xl">🚪</span>
          </motion.div>
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl tracking-wider text-primary mb-2 sm:mb-4">
            THEDOOR QUEST
          </h1>
          <p className="font-body text-sm sm:text-base text-muted-foreground">
            A 42-day journey of discipline, choice, and discovery
          </p>
        </motion.div>

        {!quest ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md mx-auto text-center scroll-card p-6 sm:p-8 md:p-12"
          >
            <motion.span
              className="text-4xl sm:text-5xl mb-4 sm:mb-6 block"
              animate={{
                filter: [
                  'drop-shadow(0 0 10px hsl(var(--primary) / 0.3))',
                  'drop-shadow(0 0 20px hsl(var(--primary) / 0.5))',
                  'drop-shadow(0 0 10px hsl(var(--primary) / 0.3))',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              🕯️
            </motion.span>
            <h2 className="font-display text-xl sm:text-2xl tracking-wider mb-3 sm:mb-4">
              Begin The Quest
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base mb-6 sm:mb-8">
              Close the door each day for 42 days. Miss a day, start over.
            </p>
            <Button
              onClick={handleStartQuest}
              size="lg"
              className="font-display tracking-wider animate-glow-pulse w-full sm:w-auto"
              disabled={isLoading}
            >
              {isLoading ? 'Loading...' : 'Start Quest'}
            </Button>
          </motion.div>
        ) : (
          <>
            {/* Current Day Indicator */}
            {quest.status === 'in_progress' && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-6 sm:mb-8"
              >
                <div className="inline-flex items-center gap-2 sm:gap-3 bg-primary/10 border border-primary/30 px-4 sm:px-6 py-2 sm:py-3">
                  <span className="text-xl sm:text-2xl">📅</span>
                  <div className="text-left">
                    <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider">
                      Current Day
                    </p>
                    <p className="font-display text-sm sm:text-lg text-primary">
                      Day {quest.currentDay} of 42
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Time Remaining */}
            {quest.status === 'in_progress' && quest.currentDay > 1 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex justify-center mb-8 sm:mb-12"
              >
                <div className="text-center scroll-card p-4 sm:p-6">
                  <p className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3 font-display tracking-wider">
                    ⏳ Time Remaining
                  </p>
                  <CountdownTimer {...timeRemaining} />
                  <p className="text-[10px] sm:text-xs text-muted-foreground mt-2 sm:mt-3 font-script italic">
                    Miss the window and the quest resets
                  </p>
                </div>
              </motion.div>
            )}

            {/* Path Choice Notice - Early Warning (Days 1-9) - Show ahead of time */}
            {quest.currentDay >= 1 && quest.currentDay < 10 && !quest.choice && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-2xl mx-auto mb-6 sm:mb-8"
              >
                <Alert className="scroll-card border-border/50 bg-muted/20">
                  <span className="text-xl sm:text-2xl mb-2 block">ℹ️</span>
                  <AlertTitle className="font-display text-sm sm:text-base tracking-wider mb-2">
                    Upcoming: Day 11 — The Choice
                  </AlertTitle>
                  <AlertDescription className="text-xs sm:text-sm space-y-2">
                    <p>
                      On <strong>Day 11</strong>, you will face a permanent choice between the <strong>Left Path</strong> (Tradition) and <strong>Right Path</strong> (Discovery). This choice becomes part of your on-chain identity.
                    </p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground font-script italic pt-1 border-t border-border/30">
                      Prepare to make your choice. Both paths continue — your decision shapes what comes next.
                    </p>
                  </AlertDescription>
                </Alert>
              </motion.div>
            )}

            {/* Path Choice Notice - Show on Day 10-11 */}
            {quest.currentDay >= 10 && quest.currentDay <= 11 && !quest.choice && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-2xl mx-auto mb-6 sm:mb-8"
              >
                <Alert className="scroll-card border-primary/30 bg-primary/5">
                  <span className="text-2xl sm:text-3xl mb-2 block">⚖️</span>
                  <AlertTitle className="font-display text-base sm:text-lg tracking-wider mb-2">
                    Day 11: The Choice Approaches
                  </AlertTitle>
                  <AlertDescription className="space-y-3 text-sm sm:text-base">
                    <p>
                      On <strong>Day 11</strong>, you will face a permanent choice that shapes your journey:
                    </p>
                    <div className="space-y-2 pt-2 border-t border-border/30">
                      <div>
                        <strong>⬅️ Left Path</strong> — The Path of Tradition
                        <p className="text-xs text-muted-foreground mt-1 font-script italic">
                          "The old ways hold wisdom" — Steady, known, predictable
                        </p>
                      </div>
                      <div>
                        <strong>➡️ Right Path</strong> — The Path of Discovery
                        <p className="text-xs text-muted-foreground mt-1 font-script italic">
                          "New paths reveal new truths" — Unknown, challenging, transformative
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground pt-2 border-t border-border/30 font-script italic">
                      Your choice is permanent and becomes part of your on-chain identity. There is no "wrong" choice — both paths continue, but your decision affects what comes next.
                    </p>
                  </AlertDescription>
                </Alert>
              </motion.div>
            )}

            {/* Token Gate Notice - Early Warning (Days 1-10) - Show ahead of time */}
            {quest.currentDay >= 1 && quest.currentDay < 11 && !quest.tokenGate?.paid && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-2xl mx-auto mb-6 sm:mb-8"
              >
                <Alert className="scroll-card border-border/50 bg-muted/20">
                  <span className="text-xl sm:text-2xl mb-2 block">💡</span>
                  <AlertTitle className="font-display text-sm sm:text-base tracking-wider mb-2">
                    Upcoming: Token Gate After Day 11
                  </AlertTitle>
                  <AlertDescription className="text-xs sm:text-sm space-y-2">
                    <p>
                      After completing Day 11, you'll need <strong>$OOO token</strong> to continue. Options: <strong>BORG</strong> (~$7), <strong>USDC</strong> (~$14 penalty), or <strong>Alternative Path</strong> (community support - free).
                    </p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground font-script italic pt-1 border-t border-border/30">
                      Time & effort can replace capital — fairness for all Saiyajin.
                    </p>
                  </AlertDescription>
                </Alert>
              </motion.div>
            )}

            {/* Token Gate Notice - Show after Day 11 */}
            {quest.currentDay >= 11 && quest.choice && !quest.tokenGate?.paid && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-2xl mx-auto mb-6 sm:mb-8"
              >
                <Alert className="scroll-card border-primary/30 bg-primary/5">
                  <span className="text-2xl sm:text-3xl mb-2 block">🔐</span>
                  <AlertTitle className="font-display text-base sm:text-lg tracking-wider mb-2">
                    Token Gate: $OOO Required
                  </AlertTitle>
                  <AlertDescription className="space-y-3 text-sm sm:text-base">
                    <p>
                      After completing Day 11 and making your path choice, you must acquire <strong>$OOO token</strong> to continue your journey.
                    </p>
                    <div className="space-y-2 pt-2 border-t border-border/30">
                      <div>
                        <strong>Option 1: Pay with BORG</strong> (~$7) ⭐
                        <p className="text-xs text-muted-foreground mt-1">
                          Recommended — Ecosystem-aligned payment with preferred pricing
                        </p>
                      </div>
                      <div>
                        <strong>Option 2: Pay with USDC</strong> (~$14) ⚠️
                        <p className="text-xs text-muted-foreground mt-1">
                          2x Penalty — Convenience option penalized for not using ecosystem token
                        </p>
                      </div>
                      <div>
                        <strong>Option 3: Alternative Path</strong> 🆓
                        <p className="text-xs text-muted-foreground mt-1 font-script italic">
                          No money? Complete 1 full day of community support — prove you are a Saiyajin. Time & effort can replace capital.
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground pt-2 border-t border-border/30">
                      The token gate rewards ecosystem alignment while maintaining fairness for those without capital.
                    </p>
                  </AlertDescription>
                </Alert>
              </motion.div>
            )}

            {/* Quest Progress - Show first 11 days prominently */}
            <div className="mb-8 sm:mb-12">
              <h3 className="font-display text-lg sm:text-xl tracking-wider mb-4 sm:mb-6 text-center">
                The Visible Path (Days 1-11)
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 max-w-6xl mx-auto">
                {quest.days
                  .filter(d => d.day <= 11)
                  .map((day) => (
                    <QuestDayCard
                      key={day.day}
                      day={day.day}
                      status={day.status}
                      type={day.type}
                      action={day.action}
                      signature={day.signature}
                      signedAt={day.signedAt}
                      isCurrentDay={quest.currentDay === day.day}
                      canSign={canSignToday && quest.currentDay === day.day}
                      timeUntilSign={timeUntilNextSign}
                      requiresTribute={requiresTribute(day.day)}
                      tributePaid={day.tributePaid || false}
                      onSign={() => handleSignDay(day.day)}
                    />
                  ))}
              </div>
              
              {/* Day 8 Shortcut - Prominent Display */}
              {showDay8Shortcut && quest.currentDay === 8 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 max-w-md mx-auto"
                >
                  <Day8Shortcut
                    onUseShortcut={handleUseShortcut}
                    disabled={isProcessing}
                    isLoading={isProcessing}
                  />
                </motion.div>
              )}
            </div>

            {/* Days 12-42 (Collapsed view) */}
            {quest.currentDay > 11 && (
              <div className="mb-8">
                <h3 className="font-display text-lg sm:text-xl tracking-wider mb-4 sm:mb-6 text-center">
                  Beyond The Gate (Days 12-42)
                </h3>
                <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2 sm:gap-3 max-w-6xl mx-auto">
                  {quest.days
                    .filter(d => d.day > 11)
                    .map((day) => (
                      <QuestDayCard
                        key={day.day}
                        day={day.day}
                        status={day.status}
                        type={day.type}
                        action={day.action}
                        signature={day.signature}
                        signedAt={day.signedAt}
                        isCurrentDay={quest.currentDay === day.day}
                        canSign={canSignToday && quest.currentDay === day.day}
                        timeUntilSign={timeUntilNextSign}
                        requiresTribute={requiresTribute(day.day)}
                        tributePaid={day.tributePaid || false}
                        onSign={() => handleSignDay(day.day)}
                      />
                    ))}
                </div>
              </div>
            )}

            {/* Quest Complete */}
            {quest.status === 'completed' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <div className="scroll-card p-6 sm:p-8 max-w-md mx-auto animate-glow-pulse">
                  <motion.span
                    className="text-4xl sm:text-5xl mb-3 sm:mb-4 block"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                  >
                    🎉
                  </motion.span>
                  <h3 className="font-display text-lg sm:text-xl tracking-wider mb-2 text-gradient-gold">
                    Quest Complete
                  </h3>
                  <p className="text-muted-foreground text-sm sm:text-base mb-4 sm:mb-6">
                    You have completed all 42 days. Your journey is complete.
                  </p>
                </div>
              </motion.div>
            )}

            {/* Quest Failed */}
            {quest.status === 'failed' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center"
              >
                <div className="scroll-card p-6 sm:p-8 max-w-md mx-auto border-destructive/30">
                  <span className="text-4xl sm:text-5xl mb-3 sm:mb-4 block opacity-50">
                    🚪
                  </span>
                  <h3 className="font-display text-lg sm:text-xl tracking-wider mb-2 text-destructive">
                    Quest Failed
                  </h3>
                  <p className="text-muted-foreground text-sm sm:text-base mb-4 sm:mb-6">
                    You missed the window. The door remains open. Start again.
                  </p>
                  <Button
                    onClick={handleStartQuest}
                    className="font-display tracking-wider w-full sm:w-auto"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Loading...' : 'Start New Quest'}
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
