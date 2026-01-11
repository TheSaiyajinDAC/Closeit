import { motion } from 'framer-motion';

export function SacredGeometry() {
  const symbols = ['✦', '◇', '○', '△', '☆', '✧', '◈', '⬡'];
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating symbols */}
      {symbols.map((symbol, i) => (
        <motion.div
          key={i}
          className="absolute text-primary/20"
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: [0, 0.3, 0],
            y: [-20, -100],
            x: [0, (Math.random() - 0.5) * 50],
            rotate: [0, 360],
          }}
          transition={{
            duration: 8 + Math.random() * 4,
            repeat: Infinity,
            delay: i * 1.5,
            ease: 'easeInOut',
          }}
          style={{
            left: `${10 + (i * 12)}%`,
            top: `${60 + Math.random() * 30}%`,
            fontSize: `${1 + Math.random() * 1.5}rem`,
          }}
        >
          {symbol}
        </motion.div>
      ))}

      {/* Concentric circles */}
      {[1, 2, 3].map((ring) => (
        <motion.div
          key={`ring-${ring}`}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/10"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ 
            scale: [0.5, 1 + ring * 0.3],
            opacity: [0.3, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: ring * 1.2,
            ease: 'easeOut',
          }}
          style={{
            width: `${200 + ring * 100}px`,
            height: `${200 + ring * 100}px`,
          }}
        />
      ))}

      {/* Corner decorations */}
      <div className="absolute top-20 left-10 text-primary/10 text-4xl font-display">✦</div>
      <div className="absolute top-32 right-16 text-primary/10 text-2xl font-display">◇</div>
      <div className="absolute bottom-40 left-20 text-primary/10 text-3xl font-display">○</div>
      <div className="absolute bottom-32 right-10 text-primary/10 text-4xl font-display">✦</div>
    </div>
  );
}
