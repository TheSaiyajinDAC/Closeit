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
        setShowVideo(true);
        // Play video when it's ready
        if (videoRef.current) {
          videoRef.current.play().catch(console.error);
        }
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, showVideo]);

  useEffect(() => {
    // Handle video end event and fallback timeout
    const video = videoRef.current;
    if (!video || !showVideo) return;

    const handleVideoEnd = () => {
      // Fade out video and complete animation
      setTimeout(() => {
        setAnimationComplete(true);
        onComplete?.();
      }, 500);
    };

    const handleVideoError = () => {
      // If video fails to load, complete animation after a delay
      console.warn('Door animation video failed to load, completing animation');
      setTimeout(() => {
        setAnimationComplete(true);
        onComplete?.();
      }, 2000);
    };

    // Fallback timeout in case video doesn't end (max 30 seconds)
    const fallbackTimeout = setTimeout(() => {
      if (!animationComplete) {
        console.warn('Door animation video timeout, completing animation');
        setAnimationComplete(true);
        onComplete?.();
      }
    }, 30000);

    video.addEventListener('ended', handleVideoEnd);
    video.addEventListener('error', handleVideoError);
    
    return () => {
      video.removeEventListener('ended', handleVideoEnd);
      video.removeEventListener('error', handleVideoError);
      clearTimeout(fallbackTimeout);
    };
  }, [showVideo, onComplete, animationComplete]);

  return (
    <AnimatePresence>
      {!animationComplete && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative w-full max-w-lg h-[80vh] flex items-center justify-center perspective-1000">
            {/* Door Frame */}
            <div className="absolute inset-4 sm:inset-8 border-4 border-primary/30 bg-card/50" />
            
            {/* Left Door */}
            <motion.div
              className="absolute left-4 sm:left-8 top-4 sm:top-8 bottom-4 sm:bottom-8 w-[calc(50%-1rem)] sm:w-[calc(50%-2rem)] bg-card border-2 border-primary/50 origin-left"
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

            {/* Right Door */}
            <motion.div
              className="absolute right-4 sm:right-8 top-4 sm:top-8 bottom-4 sm:bottom-8 w-[calc(50%-1rem)] sm:w-[calc(50%-2rem)] bg-card border-2 border-primary/50 origin-right"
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

            {/* Video - appears after door opens */}
            <AnimatePresence>
              {showVideo && (
                <motion.div
                  className="absolute inset-6 sm:inset-12 overflow-hidden"
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                >
                  <video
                    ref={videoRef}
                    src={DOOR_OPEN_VIDEO_URL}
                    className="w-full h-full object-cover"
                    playsInline
                    muted
                    autoPlay
                  />
                  {/* Subtle overlay to blend with door aesthetic */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20 pointer-events-none" />
                </motion.div>
              )}
            </AnimatePresence>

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
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
