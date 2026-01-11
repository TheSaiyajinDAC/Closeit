import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout';
import { ChainGrid } from '@/components/ritual';
import { SacredGeometry, DoorAnimation } from '@/components/animations';
import { OnboardingModal } from '@/components/OnboardingModal';
import { SUPPORTED_CHAINS } from '@/lib/chains';
import { Button } from '@/components/ui/button';

export default function Landing() {
  const [showDoorAnimation, setShowDoorAnimation] = useState(true);
  const [doorOpened, setDoorOpened] = useState(false);
  const [contentVisible, setContentVisible] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    // Check if user has seen the animation before
    const hasSeenAnimation = sessionStorage.getItem('pt_door_opened');
    if (hasSeenAnimation) {
      setShowDoorAnimation(false);
      setDoorOpened(true);
      setContentVisible(true);
      
      // Check if first-time visitor for onboarding
      const hasCompletedOnboarding = localStorage.getItem('pt_onboarding_complete');
      if (!hasCompletedOnboarding) {
        setShowOnboarding(true);
      }
    } else {
      // Start the door opening after a brief moment
      const timer = setTimeout(() => {
        setDoorOpened(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAnimationComplete = () => {
    setShowDoorAnimation(false);
    setContentVisible(true);
    sessionStorage.setItem('pt_door_opened', 'true');
    
    // Show onboarding for first-time visitors
    const hasCompletedOnboarding = localStorage.getItem('pt_onboarding_complete');
    if (!hasCompletedOnboarding) {
      setTimeout(() => setShowOnboarding(true), 500);
    }
  };

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
    localStorage.setItem('pt_onboarding_complete', 'true');
  };

  return (
    <>
      {/* Door Opening Animation */}
      {showDoorAnimation && (
        <DoorAnimation isOpen={doorOpened} onComplete={handleAnimationComplete} />
      )}

      {/* Onboarding Modal */}
      <AnimatePresence>
        {showOnboarding && (
          <OnboardingModal isOpen={showOnboarding} onComplete={handleOnboardingComplete} />
        )}
      </AnimatePresence>

      <Layout>
        {/* Hero Section */}
        <section className="min-h-[70vh] sm:min-h-[80vh] lg:min-h-[90vh] flex items-center justify-center relative overflow-hidden pt-16 sm:pt-0">
          {/* Sacred Geometry Background */}
          <SacredGeometry />
          
          {/* Ambient glow */}
          <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent pointer-events-none" />

          <AnimatePresence>
            {contentVisible && (
              <div className="container mx-auto px-4 text-center relative z-10">
                {/* Animated Door Icon */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', duration: 1.2, delay: 0.2 }}
                  className="mb-4 sm:mb-8"
                >
                  <motion.span 
                    className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl block"
                    animate={{ 
                      y: [0, -10, 0],
                      filter: ['drop-shadow(0 0 20px hsl(var(--primary) / 0.3))', 'drop-shadow(0 0 40px hsl(var(--primary) / 0.5))', 'drop-shadow(0 0 20px hsl(var(--primary) / 0.3))']
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    🚪
                  </motion.span>
                </motion.div>

                {/* Title with staggered letter animation */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  <motion.h1 
                    className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-7xl xl:text-8xl tracking-wider mb-2 sm:mb-4"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                  >
                    <span className="text-gradient-gold">PRIMUM TEMPUS</span>
                  </motion.h1>
                  
                  <motion.p 
                    className="font-script text-lg sm:text-xl md:text-2xl lg:text-3xl italic text-muted-foreground mb-4 sm:mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.9 }}
                  >
                    Close The Door
                  </motion.p>

                  {/* Animated divider */}
                  <motion.div 
                    className="flex items-center justify-center gap-2 sm:gap-4 mb-4 sm:mb-8"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 1.1 }}
                  >
                    <div className="h-px w-12 sm:w-24 bg-gradient-to-r from-transparent to-primary/50" />
                    <motion.span 
                      className="text-primary text-sm sm:text-xl"
                      animate={{ rotate: [0, 180, 360] }}
                      transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                    >
                      ✦
                    </motion.span>
                    <div className="h-px w-12 sm:w-24 bg-gradient-to-l from-transparent to-primary/50" />
                  </motion.div>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.3 }}
                  className="font-body text-sm sm:text-base md:text-lg lg:text-xl text-foreground/80 max-w-2xl mx-auto mb-6 sm:mb-12 leading-relaxed px-4"
                >
                  A ceremonial ritual economy spanning eleven chains. 
                  Commit to the three-day ritual, sign your oath each day, 
                  and earn your place among the initiated.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.5 }}
                  className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
                >
                  <Button asChild size="lg" className="font-display tracking-wider text-sm sm:text-lg px-6 sm:px-8 hover-glow animate-glow-pulse w-full sm:w-auto">
                    <Link to="/ritual">Begin Your Ritual</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="font-display tracking-wider text-sm sm:text-base w-full sm:w-auto">
                    <Link to="/treasury">View The Vault</Link>
                  </Button>
                </motion.div>

                {/* Scroll indicator - hidden on mobile */}
                <motion.div
                  className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 hidden sm:block"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, y: [0, 10, 0] }}
                  transition={{ opacity: { delay: 2 }, y: { duration: 2, repeat: Infinity } }}
                >
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <span className="text-xs uppercase tracking-widest">Scroll</span>
                    <span>↓</span>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </section>

        {/* The Three Days */}
        <section className="py-12 sm:py-16 lg:py-24 bg-card/30 relative">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-8 sm:mb-16"
            >
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl tracking-wider text-primary mb-2 sm:mb-4">
                THE THREE-DAY RITUAL
              </h2>
              <p className="font-body text-sm sm:text-base text-muted-foreground max-w-xl mx-auto px-4">
                Each day you must return within 24 hours to sign your commitment. 
                Miss a window, and you must begin anew.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-4xl mx-auto">
              {[
                { day: 1, title: 'The First Oath', desc: 'Connect your wallet and sign your first commitment to the ritual.', icon: '🕯️' },
                { day: 2, title: 'The Continuation', desc: 'Return within 24 hours to prove your dedication persists.', icon: '⏳' },
                { day: 3, title: 'The Completion', desc: 'Your final signature seals your commitment. The door closes.', icon: '🔐' },
              ].map((item, i) => (
                <motion.div
                  key={item.day}
                  initial={{ opacity: 0, y: 40, rotateX: -15 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2, duration: 0.6 }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className="scroll-card p-4 sm:p-6 lg:p-8 text-center hover-glow cursor-default"
                >
                  <motion.div 
                    className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 mx-auto mb-4 sm:mb-6 border-2 border-primary/50 rounded-full flex items-center justify-center bg-background/50"
                    whileHover={{ scale: 1.1, borderColor: 'hsl(var(--primary))' }}
                  >
                    <span className="text-2xl sm:text-3xl">{item.icon}</span>
                  </motion.div>
                  <div className="text-xs text-primary/60 uppercase tracking-widest mb-2">Day {item.day}</div>
                  <h3 className="font-display text-base sm:text-lg lg:text-xl tracking-wider mb-2 sm:mb-3">{item.title}</h3>
                  <p className="font-body text-muted-foreground text-xs sm:text-sm">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Chains */}
        <section className="py-12 sm:py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-8 sm:mb-12"
            >
              <h2 className="font-display text-2xl sm:text-3xl tracking-wider text-primary mb-2 sm:mb-4">
                ELEVEN CHAINS, ONE RITUAL
              </h2>
              <p className="font-body text-sm sm:text-base text-muted-foreground">
                Choose your chain. The door opens on all paths.
              </p>
            </motion.div>
            <div className="max-w-3xl mx-auto">
              <ChainGrid chains={SUPPORTED_CHAINS} />
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
}
