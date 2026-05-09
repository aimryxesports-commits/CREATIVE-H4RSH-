import { type ReactNode } from 'react';
import { motion } from 'motion/react';
import { Instagram, Mail, Send, ArrowRight } from 'lucide-react';
import Logo from './Logo';

export default function Contact() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden" id="contact">
      <div className="container mx-auto px-6">
        <div className="glass-card rounded-[4rem] p-12 md:p-24 relative overflow-hidden flex flex-col items-center text-center border-white/5">
          {/* Background Ambient Glow */}
          <div className="absolute inset-0 bg-gradient-to-t from-white/[0.02] to-transparent pointer-events-none" />
          <div className="absolute -bottom-48 left-1/2 -translate-x-1/2 w-[60vw] h-[60vw] bg-white/5 rounded-full blur-[120px] pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="mb-12"
          >
             <div className="mb-10 mx-auto w-fit">
                <Logo className="flex-col scale-150 py-4" />
             </div>
             <motion.h2 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               className="text-5xl md:text-8xl font-display font-medium tracking-tighter leading-none mb-8"
             >
               Let&apos;s Build Something <br /><span className="text-white/30 italic">Extraordinary.</span>
             </motion.h2>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-6 z-10">
            <SocialButton 
               icon={<Instagram size={20} />} 
               label="Instagram" 
               href="https://www.instagram.com/creative.h4rsh?igsh=MWs4bGQ4dzl0dWl4ag==" 
            />
            <SocialButton 
               icon={<Send size={20} />} 
               label="Telegram" 
               href="https://t.me/creativeharsh" 
            />
            <SocialButton 
               icon={<Mail size={20} />} 
               label="Email" 
               href="mailto:creativeharsh18@gmail.com" 
            />
          </div>

          <motion.div
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             transition={{ delay: 0.5 }}
             className="mt-20 pt-20 border-t border-white/5 w-full grid grid-cols-1 md:grid-cols-3 gap-12 text-left"
          >
            <div className="space-y-4">
               <p className="text-[10px] uppercase tracking-[0.4em] text-white/30">Connect</p>
               <div className="flex flex-col space-y-2">
                  <a href="#" className="text-sm hover:text-white/60 transition-colors uppercase font-mono tracking-widest">Pricing Guide</a>
                  <a href="#" className="text-sm hover:text-white/60 transition-colors uppercase font-mono tracking-widest">Process Flow</a>
                  <a href="#" className="text-sm hover:text-white/60 transition-colors uppercase font-mono tracking-widest">FAQ</a>
               </div>
            </div>
            
            <div className="space-y-4">
               <p className="text-[10px] uppercase tracking-[0.4em] text-white/30">Studio</p>
               <div className="flex flex-col space-y-2">
                  <span className="text-sm uppercase font-mono tracking-widest text-white/60">GORAKHPUR UP INDIA</span>
                  <span className="text-sm uppercase font-mono tracking-widest text-white/60">Global Operations</span>
               </div>
            </div>

            <div className="space-y-4 flex flex-col items-start md:items-end">
               <p className="text-[10px] uppercase tracking-[0.4em] text-white/30">Archives</p>
               <p className="text-sm font-mono tracking-widest text-white/60">EST. 2024 © CREATIVE HARSH</p>
               <p className="text-[8px] tracking-[0.5em] text-white/10 uppercase">Crafting Silence into Motion</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SocialButton({ icon, label, href }: { icon: ReactNode, label: string, href: string }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      className="magnetic flex items-center gap-3 px-8 py-4 glass rounded-full hover:bg-white hover:text-black transition-all duration-500 border-white/10 text-white/70"
    >
      {icon}
      <span className="text-xs font-bold uppercase tracking-widest">{label}</span>
      <ArrowRight size={12} className="opacity-40 group-hover:opacity-100" />
    </motion.a>
  );
}
