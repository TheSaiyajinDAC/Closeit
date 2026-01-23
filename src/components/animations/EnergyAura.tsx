import { motion } from 'framer-motion';

interface EnergyAuraProps {
  intensity?: number;
  color?: string;
  size?: number;
  pulseSpeed?: number;
}

export function EnergyAura({ 
  intensity = 1, 
  color = 'hsl(var(--primary))',
  size = 200,
  pulseSpeed = 2
}: EnergyAuraProps) {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {[1, 2, 3, 4].map((ring) => (
        <motion.div
          key={ring}
          className="absolute rounded-full border"
          style={{
            width: size + ring * 50,
            height: size + ring * 50,
            borderColor: color,
            borderWidth: `${3 / ring}px`,
            opacity: 0.4 / ring,
            boxShadow: `0 0 ${20 * ring}px ${color}40`,
          }}
          animate={{
            scale: [1, 1.3 + ring * 0.15, 1],
            opacity: [0.4 / ring, 0.7 / ring, 0.4 / ring],
            rotate: ring % 2 === 0 ? [0, 180, 360] : [360, 180, 0],
          }}
          transition={{
            duration: pulseSpeed + ring * 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: ring * 0.2,
          }}
        />
      ))}
      {/* Central energy core */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: size * 0.3,
          height: size * 0.3,
          background: `radial-gradient(circle, ${color}60, transparent)`,
          opacity: 0.6,
        }}
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.6, 0.9, 0.6],
        }}
        transition={{
          duration: pulseSpeed * 0.8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
}
