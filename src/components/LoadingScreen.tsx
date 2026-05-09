import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 1000);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[99999] bg-matte-black flex flex-col items-center justify-center"
      exit={{ y: '-100vh' }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="relative flex flex-col items-center">
        {/* Logo Animation */}
        <motion.div
           initial={{ opacity: 0, scale: 0.8, filter: 'blur(20px)' }}
           animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
           transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
           className="mb-12 relative"
        >
          <div className="w-32 h-32 md:w-48 md:h-48 bg-white/5 rounded-full flex items-center justify-center backdrop-blur-3xl border border-white/10 overflow-hidden mx-auto mb-6">
             <img 
               src="/logo.png" 
               alt="Loading Logo" 
               className="w-full h-full object-cover"
               referrerPolicy="no-referrer"
             />
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tighter text-white text-center">
            CREATIVE <span className="text-white/40 italic">HARSH</span>
          </h1>
        </motion.div>

        {/* Progress bar */}
        <div className="w-64 h-[1px] bg-white/10 overflow-hidden relative">
          <motion.div
            className="absolute top-0 left-0 h-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.5)]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: 'linear' }}
          />
        </div>
        
        <motion.p
          className="mt-4 font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Initializing Experience {Math.round(progress)}%
        </motion.p>
      </div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] bg-white/5 rounded-full blur-[120px]" />
      </div>
    </motion.div>
  );
}
