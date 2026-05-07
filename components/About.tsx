'use client';

import { useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'motion/react';
import Image from 'next/image';
import CountUp from './CountUp';

function SectionHeader({ title, subtitle }: { title: string, subtitle?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-10%" });

  return (
    <div ref={ref} className="mb-16 md:mb-24">
      <div className="flex items-center gap-6 overflow-hidden">
        <motion.h2 
          initial={{ y: "100%" }}
          animate={isInView ? { 
            y: 0,
            textShadow: ["0 0 0px rgba(201,168,76,0)", "0 0 20px rgba(201,168,76,0.2)", "0 0 0px rgba(201,168,76,0)"]
          } : { y: "100%" }}
          transition={{ 
            y: { duration: 0.8, ease: [0.33, 1, 0.68, 1] },
            textShadow: { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }}
          className="font-cormorant text-5xl md:text-8xl text-ice font-light tracking-tighter"
        >
          {title}
        </motion.h2>
        <motion.div 
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="h-[1px] bg-gold flex-1 origin-left mt-4"
        />
      </div>
      {subtitle && (
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-mono text-sm tracking-widest uppercase text-gold mt-6"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

export default function About() {
  const stats = [
    { value: 5, suffix: '+', label: 'Years Exp.' },
    { value: 40, suffix: '+', label: 'Projects' },
    { value: 15, suffix: '+', label: 'Clients' },
    { value: 3, suffix: '', label: 'OS Libs' },
  ];

  // 3D Tilt Logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  // Glare effect logic
  const glareOpacity = useTransform(
    [mouseXSpring, mouseYSpring],
    ([xVal, yVal]) => {
      const distance = Math.sqrt((xVal as number) ** 2 + (yVal as number) ** 2);
      return Math.min(distance * 0.8, 0.4);
    }
  );

  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section id="about" className="py-20 md:py-32 px-6 md:px-16 max-w-7xl mx-auto w-full">
      <SectionHeader title="01. About" subtitle="The Architect Behind the Code" />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-start mt-16">
        
        {/* Left: Portrait with 3D Tilt */}
        <div className="md:col-span-12 lg:col-span-5 relative group min-h-[400px] md:min-h-[500px] flex items-center justify-center">
          {/* Main 3D Container with high perspective */}
          <div className="relative w-full max-w-[400px] lg:max-w-none aspect-[4/5] perspective-1200">
            <motion.div 
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              whileTap={{ scale: 0.98 }}
              style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }}
              className="relative w-full h-full cursor-none"
            >
              {/* BACKGLOW: Luxurious gold light pulse behind the card */}
              <motion.div
                style={{
                  transform: "translateZ(-100px)",
                  background: "radial-gradient(circle at center, rgba(212, 175, 55, 0.15) 0%, transparent 70%)",
                  x: useTransform(mouseXSpring, [-0.5, 0.5], ["-40px", "40px"]),
                  y: useTransform(mouseYSpring, [-0.5, 0.5], ["-40px", "40px"]),
                }}
                className="absolute -inset-10 md:-inset-20 blur-[80px] md:blur-[120px] opacity-20 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none"
              />

              {/* THE CARD BODY */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 bg-[#0c0c0c] border border-gold/20 overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* 1. Base Layer: Noise & Deep Vignette */}
                <div 
                  style={{ transform: "translateZ(20px)" }}
                  className="absolute inset-0 noise-bg opacity-40 mix-blend-overlay pointer-events-none" 
                />
                
                {/* 1.5 Image Layer - Full frame, no internal border */}
                <div 
                  style={{ transform: "translateZ(40px)" }}
                  className="absolute inset-0 overflow-hidden"
                >
                  <Image 
                    src="/images/profile.jpeg" 
                    alt="Almas Jinan" 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div 
                  style={{ transform: "translateZ(50px)" }}
                  className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60 pointer-events-none"
                />

                {/* 3. Top Layer: Floating Accents & Corners only (No Text) */}
                <div style={{ transform: "translateZ(140px)" }} className="absolute top-8 left-8 w-12 h-12 border-t border-l border-gold/50" />
                <div style={{ transform: "translateZ(140px)" }} className="absolute bottom-8 right-8 w-12 h-12 border-b border-r border-gold/50" />
                
                {/* 4. Glass Effect Layer */}
                <div 
                  style={{ transform: "translateZ(160px)" }}
                  className="absolute inset-0 border-[0.5px] border-white/5 pointer-events-none m-4 bg-white/[0.01] backdrop-blur-[0.5px]"
                />

                {/* 5. Dynamic Glare Effect */}
                <motion.div
                  style={{
                    background: "radial-gradient(circle at center, rgba(255,255,255,0.12) 0%, transparent 80%)",
                    left: glareX,
                    top: glareY,
                    opacity: glareOpacity,
                    transform: "translateZ(200px) translate(-50%, -50%)",
                  }}
                  className="absolute w-[180%] h-[180%] pointer-events-none mix-blend-soft-light"
                />

                {/* Animated Shine Streak */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1500 ease-in-out pointer-events-none" />
              </motion.div>

              {/* EXTREME DEPTH: Outer floating border */}
              <motion.div
                style={{
                  rotateX,
                  rotateY,
                  transform: "translateZ(120px)",
                  transformStyle: "preserve-3d",
                }}
                className="absolute inset-0 border border-gold/30 pointer-events-none scale-[1.08] transition-all duration-300 group-hover:scale-[1.12]"
              />

              {/* Dynamic Moving Shadow */}
              <motion.div 
                style={{
                  rotateX,
                  rotateY,
                  x: useTransform(mouseXSpring, [-0.5, 0.5], ["50px", "-50px"]),
                  y: useTransform(mouseYSpring, [-0.5, 0.5], ["50px", "-50px"]),
                  transform: "translateZ(-80px)",
                }}
                className="absolute inset-12 bg-black/90 blur-3xl -z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"
              />
            </motion.div>
          </div>
        </div>

        {/* Right: Text & Stats */}
        <div className="md:col-span-12 lg:col-span-7 flex flex-col justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, margin: "-10%" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8 text-lg font-light text-ice/80 leading-relaxed"
          >
            <p>
              I am a Full Stack Developer and UI Engineer based in Tangerang, Indonesia. 
              My expertise lies at the intersection of robust backend architectures and 
              pixel-perfect, award-worthy frontend experiences.
            </p>
            <p>
              With a deep appreciation for minimalist luxury and functional design, I don&apos;t just write code—I craft digital experiences that transcend the ordinary. Every project is an opportunity to solve complex problems with elegant solutions.
            </p>
            
            <blockquote className="border-l-2 border-gold pl-6 py-2 my-8 md:my-12">
              <p className="font-cormorant italic text-2xl md:text-4xl text-ice">
                &quot;Simplicity is the ultimate sophistication.&quot;
              </p>
            </blockquote>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t-[0.5px] border-gold/20">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20, filter: 'blur(5px)' }}
                whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                viewport={{ once: false }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
                whileHover={{ scale: 1.05, x: 5 }}
                className="flex flex-col border-l-[1px] border-gold pl-5 transition-transform"
              >
                <div className="font-cormorant text-[32px] md:text-[32px] font-medium text-gold leading-none flex items-baseline">
                  <CountUp to={stat.value} />
                  <span className="text-2xl ml-1">{stat.suffix}</span>
                </div>
                <span className="font-mono text-[10px] tracking-widest text-ice mt-2 uppercase">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
