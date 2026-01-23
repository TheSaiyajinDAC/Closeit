import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const RUNE_SYMBOLS = ['ᚠ', 'ᚢ', 'ᚦ', 'ᚨ', 'ᚱ', 'ᚲ', 'ᚷ', 'ᚹ', 'ᚺ', 'ᚾ', 'ᛁ', 'ᛃ', 'ᛇ', 'ᛈ', 'ᛉ', 'ᛊ', 'ᛏ', 'ᛒ', 'ᛖ', 'ᛗ', 'ᛚ', 'ᛜ', 'ᛞ', 'ᛟ'];

interface AncientRunesProps {
  count?: number;
  intensity?: 'low' | 'medium' | 'high';
}

export function AncientRunes({ count = 12, intensity = 'medium' }: AncientRunesProps) {
  const [activeRunes, setActiveRunes] = useState<Array<{ id: number; rune: string; x: number; y: number; delay: number }>>([]);

  useEffect(() => {
    const runeCount = intensity === 'low' ? count / 2 : intensity === 'high' ? count * 1.5 : count;
    const newRunes = Array.from({ length: Math.floor(runeCount) }, (_, i) => ({
      id: i,
      rune: RUNE_SYMBOLS[Math.floor(Math.random() * RUNE_SYMBOLS.length)],
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 2,
    }));
    setActiveRunes(newRunes);
  }, [count, intensity]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {activeRunes.map((rune) => (
        <motion.div
          key={rune.id}
          className="absolute text-primary/20 font-display"
          style={{
            left: `${rune.x}%`,
            top: `${rune.y}%`,
            fontSize: `${0.8 + Math.random() * 0.6}rem`,
          }}
          initial={{
            opacity: 0,
            scale: 0,
            rotate: -180,
          }}
          animate={{
            opacity: [0, 0.5, 0.4, 0.1, 0],
            scale: [0, 1.5, 1.2, 1, 0.9],
            rotate: [0, 360],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 5 + Math.random() * 3,
            repeat: Infinity,
            delay: rune.delay,
            ease: 'easeInOut',
          }}
        >
          {rune.rune}
        </motion.div>
      ))}
    </div>
  );
}
