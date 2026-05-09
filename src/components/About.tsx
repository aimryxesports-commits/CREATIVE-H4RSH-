import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

export default function About() {
  return (
    <section className="py-32 relative bg-matte-black" id="about">
      {/* Background visual depth */}
      <div className="absolute left-0 top-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Identity Representation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 lg:order-1 relative group"
          >
            <div className="aspect-square relative flex items-center justify-center p-12">
               {/* Animated rings for avatar */}
               <motion.div 
                 animate={{ rotate: 360 }}
                 transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                 className="absolute inset-0 border border-white/5 rounded-full"
               />
               <motion.div 
                 animate={{ rotate: -360 }}
                 transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                 className="absolute inset-8 border border-white/5 rounded-full dashed"
               />
               
               {/* Central Branding Card */}
               <div className="w-full h-full glass-card rounded-[3rem] p-1 shadow-2xl flex items-center justify-center relative overflow-hidden group-hover:border-white/20 transition-all duration-700">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-50" />
                  <div className="text-center z-10 w-full h-full p-4 flex flex-col items-center justify-center">
                     <motion.div
                       animate={{ 
                         y: [0, -10, 0],
                         rotateZ: [0, 2, -2, 0]
                       }}
                       transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                       className="mb-6 inline-block w-full"
                     >
                       <div className="w-48 h-48 md:w-64 md:h-64 bg-white/5 rounded-full flex items-center justify-center backdrop-blur-3xl shadow-[0_0_60px_rgba(255,255,255,0.05)] border border-white/10 overflow-hidden mx-auto">
                          <img 
                            src="/logo.png" 
                            alt="Creative Harsh" 
                            className="w-full h-full object-cover scale-110 hover:scale-125 transition-transform duration-700" 
                            referrerPolicy="no-referrer"
                          />
                       </div>
                     </motion.div>
                     <h3 className="text-2xl font-display uppercase tracking-widest font-bold">IDENTITY</h3>
                     <p className="text-[10px] font-mono text-white/30 uppercase mt-1 tracking-[0.4em]">Verified Brand</p>
                  </div>
               </div>
            </div>
          </motion.div>

          {/* Storytelling Content */}
          <div className="order-1 lg:order-2 flex flex-col space-y-12">
            <div className="space-y-6">
               <motion.p
                 initial={{ opacity: 0, x: 10 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 className="text-[10px] uppercase tracking-[0.4em] text-white/40"
               >
                 The Creator
               </motion.p>
               <motion.h2
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 transition={{ duration: 0.8 }}
                 className="text-4xl md:text-6xl font-display font-medium leading-[1.1]"
               >
                 Turning Visuals <br />Into <span className="text-white/40 italic">Experiences.</span>
               </motion.h2>
            </div>

            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex gap-6"
              >
                <div className="mt-1 flex-shrink-0">
                   <div className="w-12 h-[1px] bg-white/20 mt-3" />
                </div>
                <div className="space-y-6">
                  <p className="text-lg text-white/70 font-light leading-relaxed">
                    I am a digital artisan specialized in high-end motion design and cinematic editing. My work blends futuristic aesthetics with premium storytelling to create visuals that don&apos;t just sit on a screen—they leave an impact.
                  </p>
                  <p className="text-white/50 leading-relaxed italic">
                    Designing motion that people remember. Crafting edits beyond ordinary.
                  </p>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="p-8 glass-card rounded-2xl border-l-4 border-l-white/20"
            >
              <Quote size={20} className="text-white/20 mb-4" />
              <p className="text-xl font-display italic text-white/80">
                &quot;Every frame is a canvas. Every motion is a story. I just make sure it&apos;s a masterpiece.&quot;
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
