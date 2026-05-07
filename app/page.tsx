'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'motion/react';
import Cursor from '@/components/Cursor';
import Loader from '@/components/Loader';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Education from '@/components/Education';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const BackgroundParticles = () => {
  const [particles, setParticles] = useState<{
    x: number;
    y: number;
    opacity: number;
    scale: number;
    animX: number;
    animY: number;
    duration: number;
  }[]>([]);

  const { scrollYProgress } = useScroll();
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, -100]);

  useEffect(() => {
    const data = [...Array(40)].map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      opacity: Math.random() * 0.2, // Reduced opacity for elegance
      scale: Math.random() * 0.4 + 0.3,
      animX: (Math.random() - 0.5) * 100,
      animY: (Math.random() - 0.5) * 100,
      duration: 15 + Math.random() * 20
    }));
    
    const timer = setTimeout(() => setParticles(data), 0);
    return () => clearTimeout(timer);
  }, []);

  if (particles.length === 0) return null;

  return (
    <motion.div style={{ y: yParallax }} className="fixed inset-0 pointer-events-none z-0">
      {particles.map((p, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: p.x + "%", 
            y: p.y + "%", 
            opacity: p.opacity,
            scale: p.scale
          }}
          animate={{
            y: [null, p.animY + "px"],
            x: [null, p.animX + "px"],
            opacity: [p.opacity, p.opacity * 1.5, p.opacity],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute w-1 h-1 bg-gold rounded-full blur-[1.5px]"
        />
      ))}
    </motion.div>
  );
};

const FloatingSocials = () => {
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 200) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  const socials = [
    { label: 'LinkedIn', url: '#' },
    { label: 'Github', url: '#' },
    { label: 'Dribbble', url: '#' }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: hidden ? 0 : 1, x: hidden ? 50 : 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-10 right-6 md:right-16 z-40 hidden md:flex flex-col gap-8 items-center"
    >
      <div className="flex flex-col gap-6">
        {socials.map((s) => (
          <a key={s.label} href={s.url} className="font-mono text-[10px] uppercase tracking-[0.2em] text-ice/30 hover:text-gold transition-all hover:-translate-y-1 vertical-text">
            {s.label}
          </a>
        ))}
      </div>
      <div className="w-[1px] h-20 bg-gold/20" />
    </motion.div>
  );
};

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <main className="min-h-screen bg-[#080808] text-[#F5F5F0] relative">
      <BackgroundParticles />
      <FloatingSocials />
      <Cursor />
      <Loader onComplete={() => setLoading(false)} />
      
      {!loading && (
        <div className="animate-in fade-in duration-1000 w-full relative z-10">
          <Nav />
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Testimonials />
          <Contact />
          <Footer />
        </div>
      )}
    </main>
  );
}
