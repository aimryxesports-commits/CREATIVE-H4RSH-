import { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface LogoProps {
  className?: string;
  showText?: boolean;
  onClick?: () => void;
}

export default function Logo({ className, showText = true, onClick }: LogoProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={cn("flex items-center gap-3 group cursor-pointer", className)} onClick={onClick}>
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        className="relative w-10 h-10 flex items-center justify-center overflow-hidden rounded-xl glass border-white/10 group-hover:border-white/30 transition-all duration-500 shadow-xl"
      >
        <img 
          src="/logo.png" 
          alt="Logo" 
          className={cn("w-full h-full object-cover transition-opacity duration-300", hasError ? "opacity-0" : "opacity-100")} 
          onError={() => setHasError(true)}
          referrerPolicy="no-referrer" 
        />
        
        {hasError && (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-white/10 to-transparent">
            <span className="relative z-10 font-display font-bold text-lg tracking-tighter">H</span>
          </div>
        )}
        
        {/* Moving glow effect */}
        <motion.div
          animate={{
            left: ['-100%', '200%'],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-0 w-1/2 h-full bg-white/20 skew-x-12 blur-md"
        />
      </motion.div>
      
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="font-display font-bold text-sm tracking-[0.2em] group-hover:text-glow transition-all">CREATIVE</span>
          <span className="text-[10px] font-mono text-white/30 tracking-[0.4em] mt-1 uppercase">Harsh</span>
        </div>
      )}
    </div>
  );
}
