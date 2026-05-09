/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import BackgroundEffects from './components/BackgroundEffects';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Tools from './components/Tools';
import Services from './components/Services';
import Pricing from './components/Pricing';
import ProjectShowcase from './components/ProjectShowcase';
import Archive from './components/Archive';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="relative selection:bg-white selection:text-black">
      <CustomCursor />
      
      <AnimatePresence mode="wait">
        {loading && (
          <LoadingScreen onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {!loading && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="relative"
        >
          {/* Global Ambient Background Effects */}
          <BackgroundEffects />
          
          {/* Subtle noise grain texture overlay */}
          <div className="grain" />
          
          <Navbar />
          
          <div className="relative z-10">
            <Hero />
            <About />
            <Tools />
            <Services />
            <Pricing />
            <ProjectShowcase />
            <Archive />
            <Testimonials />
            <Contact />
          </div>

          <footer className="py-12 border-t border-white/5 bg-matte-black relative z-10 overflow-hidden">
             <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 opacity-30 text-[10px] uppercase font-mono tracking-[0.4em]">
                <p>© 2026 CREATIVE HARSH. ALL RIGHTS RESERVED.</p>
                <div className="flex gap-8">
                   <span>DESIGNED FOR CINEMA</span>
                   <span>OPTIMIZED FOR EXPERIENCE</span>
                </div>
             </div>
             
             {/* Bottom glow */}
             <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80vw] h-24 bg-white/5 blur-[80px] rounded-full pointer-events-none" />
          </footer>
        </motion.main>
      )}
    </div>
  );
}

