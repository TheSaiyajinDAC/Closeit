import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface DoorAnimationProps {
  isOpen: boolean;
  onComplete?: () => void;
}

const DOOR_OPEN_VIDEO_URL = 'https://cdn.midjourney.com/video/f844e736-b80c-4874-834d-b97858fe73d3/0.mp4';

export function DoorAnimation({ isOpen, onComplete }: DoorAnimationProps) {
  const [animationComplete, setAnimationComplete] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Trigger video after door opens (when isOpen becomes true)
    if (isOpen && !showVideo) {
      // Wait for door open animation (1.5s) + brief pause (0.5s) before showing video
      const timer = setTimeout(() => {
        console.log('Setting showVideo to true');
        setShowVideo(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, showVideo]);

  useEffect(() => {
    // When video element appears, ensure it plays
    if (showVideo && videoRef.current) {
      const video = videoRef.current;
      console.log('Video element found, setting up playback');
      
      video.loop = false;
      video.muted = true;
      
      // Ensure source is set
      if (!video.src || video.src !== DOOR_OPEN_VIDEO_URL) {
        video.src = DOOR_OPEN_VIDEO_URL;
      }
      
      // Try to play immediately
      const attemptPlay = () => {
        if (video.paused) {
          video.play().then(() => {
            console.log('Video playing successfully');
          }).catch((error) => {
            console.error('Video play error:', error);
            // Retry after delay
            setTimeout(() => {
              if (video && !video.paused) return;
              video.play().catch(() => {
                console.warn('Video play failed after retry');
              });
            }, 500);
          });
        }
      };
      
      // Try immediately if ready
      if (video.readyState >= 2) {
        attemptPlay();
      } else {
        // Wait for video to load
        const handleCanPlay = () => {
          console.log('Video can play');
          attemptPlay();
        };
        video.addEventListener('canplay', handleCanPlay, { once: true });
        video.addEventListener('loadeddata', handleCanPlay, { once: true });
        video.load();
      }
    }
  }, [showVideo]);

  useEffect(() => {
    // Handle video end event and fallback timeout
    const video = videoRef.current;
    if (!video || !showVideo) return;

    let hasCompleted = false;

    const completeAnimation = () => {
      if (hasCompleted) return;
      hasCompleted = true;
      // Fade out video and complete animation
      setTimeout(() => {
        setAnimationComplete(true);
        onComplete?.();
      }, 500);
    };

    const handleVideoEnd = () => {
      completeAnimation();
    };

    const handleVideoError = () => {
      // If video fails to load, complete animation after a delay
      console.warn('Door animation video failed to load, completing animation');
      completeAnimation();
    };

    const handleVideoLoaded = () => {
      // Ensure video doesn't loop
      if (video.loop) {
        video.loop = false;
      }
    };

    // Shorter fallback timeout (10 seconds) in case video doesn't end or is stuck
    const fallbackTimeout = setTimeout(() => {
      if (!hasCompleted && !animationComplete) {
        console.warn('Door animation video timeout, completing animation');
        completeAnimation();
      }
    }, 10000);

    video.addEventListener('ended', handleVideoEnd);
    video.addEventListener('error', handleVideoError);
    video.addEventListener('loadeddata', handleVideoLoaded);
    
    // Ensure video doesn't loop
    video.loop = false;
    
    return () => {
      video.removeEventListener('ended', handleVideoEnd);
      video.removeEventListener('error', handleVideoError);
      video.removeEventListener('loadeddata', handleVideoLoaded);
      clearTimeout(fallbackTimeout);
    };
  }, [showVideo, onComplete, animationComplete]);


  return (
    <AnimatePresence>
      {!animationComplete && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          onClick={() => {
            // Allow clicking to skip if animation is stuck
            if (!animationComplete) {
              setAnimationComplete(true);
              onComplete?.();
            }
          }}
          style={{ cursor: 'pointer' }}
        >
          {/* Full-screen dark overlay */}
          <motion.div
            className="absolute inset-0 bg-background"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          
          {/* Subtle texture overlay */}
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_50%_50%,_transparent_20%,_currentColor_100%)]" />
          
          {/* Main content container - more cinematic framing */}
          <div className="relative w-full max-w-4xl h-full flex items-center justify-center perspective-1000">
            {/* Elegant door frame - more refined design */}
            <motion.div
              className="absolute inset-8 sm:inset-16 md:inset-24"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            >
              {/* Outer frame border */}
              <div className="absolute inset-0 border-2 border-primary/20" />
              
              {/* Inner frame accent */}
              <div className="absolute inset-4 border border-primary/10" />
              
              {/* Corner decorations */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary/30" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary/30" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-primary/30" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary/30" />
            </motion.div>
            
            {/* Left Door - refined design with panels */}
            <motion.div
              className="absolute left-8 sm:left-16 md:left-24 top-8 sm:top-16 md:top-24 bottom-8 sm:bottom-16 md:bottom-24 w-[calc(50%-2rem)] sm:w-[calc(50%-4rem)] md:w-[calc(50%-6rem)] bg-card border-2 border-primary/50 origin-left"
              initial={{ rotateY: 0 }}
              animate={{ rotateY: isOpen ? -105 : 0 }}
              transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Door panel details */}
              <div className="absolute inset-2 sm:inset-4 border border-primary/20" />
              <div className="absolute inset-4 sm:inset-8 border border-primary/10" />
              <div className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-2 sm:w-3 h-6 sm:h-8 bg-primary/30 rounded-full" />
              
              {/* Door symbol */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl sm:text-4xl text-primary/30">✦</span>
              </div>
            </motion.div>

            {/* Right Door - refined design with panels */}
            <motion.div
              className="absolute right-8 sm:right-16 md:right-24 top-8 sm:top-16 md:top-24 bottom-8 sm:bottom-16 md:bottom-24 w-[calc(50%-2rem)] sm:w-[calc(50%-4rem)] md:w-[calc(50%-6rem)] bg-card border-2 border-primary/50 origin-right"
              initial={{ rotateY: 0 }}
              animate={{ rotateY: isOpen ? 105 : 0 }}
              transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Door panel details */}
              <div className="absolute inset-2 sm:inset-4 border border-primary/20" />
              <div className="absolute inset-4 sm:inset-8 border border-primary/10" />
              <div className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-2 sm:w-3 h-6 sm:h-8 bg-primary/30 rounded-full" />
              
              {/* Door symbol */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl sm:text-4xl text-primary/30">✦</span>
              </div>
            </motion.div>

            {/* Light from inside */}
            <motion.div
              className="absolute inset-6 sm:inset-12 bg-gradient-radial from-primary/20 to-transparent"
              initial={{ opacity: 0 }}
              animate={{ opacity: isOpen ? 1 : 0 }}
              transition={{ duration: 1, delay: 0.8 }}
            />

            {/* Video - appears after door opens, fits in door frame */}
            {showVideo && (
              <motion.div
                className="absolute inset-12 sm:inset-20 md:inset-28 z-20 overflow-hidden"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
              >
                <video
                  ref={videoRef}
                  src={DOOR_OPEN_VIDEO_URL}
                  className="w-full h-full object-cover rounded-sm"
                  playsInline
                  muted
                  autoPlay
                  loop={false}
                  preload="auto"
                  style={{ zIndex: 20 }}
                  onLoadedData={() => {
                    console.log('Video loaded, attempting to play');
                    // Force play when video loads
                    if (videoRef.current) {
                      videoRef.current.play().catch((err) => {
                        console.warn('Initial play failed, retrying:', err);
                        // Retry after a short delay
                        setTimeout(() => {
                          if (videoRef.current) {
                            videoRef.current.play().catch((err2) => {
                              console.error('Retry play failed:', err2);
                            });
                          }
                        }, 300);
                      });
                    }
                  }}
                  onPlay={() => {
                    console.log('Video is playing');
                  }}
                  onEnded={() => {
                    console.log('Video ended');
                    if (!animationComplete) {
                      setTimeout(() => {
                        setAnimationComplete(true);
                        onComplete?.();
                      }, 500);
                    }
                  }}
                  onError={(e) => {
                    console.error('Video error:', e);
                    // If video fails, complete animation
                    setTimeout(() => {
                      setAnimationComplete(true);
                      onComplete?.();
                    }, 1000);
                  }}
                />
                {/* Subtle overlay to blend with door aesthetic */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/10 pointer-events-none" />
              </motion.div>
            )}
          </div>

          {/* Title */}
          <motion.div
            className="absolute bottom-2 sm:bottom-4 left-0 right-0 text-center z-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <motion.p 
              className="font-display text-xs sm:text-sm tracking-[0.3em] text-primary/60"
              animate={{ opacity: showVideo ? 0 : 1 }}
              transition={{ duration: 0.5 }}
            >
              THE DOOR OPENS
            </motion.p>
            {showVideo && (
              <motion.p 
                className="font-display text-[10px] sm:text-xs tracking-wider text-muted-foreground/60 mt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                Click to skip
              </motion.p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
