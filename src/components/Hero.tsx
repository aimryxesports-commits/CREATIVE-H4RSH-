import { motion, useScroll, useTransform } from 'motion/react';
import { useEffect, useState } from 'react';
import { Calendar, Clock, MapPin } from 'lucide-react';
import Logo from './Logo';

export default function Hero() {
  const [time, setTime] = useState(new Date());
  
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const indiaTime = time.toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });

  const indiaDate = time.toLocaleDateString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  return (
    <section className="relative min-h-[110vh] flex flex-col items-center justify-center pt-24 overflow-hidden">
      <div className="container mx-auto px-6 z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side: Typography */}
        <div className="flex flex-col space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            viewport={{ once: true }}
            className="flex items-center space-x-3"
          >
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
            <span className="text-[10px] uppercase tracking-[0.3em] font-mono text-white/60">
              Available for new projects
            </span>
          </motion.div>

          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="text-6xl md:text-8xl font-display font-bold leading-[0.9] tracking-tighter"
            >
              CREATIVE<br />
              <span className="text-white/40">HARSH</span>
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
              viewport={{ once: true }}
              className="flex flex-col space-y-2"
            >
              <p className="text-lg md:text-xl text-white/70 max-w-md font-light leading-relaxed">
                Visual Designer & Motion Artist crafting cinematic stories through digital art.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-6 pt-6"
          >
            <div className="flex items-center space-x-2 text-white/40">
              <MapPin size={14} />
              <span className="text-[11px] font-mono uppercase tracking-widest">GORAKHPUR, UP, INDIA</span>
              <span className="w-1 h-1 rounded-full bg-white/20" />
              <Clock size={14} />
              <span className="text-[11px] font-mono tracking-widest">{indiaTime}</span>
            </div>
          </motion.div>

          {/* Social Stats Pseudo-Widget */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            viewport={{ once: true }}
            className="glass-card p-4 rounded-xl w-fit flex items-center space-x-6"
          >
            <div>
              <p className="text-[8px] uppercase tracking-widest text-white/40 mb-1">Status</p>
              <p className="text-[10px] font-mono">2 NEW INQUIRIES</p>
            </div>
            <div className="w-[1px] h-8 bg-white/10" />
            <div>
              <p className="text-[8px] uppercase tracking-widest text-white/40 mb-1">Queue</p>
              <p className="text-[10px] font-mono">1 PROJECT REVIEW</p>
            </div>
          </motion.div>
        </div>

        {/* Right Side: 3D Rotating Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateY: 30 }}
          whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="relative perspective-[1000px] flex justify-center items-center h-[500px]"
        >
          <motion.div
            animate={{ 
              rotateY: [0, 10, -10, 0],
              rotateX: [0, -5, 5, 0],
              y: [0, -15, 0]
            }}
            transition={{ 
              duration: 10, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="w-72 h-96 relative group"
          >
            {/* The Glass Card */}
            <div className="absolute inset-0 glass-card rounded-[2rem] p-8 flex flex-col items-center justify-center overflow-hidden border-white/20">
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
              
              {/* Logo Placeholder - You can add your logo file here */}
              <div className="relative z-10 text-center">
                 <div className="mb-6 mx-auto w-fit">
                    <Logo className="flex-col scale-150 py-10" />
                 </div>
                 <p className="text-[10px] font-mono tracking-[0.5em] text-white/20 italic mt-8">EST 2024</p>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                <div className="flex flex-col space-y-1">
                  <div className="w-8 h-[1px] bg-white/20" />
                  <div className="w-12 h-[1px] bg-white/20" />
                </div>
                <p className="text-[10px] font-mono text-white/20 italic">EST 2024</p>
              </div>
            </div>

            {/* Glowing orbs around card */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-colors" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-colors" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
