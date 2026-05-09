import { motion, useScroll, useTransform, useVelocity, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';

export default function BackgroundEffects() {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  
  // Create a smoothed blur value based on scroll velocity - capped for performance
  const blurValue = useTransform(scrollVelocity, [-2000, 0, 2000], [4, 0, 4]);
  const smoothBlur = useSpring(blurValue, { damping: 50, stiffness: 300 });

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Ambient Fog / Soft Gradients */}
      <motion.div 
        animate={{
          x: [0, 20, -20, 0],
          y: [0, -10, 10, 0],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute -top-1/4 -left-1/4 w-[100vw] h-[100vw] bg-white/[0.012] rounded-full blur-[120px] will-change-transform" 
      />

      {/* Floating Particles - Reduced count for performance */}
      <Particles count={10} />

      {/* Liquid Blur Overlay Layer (Scroll Reactive) - Only active when moving fast */}
      <motion.div 
        style={{ 
          backdropFilter: useTransform(smoothBlur, (v) => v > 1 ? `blur(${v}px)` : 'none'),
          opacity: useTransform(smoothBlur, [0, 1], [0, 1])
        }}
        className="absolute inset-0 z-50 pointer-events-none"
      />
    </div>
  );
}

function Particles({ count }: { count: number }) {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number; duration: number }>>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 10,
      duration: 20 + Math.random() * 20
    }));
    setParticles(newParticles);
  }, [count]);

  return (
    <div className="absolute inset-0 opacity-20">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0, y: '110vh' }}
          animate={{ 
            opacity: [0, 0.4, 0],
            y: '-10vh',
            x: [`${p.x}vw`, `${p.x + (Math.random() * 10 - 5)}vw`]
          }}
          transition={{ 
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear"
          }}
          className="absolute w-[2px] h-[2px] bg-white rounded-full shadow-[0_0_8px_white]"
          style={{ left: `${p.x}%` }}
        />
      ))}
    </div>
  );
}
