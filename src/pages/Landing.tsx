import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout';
import { ChainGrid } from '@/components/ritual';
import { SacredGeometry, DoorAnimation, AncientRunes } from '@/components/animations';
import { OnboardingModal } from '@/components/OnboardingModal';
import { SUPPORTED_CHAINS } from '@/lib/chains';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/lib/i18n';

export default function Landing() {
  const { t } = useI18n();
  const [showDoorAnimation, setShowDoorAnimation] = useState(true);
  const [doorOpened, setDoorOpened] = useState(false);
  const [contentVisible, setContentVisible] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [powerRippleTrigger, setPowerRippleTrigger] = useState(false);

  useEffect(() => {
    // Always show animation on page load/reload
    // Start the door opening after a brief moment
    const timer = setTimeout(() => {
      setDoorOpened(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleAnimationComplete = () => {
    setShowDoorAnimation(false);
    setContentVisible(true);
    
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
          
          {/* Ancient Runes - more dynamic */}
          <AncientRunes count={12} intensity="medium" />
          
          {/* Ambient glow - more pronounced pulse */}
          <motion.div 
            className="absolute inset-0 bg-gradient-radial from-primary/8 via-primary/3 to-transparent pointer-events-none"
            animate={{
              opacity: [0.4, 0.6, 0.4],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          
          {/* Animated light rays */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
          >
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-primary/20 to-transparent"
                style={{
                  left: `${30 + i * 20}%`,
                  transformOrigin: 'top',
                }}
                animate={{
                  rotate: [0, 5, -5, 0],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                  duration: 8 + i * 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 1.5,
                }}
              />
            ))}
          </motion.div>

          <AnimatePresence>
            {contentVisible && (
              <div className="container mx-auto px-4 text-center relative z-10">
                {/* Animated Door Icon - more dramatic */}
                <motion.div
                  initial={{ scale: 0, rotate: -180, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  transition={{ type: 'spring', duration: 1.5, delay: 0.2, bounce: 0.3 }}
                  className="mb-4 sm:mb-8 relative"
                >
                  {/* Glow effect behind door */}
                  <motion.div
                    className="absolute inset-0 -z-10 bg-primary/20 rounded-full blur-3xl"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                  <motion.span 
                    className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl block relative z-10"
                    animate={{ 
                      y: [0, -12, 0],
                      rotate: [0, 2, -2, 0],
                      filter: [
                        'drop-shadow(0 0 25px hsl(var(--primary) / 0.4))',
                        'drop-shadow(0 0 45px hsl(var(--primary) / 0.7))',
                        'drop-shadow(0 0 25px hsl(var(--primary) / 0.4))'
                      ]
                    }}
                    transition={{ 
                      duration: 5, 
                      repeat: Infinity, 
                      ease: 'easeInOut' 
                    }}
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
                    className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-7xl xl:text-8xl tracking-wider mb-2 sm:mb-4 relative"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6, ease: [0.4, 0, 0.2, 1] }}
                  >
                    <motion.span 
                      className="text-gradient-gold relative inline-block"
                      animate={{
                        textShadow: [
                          '0 0 20px hsl(var(--primary) / 0.3)',
                          '0 0 40px hsl(var(--primary) / 0.5)',
                          '0 0 20px hsl(var(--primary) / 0.3)',
                        ],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    >
                      PRIMUM TEMPUS
                    </motion.span>
                  </motion.h1>
                  
                  <motion.p 
                    className="font-script text-lg sm:text-xl md:text-2xl lg:text-3xl italic text-muted-foreground mb-4 sm:mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.9, ease: [0.4, 0, 0.2, 1] }}
                  >
                    {t('landing.subtitle')}
                  </motion.p>

                  {/* Animated divider - more dynamic */}
                  <motion.div 
                    className="flex items-center justify-center gap-2 sm:gap-4 mb-4 sm:mb-8"
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{ duration: 1, delay: 1.1 }}
                  >
                    <motion.div 
                      className="h-px w-12 sm:w-24 bg-gradient-to-r from-transparent to-primary/50"
                      animate={{
                        width: ['3rem', '6rem', '3rem'],
                        opacity: [0.3, 0.7, 0.3],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                    <motion.span 
                      className="text-primary text-sm sm:text-xl relative"
                      animate={{ 
                        rotate: [0, 360],
                        scale: [1, 1.2, 1],
                      }}
                      transition={{ 
                        rotate: { duration: 10, repeat: Infinity, ease: 'linear' },
                        scale: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
                      }}
                    >
                      ✦
                    </motion.span>
                    <motion.div 
                      className="h-px w-12 sm:w-24 bg-gradient-to-l from-transparent to-primary/50"
                      animate={{
                        width: ['3rem', '6rem', '3rem'],
                        opacity: [0.3, 0.7, 0.3],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: 0.5,
                      }}
                    />
                  </motion.div>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.3 }}
                  className="font-body text-sm sm:text-base md:text-lg lg:text-xl text-foreground/80 max-w-2xl mx-auto mb-6 sm:mb-12 leading-relaxed px-4"
                >
                  {t('landing.description')}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.5 }}
                  className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                  >
                    <Button asChild size="lg" className="font-display tracking-wider text-sm sm:text-lg px-6 sm:px-8 hover-glow animate-glow-pulse w-full sm:w-auto relative overflow-hidden group">
                      <Link to="/ritual" className="relative z-10">
                        {t('landing.begin_ritual')}
                        <motion.div
                          className="absolute inset-0 bg-primary/20"
                          initial={{ x: '-100%' }}
                          whileHover={{ x: '100%' }}
                          transition={{ duration: 0.6, ease: 'easeInOut' }}
                        />
                      </Link>
                    </Button>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                  >
                    <Button asChild variant="outline" size="lg" className="font-display tracking-wider text-sm sm:text-base w-full sm:w-auto">
                      <Link to="/treasury">{t('landing.view_vault')}</Link>
                    </Button>
                  </motion.div>
                </motion.div>

                {/* Scroll indicator - hidden on mobile */}
                <motion.div
                  className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 hidden sm:block"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, y: [0, 10, 0] }}
                  transition={{ opacity: { delay: 2 }, y: { duration: 2, repeat: Infinity } }}
                >
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <span className="text-xs uppercase tracking-widest">{t('landing.scroll')}</span>
                    <span>↓</span>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </section>

        {/* The Three Days */}
        <section className="py-12 sm:py-16 lg:py-24 bg-card/30 relative overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute inset-0 pointer-events-none">
            <motion.div
              className="absolute top-1/4 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl"
              animate={{
                x: [-50, 50, -50],
                y: [-30, 30, -30],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.div
              className="absolute bottom-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
              animate={{
                x: [50, -50, 50],
                y: [30, -30, 30],
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-8 sm:mb-16"
            >
              <motion.h2 
                className="font-display text-2xl sm:text-3xl md:text-4xl tracking-wider text-primary mb-2 sm:mb-4"
                whileInView={{ scale: [1, 1.02, 1] }}
                viewport={{ once: true }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {t('landing.three_day_ritual')}
              </motion.h2>
              <p className="font-body text-sm sm:text-base text-muted-foreground max-w-xl mx-auto px-4">
                {t('landing.three_day_desc')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-4xl mx-auto">
              {[
                { day: 1, title: t('landing.day1_title'), desc: t('landing.day1_desc'), icon: '🕯️' },
                { day: 2, title: t('landing.day2_title'), desc: t('landing.day2_desc'), icon: '⏳' },
                { day: 3, title: t('landing.day3_title'), desc: t('landing.day3_desc'), icon: '🔐' },
              ].map((item, i) => (
                <motion.div
                  key={item.day}
                  initial={{ opacity: 0, y: 40, rotateX: -15 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                  whileHover={{ 
                    y: -12, 
                    scale: 1.05,
                    transition: { duration: 0.4, type: 'spring', stiffness: 300 }
                  }}
                  className="scroll-card p-4 sm:p-6 lg:p-8 text-center hover-glow cursor-default relative overflow-hidden group"
                >
                  {/* Animated background glow on hover */}
                  <motion.div
                    className="absolute inset-0 bg-primary/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    animate={{
                      background: [
                        'radial-gradient(circle at 50% 50%, transparent 0%, hsl(var(--primary) / 0.05) 100%)',
                        'radial-gradient(circle at 50% 50%, hsl(var(--primary) / 0.1) 0%, transparent 100%)',
                        'radial-gradient(circle at 50% 50%, transparent 0%, hsl(var(--primary) / 0.05) 100%)',
                      ],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                  
                  <motion.div 
                    className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 mx-auto mb-4 sm:mb-6 border-2 border-primary/50 rounded-full flex items-center justify-center bg-background/50 relative z-10"
                    whileHover={{ 
                      scale: 1.15, 
                      borderColor: 'hsl(var(--primary))',
                      rotate: [0, 5, -5, 0],
                    }}
                    animate={{
                      boxShadow: [
                        '0 0 20px hsl(var(--primary) / 0.2)',
                        '0 0 30px hsl(var(--primary) / 0.4)',
                        '0 0 20px hsl(var(--primary) / 0.2)',
                      ],
                    }}
                    transition={{ 
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <motion.span 
                      className="text-2xl sm:text-3xl relative z-10"
                      animate={{
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: i * 0.3,
                      }}
                    >
                      {item.icon}
                    </motion.span>
                  </motion.div>
                  <div className="text-xs text-primary/60 uppercase tracking-widest mb-2 relative z-10">{t('landing.day')} {item.day}</div>
                  <h3 className="font-display text-base sm:text-lg lg:text-xl tracking-wider mb-2 sm:mb-3 relative z-10">{item.title}</h3>
                  <p className="font-body text-muted-foreground text-xs sm:text-sm relative z-10">{item.desc}</p>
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
                {t('landing.eleven_chains')}
              </h2>
              <p className="font-body text-sm sm:text-base text-muted-foreground">
                {t('landing.chains_desc')}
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
