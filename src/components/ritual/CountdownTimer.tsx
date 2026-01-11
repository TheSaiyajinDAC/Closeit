import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface CountdownTimerProps {
  hours: number;
  minutes: number;
  seconds: number;
}

export function CountdownTimer({ hours, minutes, seconds }: CountdownTimerProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  const isExpiring = hours === 0 && minutes < 30;

  if (!mounted) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex items-center justify-center gap-1 sm:gap-2"
    >
      <div className={`countdown-segment ${isExpiring ? 'border-destructive/50' : ''}`}>
        <span className={`value ${isExpiring ? 'text-destructive' : ''}`}>
          {formatNumber(hours)}
        </span>
        <span className="label">Hours</span>
      </div>
      
      <span className="text-primary text-lg sm:text-2xl font-display">:</span>
      
      <div className={`countdown-segment ${isExpiring ? 'border-destructive/50' : ''}`}>
        <span className={`value ${isExpiring ? 'text-destructive' : ''}`}>
          {formatNumber(minutes)}
        </span>
        <span className="label">Minutes</span>
      </div>
      
      <span className="text-primary text-lg sm:text-2xl font-display">:</span>
      
      <div className={`countdown-segment ${isExpiring ? 'border-destructive/50' : ''}`}>
        <span className={`value ${isExpiring ? 'text-destructive' : ''}`}>
          {formatNumber(seconds)}
        </span>
        <span className="label">Seconds</span>
      </div>
    </motion.div>
  );
}
