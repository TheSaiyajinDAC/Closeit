import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface PowerRippleProps {
  trigger?: boolean;
  position?: { x: number; y: number };
  color?: string;
}

export function PowerRipple({ 
  trigger = false, 
  position = { x: 50, y: 50 },
  color = 'hsl(var(--primary))'
}: PowerRippleProps) {
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);

  useEffect(() => {
    if (trigger) {
      const newRipple = {
        id: Date.now(),
        x: position.x,
        y: position.y,
      };
      setRipples((prev) => [...prev, newRipple]);
      
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
      }, 2000);
    }
  }, [trigger, position]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {ripples.map((ripple) => (
        <motion.div
          key={ripple.id}
          className="absolute rounded-full border"
          style={{
            left: `${ripple.x}%`,
            top: `${ripple.y}%`,
            borderColor: color,
            borderWidth: '2px',
            transform: 'translate(-50%, -50%)',
            boxShadow: `0 0 40px ${color}60`,
          }}
          initial={{
            width: 0,
            height: 0,
            opacity: 0.8,
          }}
          animate={{
            width: 600,
            height: 600,
            opacity: 0,
          }}
          transition={{
            duration: 2,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  );
}
