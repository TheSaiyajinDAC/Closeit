// Haptic feedback and sound effects utility

// Sound effect URLs (using Web Audio API with generated tones for reliability)
const audioContext = typeof window !== 'undefined' ? new (window.AudioContext || (window as any).webkitAudioContext)() : null;

export type FeedbackType = 'ritual-sign' | 'door-close' | 'mint-success' | 'error' | 'click';

// Play haptic feedback if available
export function triggerHaptic(type: 'light' | 'medium' | 'heavy' | 'success' | 'error' = 'medium') {
  if (!navigator.vibrate) return;
  
  const patterns: Record<string, number | number[]> = {
    light: 10,
    medium: 20,
    heavy: 40,
    success: [30, 50, 30, 50, 60],
    error: [100, 50, 100],
  };
  
  navigator.vibrate(patterns[type]);
}

// Generate a tone using Web Audio API
function playTone(frequency: number, duration: number, type: OscillatorType = 'sine', volume: number = 0.3) {
  if (!audioContext) return;
  
  // Resume context if suspended (required for autoplay policy)
  if (audioContext.state === 'suspended') {
    audioContext.resume();
  }
  
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.frequency.value = frequency;
  oscillator.type = type;
  
  gainNode.gain.setValueAtTime(volume, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
  
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + duration);
}

// Play a chord/sequence for more complex sounds
function playSequence(notes: Array<{ freq: number; delay: number; duration: number; type?: OscillatorType }>, volume: number = 0.2) {
  notes.forEach(note => {
    setTimeout(() => {
      playTone(note.freq, note.duration, note.type || 'sine', volume);
    }, note.delay * 1000);
  });
}

// Sound effects for different events
export function playSound(type: FeedbackType) {
  switch (type) {
    case 'ritual-sign':
      // Mystical signing sound - ascending notes
      playSequence([
        { freq: 440, delay: 0, duration: 0.2, type: 'triangle' },
        { freq: 554, delay: 0.1, duration: 0.2, type: 'triangle' },
        { freq: 659, delay: 0.2, duration: 0.3, type: 'triangle' },
      ], 0.15);
      break;
      
    case 'door-close':
      // Deep door closing sound
      playSequence([
        { freq: 120, delay: 0, duration: 0.4, type: 'sawtooth' },
        { freq: 80, delay: 0.2, duration: 0.5, type: 'sawtooth' },
        { freq: 60, delay: 0.5, duration: 0.3, type: 'sine' },
      ], 0.25);
      break;
      
    case 'mint-success':
      // Celebratory success sound - major chord arpeggio
      playSequence([
        { freq: 523, delay: 0, duration: 0.15, type: 'triangle' },
        { freq: 659, delay: 0.1, duration: 0.15, type: 'triangle' },
        { freq: 784, delay: 0.2, duration: 0.15, type: 'triangle' },
        { freq: 1047, delay: 0.3, duration: 0.4, type: 'triangle' },
      ], 0.2);
      break;
      
    case 'error':
      // Error sound - descending
      playSequence([
        { freq: 300, delay: 0, duration: 0.15, type: 'square' },
        { freq: 200, delay: 0.1, duration: 0.2, type: 'square' },
      ], 0.1);
      break;
      
    case 'click':
      // Simple click
      playTone(800, 0.05, 'sine', 0.1);
      break;
  }
}

// Combined feedback function
export function triggerFeedback(type: FeedbackType) {
  switch (type) {
    case 'ritual-sign':
      triggerHaptic('success');
      playSound('ritual-sign');
      break;
    case 'door-close':
      triggerHaptic('heavy');
      playSound('door-close');
      break;
    case 'mint-success':
      triggerHaptic('success');
      playSound('mint-success');
      break;
    case 'error':
      triggerHaptic('error');
      playSound('error');
      break;
    case 'click':
      triggerHaptic('light');
      playSound('click');
      break;
  }
}
