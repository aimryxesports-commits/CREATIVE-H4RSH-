import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { cn } from '../lib/utils';
import Logo from './Logo';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Identity', href: '#about' },
    { name: 'Works', href: '#work' },
    { name: 'Services', href: '#services' },
    { name: 'Inquire', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-[5000] transition-all duration-500 py-6",
        scrolled ? "bg-matte-black/50 backdrop-blur-xl border-b border-white/5 py-4" : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Logo onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />

        <div className="hidden md:flex items-center gap-8">
           {navItems.map((item) => (
             <a
               key={item.name}
               href={item.href}
               className="text-[10px] uppercase font-bold tracking-[0.3em] text-white/40 hover:text-white transition-colors duration-300"
             >
               {item.name}
             </a>
           ))}
        </div>

        <motion.a
          href="#contact"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-2 bg-white text-black rounded-full text-[10px] font-bold uppercase tracking-widest hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all"
        >
          Work Together
        </motion.a>
      </div>
    </motion.nav>
  );
}
