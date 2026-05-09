import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { Layers, Video, Image, Palette, Terminal } from 'lucide-react';

const tools = [
  { name: 'After Motion', level: 'Advanced', icon: Video, color: '#9999FF' },
  { name: 'CapCut', level: 'Expert', icon: Video, color: '#FFFFFF' },
  { name: 'VN', level: 'Expert', icon: Video, color: '#33CCFF' },
  { name: 'Kinemaster', level: 'Expert', icon: Video, color: '#FF3366' },
  { name: 'Canva', level: 'Advanced', icon: Palette, color: '#00C4CC' },
  { name: 'Pixellab', level: 'Expert', icon: Image, color: '#3366FF' },
  { name: 'Photopea', level: 'Intermediate', icon: Layers, color: '#339933' },
  { name: 'Lightroom', level: 'Advanced', icon: Palette, color: '#31A8FF' },
];

export default function Tools() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-[10px] uppercase tracking-[0.4em] text-white/40 mb-4"
          >
            Digital Arsenal
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-display font-medium"
          >
            Powering Your <span className="text-white/40 italic">Visions</span>
          </motion.h2>
        </div>

        <div className="relative flex justify-center items-center h-[600px]">
          {/* Orbital rings */}
          <div className="absolute w-[300px] h-[300px] border border-white/5 rounded-full scale-150" />
          <div className="absolute w-[300px] h-[300px] border border-white/5 rounded-full scale-100" />
          <div className="absolute w-[300px] h-[300px] border border-white/5 rounded-full scale-75" />

          {/* Center Logo/Identity */}
          <motion.div 
            animate={{ 
              scale: [1, 1.05, 1],
              boxShadow: ["0 0 20px rgba(255,255,255,0.05)", "0 0 40px rgba(255,255,255,0.1)", "0 0 20px rgba(255,255,255,0.05)"] 
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="relative z-10 w-24 h-24 glass-card rounded-full flex items-center justify-center"
          >
             <Terminal size={32} className="text-white/60" />
          </motion.div>

          {/* Tools orbiting */}
          {tools.map((tool, index) => {
            const angle = (index / tools.length) * 2 * Math.PI;
            const radius = 250;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            return (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                animate={{
                  x: [x - 5, x + 5, x - 5],
                  y: [y - 5, y + 5, y - 5],
                  transition: {
                    duration: 5 + Math.random() * 5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
                className="absolute"
                style={{ left: `calc(50% + ${x}px - 40px)`, top: `calc(50% + ${y}px - 40px)` }}
              >
                <motion.div
                  whileHover={{ scale: 1.2, zIndex: 50 }}
                  className="group relative"
                >
                  <div className="w-20 h-20 glass-card rounded-full flex flex-col items-center justify-center p-2 group-hover:border-white/40 transition-colors">
                    <tool.icon size={20} style={{ color: tool.color }} className="mb-1" />
                    <span className="text-[7px] uppercase tracking-tighter text-center line-clamp-1">{tool.name}</span>
                    <span className="text-[6px] text-white/30 uppercase font-mono">{tool.level}</span>
                  </div>
                  
                  {/* Hover info tooltip-like */}
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white text-black px-3 py-1 rounded text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    {tool.name} • {tool.level}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
