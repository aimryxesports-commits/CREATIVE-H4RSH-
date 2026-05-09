import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, ExternalLink, Instagram, X, Maximize2 } from 'lucide-react';
import { cn } from '../lib/utils';
import Logo from './Logo';

const categories = ['EDITS', 'GFX / POSTERS'];

const projects = [
  { id: 1, category: 'EDITS', title: 'Cinematic Reel', link: 'https://www.instagram.com/reel/DYEBKpYxHNf/', type: 'reel' },
  { id: 2, category: 'EDITS', title: 'Vibe Edit', link: 'https://www.instagram.com/reel/DYCpQwvy0Da/', type: 'reel' },
  { id: 3, category: 'EDITS', title: 'Artistic Visuals', link: 'https://www.instagram.com/reel/DWd1AwOkssB/', type: 'reel' },
  { id: 4, category: 'EDITS', title: 'Street Motion', link: 'https://www.instagram.com/reel/DWD1Bzukbmu/', type: 'reel' },
  { id: 5, category: 'EDITS', title: 'Luxury Grade', link: 'https://www.instagram.com/reel/DWDeZR0Ea00/', type: 'reel' },
  
  { id: 6, category: 'GFX / POSTERS', title: 'Futuristic GFX', link: 'https://www.instagram.com/p/DYEn4HEkRo3/', type: 'post' },
  { id: 7, category: 'GFX / POSTERS', title: 'Poster Design', link: 'https://www.instagram.com/p/DX9maDCSS0E/', type: 'post' },
  { id: 8, category: 'GFX / POSTERS', title: 'Brand Poster', link: 'https://www.instagram.com/p/DYCokCNEs9d/', type: 'post' },
  { id: 9, category: 'GFX / POSTERS', title: 'Visual Concept', link: 'https://www.instagram.com/p/DYCBWw9kU3r/', type: 'post' },
  { id: 10, category: 'GFX / POSTERS', title: 'Design Series', link: 'https://www.instagram.com/p/DX_2NJjEnZp/', type: 'post' },
];

function ProjectCard({ project, onClick, index }: { project: typeof projects[0], onClick: () => void, index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group cursor-pointer relative"
      onClick={onClick}
    >
      <div className={cn(
        "relative overflow-hidden rounded-3xl glass border-white/5 group-hover:border-white/20 transition-all duration-700 shadow-2xl bg-black",
        project.type === 'reel' ? "aspect-[9/16]" : "aspect-[4/5]"
      )}>
        {/* Live Instagram Preview on Main Page */}
        <div className={cn(
          "absolute inset-0 transition-opacity duration-1000",
          isLoaded ? "opacity-100" : "opacity-0"
        )}>
          <iframe 
            src={`${project.link.replace(/\/$/, '')}/embed/?utm_source=ig_embed&amp;utm_campaign=loading`}
            className={cn(
              "absolute inset-0 w-full border-none pointer-events-none transition-all duration-1000",
              project.type === 'reel' 
                ? "h-[115%] -top-[7.5%] scale-105" 
                : "h-[140%] -top-[20%] scale-110"
            )}
            title={project.title}
            onLoad={() => setIsLoaded(true)}
            scrolling="no"
          />
        </div>

        {/* Loading / Placeholder State */}
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/[0.02] animate-pulse">
            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center">
              <div className="w-4 h-4 bg-white/20 rounded-full animate-ping" />
            </div>
          </div>
        )}

        {/* Dynamic Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-700" />
        
        {/* Hover Action Indicator */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
           <div className="w-16 h-16 rounded-full glass border-white/20 flex items-center justify-center scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500 group-hover:bg-white group-hover:text-black z-20">
              {project.type === 'reel' ? <Play size={28} fill="currentColor" /> : <Maximize2 size={28} />}
           </div>
        </div>

        {/* Category Tag on Card */}
        <div className="absolute top-6 left-6 z-10 pointer-events-none">
           <div className="glass px-4 py-1.5 rounded-full border-white/10">
              <span className="text-[8px] uppercase tracking-[0.2em] font-bold text-white/70">{project.category}</span>
           </div>
        </div>

        {/* Logo Branding on Card (Top Right) */}
        <div className="absolute top-6 right-6 z-20 scale-75 origin-top-right">
           <Logo showText={false} className="opacity-80" />
        </div>
      </div>

      {/* Content Below Card */}
      <div className="mt-6 px-2 space-y-1">
         <h3 className="text-xl md:text-2xl font-display font-medium tracking-tight group-hover:text-glow transition-all duration-500 leading-tight">
           {project.title}
         </h3>
         <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-widest text-white/30 font-mono">
              {project.type === 'reel' ? 'Cinematic Edit' : 'Brand Identity'}
            </span>
         </div>
      </div>
    </motion.div>
  );
}

