import { type ReactNode } from 'react';
import { motion } from 'motion/react';
import { Check, Zap, Play, Smartphone, ImageIcon } from 'lucide-react';

export default function Pricing() {
  return (
    <section className="py-32 relative bg-matte-black" id="pricing">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-[10px] uppercase tracking-[0.4em] text-white/40 mb-4"
          >
            Investment
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-display font-medium mb-4"
          >
            Direct <span className="text-white/40 italic">Pricing</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-white/30 font-light"
          >
            High Quality | Fast Delivery | Premium Edits
          </motion.p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          <PricingCard 
            icon={<Smartphone className="text-blue-400" />}
            title="Shorts Editing"
            desc="Price depends on editing style & video length."
            price="₹500 - ₹2,000" 
            sub="Starts from"
          />
          <PricingCard 
            icon={<ImageIcon className="text-purple-400" />}
            title="Poster Design"
            desc="Simple, clean & professional cinematic posters."
            price="₹400"
            sub="Flat rate"
          />
          <PricingCard 
             icon={<Play className="text-red-400" />}
             title="Thumbnail Design"
             desc="Attractive & high CTR thumbnails for YouTube."
             price="₹400"
             sub="Price per unit"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="mt-12 glass-card rounded-3xl p-8 bg-gradient-to-r from-white/[0.02] to-transparent border-white/10"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
               <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center text-3xl font-bold font-display italic">
                     20%
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold uppercase tracking-widest text-glow">Bundle Order</h3>
                    <p className="text-sm text-white/40">Get up to 20% off on bulk orders of any service.</p>
                  </div>
               </div>
               <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                     <Check size={16} className="text-green-500 mb-1" />
                     <span className="text-[8px] uppercase font-mono text-white/30">On Time</span>
                  </div>
                  <div className="flex flex-col items-center">
                     <Check size={16} className="text-green-500 mb-1" />
                     <span className="text-[8px] uppercase font-mono text-white/30">Premium</span>
                  </div>
                  <div className="flex flex-col items-center">
                     <Check size={16} className="text-green-500 mb-1" />
                     <span className="text-[8px] uppercase font-mono text-white/30">Revisions</span>
                  </div>
               </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-20 text-center">
           <p className="text-[10px] uppercase tracking-[0.5em] text-white/20">Let&apos;s bring your ideas to life!</p>
        </div>
      </div>
    </section>
  );
}

function PricingCard({ icon, title, desc, price, sub }: { icon: ReactNode, title: string, desc: string, price: string, sub: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.01, backgroundColor: 'rgba(255,255,255,0.04)' }}
      className="glass rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-8 group transition-all duration-500 hover:border-white/20"
    >
      <div className="flex items-center gap-6">
        <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
           {icon}
        </div>
        <div className="text-center md:text-left">
           <h3 className="text-2xl font-display font-medium tracking-tight mb-1 group-hover:text-glow transition-all">{title}</h3>
           <p className="text-xs text-white/40 font-light">{desc}</p>
        </div>
      </div>
      
      <div className="flex flex-col items-center md:items-end">
         <span className="bg-white/5 border border-white/10 px-3 py-1 rounded-full text-[8px] uppercase font-bold tracking-widest text-white/40 mb-2">{sub}</span>
         <span className="text-3xl font-display font-black tracking-tighter group-hover:scale-110 transition-transform duration-500">{price}</span>
      </div>
    </motion.div>
  );
}
