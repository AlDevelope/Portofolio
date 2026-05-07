'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence } from 'motion/react';
import { Github, Linkedin, Twitter, Dribbble, ArrowUpRight } from 'lucide-react';

const AnimatedText = ({ text, className }: { text: string; className?: string }) => {
  const words = text.split(" ");
  
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.1 }}
      className={`inline-block ${className}`}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.25em]">
          <motion.span
            variants={{
              hidden: { y: '100%', opacity: 0 },
              visible: { 
                y: 0, 
                opacity: 1,
                transition: { 
                  duration: 0.8, 
                  ease: [0.33, 1, 0.68, 1],
                  delay: i * 0.1 
                }
              }
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.div>
  );
};

const MagneticButton = ({ children, className, variant = 'primary' }: { children: React.ReactNode, className?: string, variant?: 'primary' | 'outline' | 'ghost' }) => {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x: x * 0.2, y: y * 0.2 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const { x, y } = position;

  const baseStyles = "relative px-8 py-4 rounded-none font-mono text-sm tracking-wider uppercase flex items-center justify-center transition-colors duration-300 overflow-hidden group magnetic";
  const variants = {
    primary: "bg-gold text-obsidian hover:bg-ice",
    outline: "border border-gold/30 text-gold hover:border-gold hover:text-ice bg-transparent",
    ghost: "text-ice hover:text-gold"
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x, y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

export default function Hero() {
  const [titleIdx, setTitleIdx] = useState(0);
  const titles = ["React Developer", "UI Engineer", "Problem Solver", "Open Source Contributor"];
  
  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIdx((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [titles.length]);

  return (
    <section className="relative min-h-screen w-full px-6 md:px-[60px] pt-[100px] md:pt-[120px] pb-10 overflow-hidden">
      {/* 3D Floating Geometric Shape */}
      <div className="absolute right-[100px] top-[150px] w-full max-w-[200px] aspect-square pointer-events-none perspective-1000 hidden md:block">
        <motion.div 
          animate={{ rotateY: 360, rotateX: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="w-full h-full preserve-3d border border-gold/30"
          style={{ transform: 'rotateX(45deg) rotateY(45deg)' }}
        >
        </motion.div>
      </div>

      <div className="w-full relative z-10 grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-10 h-full max-w-none">
        
        {/* Left Column: Hero Text */}
        <div className="flex flex-col">
          <div className="mb-4 overflow-hidden">
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="font-mono text-gold text-[10px] tracking-widest uppercase"
            >
              {`// PORTFOLIO 2026`}
            </motion.p>
          </div>

          <h1 className="font-cormorant font-light text-[52px] sm:text-[72px] md:text-[100px] leading-[0.9] md:leading-[0.85] text-ice mb-8">
            <AnimatedText text="Full Stack" />
            <br />
            <span className="text-gold"><AnimatedText text="Developer" /></span>
          </h1>

          <motion.div 
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, margin: "-10%" }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex-1"
          >
            <p className="text-ice/80 text-lg leading-[1.6] max-w-[450px]">
              Crafting digital experiences that transcend the ordinary. Specializing in high-performance web systems and bespoke UI engineering.
            </p>
            <div className="h-8 mt-4 overflow-hidden relative">
              <AnimatePresence mode="popLayout">
                <motion.p
                  key={titleIdx}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -40, opacity: 0 }}
                  transition={{ duration: 0.5, ease: "backOut" }}
                  className="font-mono text-gold text-sm tracking-wider absolute inset-0"
                >
                  <span className="text-ice/40 mr-2">{'>'}</span> {titles[titleIdx]}
                </motion.p>
              </AnimatePresence>
            </div>
          </motion.div>

          <div className="flex gap-6 mt-10">
            <div className="flex flex-col">
              <p className="font-mono text-[10px] uppercase tracking-widest text-ice/60 mb-3">Featured Project</p>
              <div className="bg-[#121212] border-[0.5px] border-gold/30 rounded px-6 py-6 shadow-[20px_20px_60px_rgba(0,0,0,0.5)] transform transition-transform duration-500 perspective-1000 relative group overflow-hidden max-w-md" style={{ transform: 'perspective(1000px) rotateX(1deg) rotateY(-2deg)' }}>
                {/* Highlight */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                <p className="font-mono text-gold text-[10px] tracking-[0.1em] uppercase">#01 — NEXACOMMERCE</p>
                <h3 className="font-cormorant text-2xl mt-2 mb-2 text-ice font-normal">Enterprise Scale E-commerce</h3>
                <p className="text-[13px] text-ice/70 mb-4 leading-relaxed">Reduced load time by 60% using advanced Redis caching & PostgreSQL optimization for 10k+ concurrent users.</p>
                
                <div className="flex flex-wrap gap-2">
                  {['React', 'Next.js', 'PostgreSQL'].map(tag => (
                    <span key={tag} className="border-[0.5px] border-gold text-gold px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-widest block">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 mt-12 w-full max-w-sm">
            <div className="border-l-[1px] border-gold pl-5 mt-7">
              <p className="font-cormorant text-[32px] font-medium text-gold leading-none">5+</p>
              <p className="font-mono text-[10px] tracking-widest uppercase text-ice mt-2">Years Exp</p>
            </div>
            <div className="border-l-[1px] border-gold pl-5 mt-7">
              <p className="font-cormorant text-[32px] font-medium text-gold leading-none">40+</p>
              <p className="font-mono text-[10px] tracking-widest uppercase text-ice mt-2">Projects</p>
            </div>
          </div>
        </div>

        {/* Right Column: Sidebar Info Grid style */}
        <aside className="border-t md:border-t-0 md:border-l-[0.5px] border-gold/20 pt-10 md:pt-0 md:pl-10 flex flex-col justify-between mt-12 md:mt-0">
          <div>
            <p className="font-mono text-gold text-[10px] tracking-[0.1em] uppercase mb-6">{`// TECHNICAL STACK`}</p>
            <div className="flex flex-wrap gap-2">
              <span className="border-[0.5px] border-gold text-gold px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-widest block bg-gold/10 shadow-[0_0_10px_rgba(201,168,76,0.1)]">CYBER SECURITY</span>
              <span className="border-[0.5px] border-gold text-gold px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-widest block bg-gold/10">TYPESCRIPT</span>
              {['REACT', 'NODE.JS', 'DOCKER', 'POSTGRESQL', 'NEXT.JS'].map(tag => (
                <span key={tag} className="border-[0.5px] border-gold text-gold px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-widest block">{tag}</span>
              ))}
            </div>

            <div className="mt-12">
              <p className="font-mono text-gold text-[10px] tracking-[0.1em] uppercase mb-6">{`// EDUCATION`}</p>
              <div className="mb-6">
                <p className="font-mono text-ice/50 text-[10px] tracking-widest">2023 - 2026 (EXPECTED)</p>
                <p className="font-outfit font-semibold text-ice mt-1 text-sm md:text-base">Universitas Pembangunan Jaya</p>
                <p className="font-cormorant italic text-gold text-sm mt-0.5">S1 Teknik Informatika</p>
              </div>
            </div>

            <div className="mt-12">
              <p className="font-mono text-gold text-[10px] tracking-[0.1em] uppercase mb-6">{`// RECENT EXPERIENCE`}</p>
              
              <div className="mb-6">
                <p className="font-mono text-ice/50 text-[10px] tracking-widest">2023 - PRESENT</p>
                <p className="font-outfit font-semibold text-ice mt-1 text-sm md:text-base">Senior Frontend Developer</p>
                <p className="font-cormorant italic text-gold text-sm mt-0.5">TechCorp Indonesia</p>
              </div>

              <div className="mb-6">
                <p className="font-mono text-ice/50 text-[10px] tracking-widest">2021 - 2023</p>
                <p className="font-outfit font-semibold text-ice mt-1 text-sm md:text-base">Full Stack Developer</p>
                <p className="font-cormorant italic text-gold text-sm mt-0.5">Startupku.id</p>
              </div>
            </div>
          </div>

          <div className="mt-12 md:mt-auto pt-10 border-t border-gold/10 md:border-none">
            <p className="font-mono text-gold text-[10px] tracking-[0.1em] uppercase mb-4">{`// READY TO BUILD?`}</p>
            <h2 className="font-cormorant font-light text-[28px] md:text-[32px] text-ice leading-[1.2]">
              Let&apos;s craft something<br/>remarkable together.
            </h2>
            <p className="font-mono text-[14px] text-ice mt-4">almasjinan.almas@gmail.com</p>
          </div>
        </aside>

      </div>
      
      {/* Scroll indicator - removing for absolute match to structure */}
    </section>
  );
}