export default function ProjectShowcase() {
  const [activeCategory, setActiveCategory] = useState('EDITS');
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const filteredProjects = projects.filter(p => p.category === activeCategory);

  // Prevent scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  return (
    <section className="py-32 relative bg-matte-black/50 overflow-hidden" id="work">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-20 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-[10px] uppercase tracking-[0.6em] text-white/40 mb-6"
          >
            Curated Portfolio
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-display font-medium mb-12 tracking-tighter"
          >
            Digital <span className="text-white/40 italic">Mastery</span>
          </motion.h2>

          {/* Category Filter */}
          <div className="flex items-center gap-6 flex-wrap justify-center p-2 glass rounded-full border-white/5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-10 py-4 rounded-full text-[10px] uppercase font-bold tracking-[0.2em] transition-all duration-500",
                  activeCategory === cat 
                    ? "bg-white text-black shadow-[0_0_30px_rgba(255,255,255,0.3)]" 
                    : "text-white/30 hover:text-white hover:bg-white/5"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
            layout
            className="columns-1 md:columns-2 lg:columns-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <div key={project.id} className="break-inside-avoid mb-8">
                <ProjectCard 
                  project={project} 
                  index={i} 
                  onClick={() => setSelectedProject(project)} 
                />
              </div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {/* Full Screen Immersive Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[6000] flex items-center justify-center overflow-hidden"
            >
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black backdrop-blur-3xl"
                onClick={() => setSelectedProject(null)}
              />
              
              {/* Close Button Top Right */}
              <button 
                onClick={() => setSelectedProject(null)}
                className="fixed top-8 right-8 z-[7000] w-16 h-16 rounded-full glass border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all hover:scale-110 active:scale-95"
              >
                <X size={24} />
              </button>

              <motion.div
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 1.1, opacity: 0 }}
                className="relative w-full h-full flex flex-col md:flex-row shadow-2xl"
              >
                {/* Full View Content */}
                <div className="flex-1 bg-black relative flex items-center justify-center p-4 md:p-12">
                  <div className={cn(
                    "h-full glass rounded-[2rem] overflow-hidden relative shadow-[0_0_100px_rgba(255,255,255,0.05)] border border-white/10 transition-all duration-700 mx-auto",
                    selectedProject.type === 'reel' ? "aspect-[9/16] max-h-[80vh] md:max-h-[90vh]" : "aspect-[4/5] max-h-[80vh] md:max-h-[90vh]"
                  )}>
                    <iframe 
                      src={`${selectedProject.link.replace(/\/$/, '')}/embed/?utm_source=ig_embed&amp;utm_campaign=loading`}
                      className="w-full h-full border-none"
                      title={selectedProject.title}
                      loading="lazy"
                    />
                    
                    {/* Immersive Tag */}
                    <div className="absolute top-8 left-8">
                       <div className="flex items-center gap-3 glass px-6 py-3 rounded-full border-white/10">
                          <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                          <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Immersive View</span>
                       </div>
                    </div>
                  </div>
                </div>

                {/* Vertical Sidebar */}
                <div className="w-full md:w-[450px] p-12 md:p-20 flex flex-col justify-center border-t md:border-t-0 md:border-l border-white/5 bg-matte-black/80 backdrop-blur-2xl">
                   <div className="space-y-12">
                      <Logo className="mb-8 scale-125 origin-left" />
                      <div className="space-y-4">
                         <p className="text-xs uppercase font-mono tracking-[0.5em] text-white/40">{selectedProject.category}</p>
                         <h3 className="text-5xl md:text-7xl font-display font-medium tracking-tighter leading-none">{selectedProject.title}</h3>
                      </div>
                      
                      <div className="space-y-6">
                        <div className="h-[1px] w-20 bg-white/20" />
                        <p className="text-lg text-white/60 leading-relaxed font-light">
                          Exploring the boundaries of digital aesthetics. This piece represents a fusion of high-end motion design and visual storytelling, meticulously crafted for maximum impact.
                        </p>
                      </div>

                      <div className="flex flex-col gap-4">
                        <a 
                          href={selectedProject.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-4 w-full py-6 bg-white text-black rounded-full text-sm font-bold uppercase tracking-[0.2em] hover:shadow-[0_0_50px_rgba(255,255,255,0.2)] hover:scale-[1.02] transition-all"
                        >
                           <Instagram size={20} /> View on Instagram
                        </a>
                        <button 
                          onClick={() => setSelectedProject(null)}
                          className="w-full py-6 glass border-white/5 rounded-full text-sm font-bold uppercase tracking-[0.2em] text-white/40 hover:text-white hover:bg-white/5 transition-all"
                        >
                           Close Preview
                        </button>
                      </div>
                   </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Footer Link to Archive */}
        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           className="mt-20 flex justify-center"
        >
          <a 
            href="#"
            className="group flex flex-col items-center gap-4"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] text-white/30 group-hover:text-white transition-colors duration-500">More creations pending loading</span>
            <div className="w-[1px] h-20 bg-gradient-to-b from-white/20 to-transparent animate-pulse" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

