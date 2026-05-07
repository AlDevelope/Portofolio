'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent, useSpring, AnimatePresence } from 'motion/react';
import { X, Menu } from 'lucide-react';

export default function Nav() {
  const { scrollY, scrollYProgress } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setScrolled(latest > 50);
  });

  const links = ['About', 'Skills', 'Projects', 'Experience', 'Contact'];

  return (
    <motion.nav
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: "-100%", opacity: 0 }
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 bg-[#080808]/80 backdrop-blur-md border-b-[0.5px] border-gold/20 h-[60px] flex items-center justify-between px-6 md:px-10`}
    >
      {/* Luxurious Scroll Progress Bar */}
      <motion.div 
        className="absolute bottom-0 left-0 h-[1.5px] bg-gradient-to-r from-transparent via-gold to-transparent origin-left w-full"
        style={{ scaleX }}
      />
      
      <div className="w-full max-w-none flex justify-between items-center">
        <a href="#" className="font-cormorant text-2xl tracking-widest text-ice font-light magnetic inline-block relative z-50">
          ALMAS<span className="text-gold">.</span>
        </a>
        
        <div className="hidden md:flex gap-8">
          {links.map((link, i) => (
            <a 
              key={i} 
              href={`#${link.toLowerCase()}`}
              className="font-mono text-xs uppercase tracking-[0.2em] text-ice/70 hover:text-gold transition-colors relative group magnetic inline-block p-2"
            >
              {link}
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gold scale-x-0 origin-right transition-transform duration-300 group-hover:scale-x-100 group-hover:origin-left" />
            </a>
          ))}
        </div>

        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden relative z-50 p-2 text-gold focus:outline-none"
        >
          {isOpen ? <X size={28} /> : (
            <div className="flex flex-col gap-1.5 p-1">
              <span className="w-6 h-[1px] bg-gold block" />
              <span className="w-4 h-[1px] bg-gold block ml-auto" />
            </div>
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: "-100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 min-h-screen bg-[#080808] flex flex-col items-center justify-center z-40 px-10"
          >
            <div className="flex flex-col gap-8 text-center">
              {links.map((link, i) => (
                <motion.a
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="font-cormorant text-5xl sm:text-6xl text-ice hover:text-gold transition-colors italic font-light tracking-tighter"
                >
                  {link}
                </motion.a>
              ))}
            </div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="absolute bottom-12 flex flex-col items-center gap-4"
            >
              <div className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent" />
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold/60">Portfolio 2026</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
