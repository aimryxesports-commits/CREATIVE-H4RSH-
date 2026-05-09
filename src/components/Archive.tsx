import { motion } from 'motion/react';
import { Database, FolderOpen, ArrowUpRight } from 'lucide-react';

export default function Archive() {
  const driveLink = "https://drive.google.com/drive/folders/1GWX6m5VIs3-Ika2snSDwxp4tbA7GqZyg";

  return (
    <section className="py-32 relative bg-matte-black">
      <div className="container mx-auto px-6">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           className="glass-card rounded-[3rem] p-12 md:p-20 relative overflow-hidden group border-white/5 hover:border-white/20 transition-all duration-700"
        >
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-1000">
             <Database size={300} />
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center">
                     <FolderOpen size={24} className="text-white/60" />
                  </div>
                  <span className="text-[10px] uppercase font-mono tracking-[0.4em] text-white/40">Open Database</span>
               </div>
               
               <h2 className="text-4xl md:text-6xl font-display font-medium leading-tight">
                  Full Portfolio <br /><span className="text-white/40 italic">Cloud Archive</span>
               </h2>
               
               <p className="text-lg text-white/50 font-light max-w-sm leading-relaxed">
                  Access the hidden creative vault containing hundreds of raw edits, unreleased posters, and visual experiments.
               </p>

               <motion.a
                 href={driveLink}
                 target="_blank"
                 rel="noopener noreferrer"
                 whileHover={{ scale: 1.05 }}
                 whileTap={{ scale: 0.95 }}
                 className="flex items-center gap-4 px-10 py-5 bg-white text-black rounded-full font-display font-bold uppercase text-[10px] tracking-widest hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all duration-500 w-fit cursor-pointer"
               >
                 Initialize Access <ArrowUpRight size={16} />
               </motion.a>
            </div>

            <div className="grid grid-cols-2 gap-4">
               {[1,2,3,4].map((i) => (
                 <div key={i} className="aspect-square glass rounded-2xl flex items-center justify-center border-white/5 hover:bg-white/[0.05] transition-all cursor-pointer group/item">
                    <Database size={32} className="text-white/5 group-hover/item:text-white/20 transition-all" />
                 </div>
               ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
