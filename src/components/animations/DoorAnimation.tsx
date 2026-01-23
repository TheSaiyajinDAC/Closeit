import { useState, useEffect, useRef, useCallback } from 'react';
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
  const speechSynthesisRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Text-to-speech function
  const speakText = useCallback((text: string, delay: number = 0) => {
    if (!('speechSynthesis' in window)) {
      return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.75; // Slower for dramatic, ceremonial effect
    utterance.pitch = 0.9; // Slightly lower pitch for gravitas
    utterance.volume = 0.9;
    
    // Try to use a more dramatic/ceremonial voice if available
    const voices = window.speechSynthesis.getVoices();
    // Prefer deeper, more ceremonial voices
    const preferredVoice = voices.find(voice => 
      (voice.name.toLowerCase().includes('male') || 
       voice.name.toLowerCase().includes('deep') ||
       voice.name.toLowerCase().includes('google') ||
       voice.name.toLowerCase().includes('microsoft')) &&
      voice.lang.startsWith('en')
    ) || voices.find(voice => voice.lang.startsWith('en'));

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    speechSynthesisRef.current = utterance;

    const speak = () => {
      try {
        window.speechSynthesis.speak(utterance);
      } catch (error) {
        console.warn('Speech synthesis error:', error);
      }
    };

    if (delay > 0) {
      setTimeout(speak, delay);
    } else {
      speak();
    }
  }, []);

  useEffect(() => {
    // Load voices when component mounts
    if ('speechSynthesis' in window) {
      const loadVoices = () => {
        window.speechSynthesis.getVoices();
      };
      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  useEffect(() => {
    // Speak when door starts opening
    if (isOpen && !showVideo) {
      // Speak "The door opens" when door animation starts (after 0.5s delay to sync with animation)
      speakText('The door opens', 500);
    }
  }, [isOpen, showVideo, speakText]);

  useEffect(() => {
    // Trigger video after door opens (when isOpen becomes true)
    if (isOpen && !showVideo) {
      // Wait for door open animation (1.5s) + brief pause (0.5s) before showing video
      const timer = setTimeout(() => {
        setShowVideo(true);
        // Play video when it's ready
        const playVideo = () => {
          if (videoRef.current) {
            const video = videoRef.current;
            video.loop = false; // Ensure no looping
            video.play().catch((error) => {
              console.error('Video play error:', error);
              // If video can't play, complete animation after delay
              setTimeout(() => {
                setAnimationComplete(true);
                onComplete?.();
              }, 2000);
            });
          }
        };
        
        // Try to play immediately, or wait for video to be ready
        if (videoRef.current && videoRef.current.readyState >= 2) {
          playVideo();
        } else {
          // Wait a bit for video to load
          setTimeout(playVideo, 100);
        }
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, showVideo, onComplete]);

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

  // Cleanup speech on unmount
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return (
    <AnimatePresence>
      {!animationComplete && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background"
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
                    loop={false}
                    onEnded={() => {
                      // Ensure animation completes when video ends
                      if (!animationComplete) {
                        setTimeout(() => {
                          setAnimationComplete(true);
                          onComplete?.();
                        }, 500);
                      }
                    }}
                    onError={() => {
                      // If video fails, complete animation
                      console.warn('Video error, completing animation');
                      setTimeout(() => {
                        setAnimationComplete(true);
                        onComplete?.();
                      }, 1000);
                    }}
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
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
