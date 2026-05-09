import { motion } from 'motion/react';
import { Layers, MonitorPlay, PenTool, Layout, Palette } from 'lucide-react';

const services = [
  {
    title: 'Thumbnail Design',
    desc: 'High-conversion thumbails that demand attention.',
    icon: Palette,
    price: '₹400'
  },
  {
    title: 'Poster Design',
    desc: 'Cinematic, professional posters for any event.',
    icon: Layout,
    price: '₹400'
  },
  {
    title: 'Shorts Editing',
    desc: 'Premium Reel & Shorts editing with luxury motion.',
    icon: MonitorPlay,
    price: '₹500 - ₹2000+'
  },
  {
    title: 'Branding Visuals',
    desc: 'Crafting coherent identities for creative brands.',
    icon: PenTool,
    price: 'Custom'
  }
];

export default function Services() {
  return (
    <section className="py-32 relative" id="services">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div>
            <motion.p
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-[10px] uppercase tracking-[0.4em] text-white/40 mb-4"
            >
              Expertise
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-7xl font-display font-medium tracking-tight"
            >
              Creative <br /><span className="text-white/40">Solutions</span>
            </motion.h2>
          </div>
          <motion.p 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             className="max-w-xs text-sm text-white/50 leading-relaxed font-light"
          >
            Delivering high-end visual experiences that elevate your content to industry standards.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="glass-card group p-8 rounded-3xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                <service.icon size={120} />
              </div>
              
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-12 group-hover:bg-white/10 transition-colors">
                   <service.icon size={24} className="text-white/60" />
                </div>
                
                <h3 className="text-xl font-display font-medium mb-4 group-hover:text-glow transition-all">{service.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed mb-8">{service.desc}</p>
                
                <div className="flex items-center justify-between pt-6 border-t border-white/5">
                  <span className="text-[10px] uppercase tracking-widest text-white/30">Starts From</span>
                  <span className="text-sm font-mono font-medium">{service.price}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pricing Bundle Callout */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="mt-12 glass-card p-10 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-8 border-white/10 overflow-hidden group"
        >
          <div className="absolute inset-0 bg-white/[0.01] pointer-events-none" />
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-black shadow-[0_0_30px_rgba(255,255,255,0.2)]">
               <span className="text-2xl font-bold font-display">20%</span>
            </div>
            <div>
              <h3 className="text-2xl font-display font-bold">Bundle Discount</h3>
              <p className="text-sm text-white/50">Get up to 20% off on monthly bulk orders.</p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-white text-black rounded-full text-xs font-bold uppercase tracking-widest hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-shadow"
          >
            Inquire Now
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
