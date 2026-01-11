import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface ConfettiPiece {
  id: number;
  x: number;
  delay: number;
  duration: number;
  rotation: number;
  color: string;
  size: number;
  shape: 'circle' | 'square' | 'star';
}

interface ConfettiProps {
  isActive: boolean;
  particleCount?: number;
  duration?: number;
}

const colors = [
  'hsl(var(--primary))',
  'hsl(var(--accent))',
  'hsl(45 100% 60%)', // Gold
  'hsl(280 80% 60%)', // Purple
  'hsl(180 70% 50%)', // Cyan
];

const shapes = ['circle', 'square', 'star'] as const;

export function Confetti({ isActive, particleCount = 50, duration = 3000 }: ConfettiProps) {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    if (isActive) {
      const newPieces: ConfettiPiece[] = Array.from({ length: particleCount }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 0.5,
        duration: 2 + Math.random() * 2,
        rotation: Math.random() * 720 - 360,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 6 + Math.random() * 8,
        shape: shapes[Math.floor(Math.random() * shapes.length)],
      }));
      setPieces(newPieces);

      const timer = setTimeout(() => {
        setPieces([]);
      }, duration);

      return () => clearTimeout(timer);
    } else {
      setPieces([]);
    }
  }, [isActive, particleCount, duration]);

  if (!isActive || pieces.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[60] overflow-hidden">
      {pieces.map((piece) => (
        <motion.div
          key={piece.id}
          className="absolute"
          style={{
            left: `${piece.x}%`,
            top: -20,
            width: piece.size,
            height: piece.size,
          }}
          initial={{ y: -20, opacity: 1, rotate: 0, scale: 1 }}
          animate={{
            y: window.innerHeight + 50,
            opacity: [1, 1, 0],
            rotate: piece.rotation,
            scale: [1, 1.2, 0.8],
            x: [0, (Math.random() - 0.5) * 100, (Math.random() - 0.5) * 150],
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            ease: 'easeOut',
          }}
        >
          {piece.shape === 'circle' && (
            <div
              className="w-full h-full rounded-full"
              style={{ backgroundColor: piece.color }}
            />
          )}
          {piece.shape === 'square' && (
            <div
              className="w-full h-full"
              style={{ backgroundColor: piece.color }}
            />
          )}
          {piece.shape === 'star' && (
            <svg viewBox="0 0 24 24" className="w-full h-full" style={{ fill: piece.color }}>
              <polygon points="12,2 15,9 22,9 17,14 19,22 12,17 5,22 7,14 2,9 9,9" />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
}

// Particle burst effect for smaller celebrations
interface ParticleBurstProps {
  isActive: boolean;
  x?: number;
  y?: number;
  particleCount?: number;
}

export function ParticleBurst({ isActive, x = 50, y = 50, particleCount = 20 }: ParticleBurstProps) {
  const [particles, setParticles] = useState<Array<{ id: number; angle: number; distance: number; color: string }>>([]);

  useEffect(() => {
    if (isActive) {
      const newParticles = Array.from({ length: particleCount }, (_, i) => ({
        id: i,
        angle: (i / particleCount) * 360,
        distance: 50 + Math.random() * 100,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
      setParticles(newParticles);

      const timer = setTimeout(() => setParticles([]), 1500);
      return () => clearTimeout(timer);
    } else {
      setParticles([]);
    }
  }, [isActive, particleCount]);

  if (!isActive || particles.length === 0) return null;

  return (
    <div 
      className="absolute pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
    >
      {particles.map((particle) => {
        const rad = (particle.angle * Math.PI) / 180;
        const endX = Math.cos(rad) * particle.distance;
        const endY = Math.sin(rad) * particle.distance;

        return (
          <motion.div
            key={particle.id}
            className="absolute w-2 h-2 rounded-full"
            style={{ backgroundColor: particle.color }}
            initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
            animate={{
              x: endX,
              y: endY,
              scale: 0,
              opacity: 0,
            }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        );
      })}
    </div>
  );
}
