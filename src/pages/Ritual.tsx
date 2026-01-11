import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout';
import { RitualDayCard, CountdownTimer } from '@/components/ritual';
import { DoorCloseAnimation } from '@/components/animations';
import { useWallet } from '@/hooks/useWallet';
import { useRitual } from '@/hooks/useRitual';
import { useReferral } from '@/hooks/useReferral';
import { useAchievements } from '@/hooks/useAchievements';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { triggerFeedback } from '@/lib/feedback';
import { useI18n } from '@/lib/i18n';
import { useToast } from '@/hooks/use-toast';

export default function Ritual() {
  const { t } = useI18n();
  const { toast } = useToast();
  const { isConnected, address, signMessage, chainId } = useWallet();
  const { profile, timeRemaining, timeUntilNextSign, canSignToday, startRitual, signRitualDay, canMint, isLoading } = useRitual(address, chainId || undefined);
  const { referralCount } = useReferral(address);
  const [showDoorClose, setShowDoorClose] = useState(false);
  const [lastSignedDay, setLastSignedDay] = useState<number | null>(null);
  const [nextSignTime, setNextSignTime] = useState<Date | null>(null);
  const [isStarting, setIsStarting] = useState(false);

  // Enable achievement notifications
  useAchievements({ profile, referralCount, enabled: isConnected });

  const handleStartRitual = async () => {
    if (isStarting || isLoading) return;
    
    setIsStarting(true);
    const result = await startRitual();
    
    if (result.success) {
      triggerFeedback('ritual-start');
      toast({
        title: t('ritual.start'),
        description: 'The ritual has begun. Close the door each day.',
      });
    } else {
      toast({
        title: t('common.error'),
        description: result.error || 'Failed to start ritual',
        variant: 'destructive',
      });
    }
    
    setIsStarting(false);
  };

  const handleSign = async () => {
    if (!canSignToday) return;
    
    const result = await signRitualDay(signMessage);
    if (result.success) {
      triggerFeedback('ritual-sign');
      setLastSignedDay(result.day || null);
      // Set next sign time to 24 hours from now
      const next = new Date();
      next.setHours(next.getHours() + 24);
      setNextSignTime(next);
      setShowDoorClose(true);
    } else if (result.error) {
      toast({
        title: t('common.error'),
        description: result.error,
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
            <h1 className="font-display text-xl sm:text-2xl md:text-3xl tracking-wider mb-3 sm:mb-4">{t('ritual.connect_wallet')}</h1>
            <p className="text-muted-foreground text-sm sm:text-base mb-4 sm:mb-6">{t('ritual.connect_desc')}</p>
          </motion.div>
        </div>
      </Layout>
    );
  }

  const attempt = profile?.currentAttempt;

  return (
    <Layout>
      {/* Door Close Animation */}
      <DoorCloseAnimation 
        trigger={showDoorClose} 
        onComplete={handleDoorCloseComplete}
        dayCompleted={lastSignedDay || 1}
        nextSignTime={nextSignTime}
      />

      <div className="container mx-auto px-4 py-8 sm:py-12 md:py-16">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mb-8 sm:mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="inline-block mb-3 sm:mb-4"
          >
            <span className="text-4xl sm:text-5xl">🚪</span>
          </motion.div>
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl tracking-wider text-primary mb-2 sm:mb-4">{t('ritual.title').toUpperCase()}</h1>
          <p className="font-body text-sm sm:text-base text-muted-foreground">{t('ritual.progress_awaits')}</p>
        </motion.div>

        {!attempt ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md mx-auto text-center scroll-card p-6 sm:p-8 md:p-12"
          >
            <motion.span 
              className="text-4xl sm:text-5xl mb-4 sm:mb-6 block"
              animate={{ 
                filter: ['drop-shadow(0 0 10px hsl(var(--primary) / 0.3))', 'drop-shadow(0 0 20px hsl(var(--primary) / 0.5))', 'drop-shadow(0 0 10px hsl(var(--primary) / 0.3))']
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              🕯️
            </motion.span>
            <h2 className="font-display text-xl sm:text-2xl tracking-wider mb-3 sm:mb-4">{t('ritual.start')}</h2>
            <p className="text-muted-foreground text-sm sm:text-base mb-6 sm:mb-8">
              {t('ritual.begin_journey')}
            </p>
            <Button 
              onClick={handleStartRitual} 
              size="lg" 
              className="font-display tracking-wider animate-glow-pulse w-full sm:w-auto"
              disabled={isStarting || isLoading}
            >
              {isStarting ? t('common.loading') : t('ritual.start_ritual')}
            </Button>
            
            <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-border/30">
              <p className="font-script text-xs sm:text-sm italic text-muted-foreground">
                "{t('ritual.once_begun')}"
              </p>
            </div>
          </motion.div>
        ) : (
          <>
            {/* Current Day Indicator */}
            {attempt.status === 'in_progress' && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-6 sm:mb-8"
              >
                <div className="inline-flex items-center gap-2 sm:gap-3 bg-primary/10 border border-primary/30 px-4 sm:px-6 py-2 sm:py-3">
                  <span className="text-xl sm:text-2xl">📅</span>
                  <div className="text-left">
                    <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider">{t('ritual.current_day')}</p>
                    <p className="font-display text-sm sm:text-lg text-primary">{t('ritual.day')} {attempt.currentDay} {t('ritual.of')} 3</p>
                  </div>
                </div>
              </motion.div>
            )}

            {attempt.status === 'in_progress' && attempt.currentDay > 1 && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex justify-center mb-8 sm:mb-12"
              >
                <div className="text-center scroll-card p-4 sm:p-6">
                  <p className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3 font-display tracking-wider">
                    ⏳ {t('ritual.time_remaining')}
                  </p>
                  <CountdownTimer {...timeRemaining} />
                  <p className="text-[10px] sm:text-xs text-muted-foreground mt-2 sm:mt-3 font-script italic">
                    {t('ritual.miss_window')}
                  </p>
                </div>
              </motion.div>
            )}

            {/* Ritual Progress */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto mb-8 sm:mb-12">
              {attempt.days.map((day) => (
                <RitualDayCard
                  key={day.day}
                  day={day.day}
                  status={day.status}
                  signature={day.signature}
                  signedAt={day.signedAt}
                  isCurrentDay={attempt.currentDay === day.day}
                  canSign={canSignToday}
                  timeUntilSign={timeUntilNextSign}
                  onSign={handleSign}
                />
              ))}
            </div>

            {/* Connection line between days - hidden on mobile */}
            <div className="hidden md:flex justify-center items-center gap-4 -mt-8 mb-8">
              {[1, 2].map((i) => (
                <div key={i} className="flex items-center">
                  <div className={`w-24 h-0.5 ${
                    attempt.days[i - 1]?.status === 'complete' 
                      ? 'bg-ritual-complete' 
                      : 'bg-border/30'
                  }`} />
                </div>
              ))}
            </div>

            {/* Ritual Complete */}
            {canMint && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }} 
                className="text-center"
              >
                <div className="scroll-card p-6 sm:p-8 max-w-md mx-auto animate-glow-pulse relative overflow-hidden">
                  {/* Celebration particles */}
                  {[...Array(10)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute text-base sm:text-xl"
                      initial={{ opacity: 0 }}
                      animate={{ 
                        opacity: [0, 1, 0],
                        y: [0, -50],
                        x: [(Math.random() - 0.5) * 100, (Math.random() - 0.5) * 150]
                      }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity, 
                        delay: i * 0.3 
                      }}
                      style={{ left: `${20 + i * 8}%`, bottom: '20%' }}
                    >
                      {['✨', '🔒', '⭐'][i % 3]}
                    </motion.div>
                  ))}
                  
                  <motion.span 
                    className="text-4xl sm:text-5xl mb-3 sm:mb-4 block"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                  >
                    🎉
                  </motion.span>
                  <h3 className="font-display text-lg sm:text-xl tracking-wider mb-2 text-gradient-gold">
                    {t('ritual.door_closed')}
                  </h3>
                  <p className="text-muted-foreground text-sm sm:text-base mb-4 sm:mb-6">
                    {t('ritual.completed_desc')}
                  </p>
                  <Button asChild size="lg" className="font-display tracking-wider w-full sm:w-auto">
                    <Link to="/mint">{t('ritual.claim_seal')}</Link>
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Failed State */}
            {attempt.status === 'failed' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center"
              >
                <div className="scroll-card p-6 sm:p-8 max-w-md mx-auto border-destructive/30">
                  <span className="text-4xl sm:text-5xl mb-3 sm:mb-4 block opacity-50">🚪</span>
                  <h3 className="font-display text-lg sm:text-xl tracking-wider mb-2 text-destructive">
                    {t('ritual.door_remained_open')}
                  </h3>
                  <p className="text-muted-foreground text-sm sm:text-base mb-4 sm:mb-6">
                    {t('ritual.missed_window')}
                  </p>
                  <Button 
                    onClick={handleStartRitual} 
                    className="font-display tracking-wider w-full sm:w-auto"
                    disabled={isStarting || isLoading}
                  >
                    {isStarting ? t('common.loading') : t('ritual.start_new')}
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
