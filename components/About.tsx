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
          className="font-cormorant text-6xl md:text-8xl text-ice font-light tracking-tighter"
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
    <section id="about" className="py-32 px-6 md:px-16 max-w-7xl mx-auto w-full">
      <SectionHeader title="01. About" subtitle="The Architect Behind the Code" />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-start mt-16">
        
        {/* Left: Portrait with 3D Tilt */}
        <div className="md:col-span-5 relative perspective-1000">
          <motion.div 
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }}
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: false, margin: "-10%" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="aspect-[4/5] bg-[#0c0c0c] relative border border-gold/20 overflow-hidden group cursor-none"
          >
            {/* Base noise with slight depth */}
            <div 
              style={{ transform: "translateZ(20px)" }}
              className="absolute inset-0 noise-bg opacity-20 mix-blend-overlay" 
            />
            
            {/* Corner accents - High depth */}
            <div style={{ transform: "translateZ(120px)" }} className="absolute top-6 left-6 w-10 h-10 border-t-2 border-l-2 border-gold/60" />
            <div style={{ transform: "translateZ(120px)" }} className="absolute bottom-6 right-6 w-10 h-10 border-b-2 border-r-2 border-gold/60" />
            
            {/* Portrait Indicator / Placeholder */}
            <div style={{ transform: "translateZ(60px)" }} className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <span className="font-cormorant text-3xl text-gold/40 italic block">Almas Jinan</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold/20 mt-2 block italic">Lead Architect</span>
              </div>
            </div>
            
            {/* Depth Overlay */}
            <div style={{ transform: "translateZ(40px)" }} className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-transparent pointer-events-none" />

            {/* Dynamic Glare Effect - Darker shade for white backgrounds */}
            <motion.div
              style={{
                background: "radial-gradient(circle at center, rgba(0, 0, 0, 0.3) 0%, transparent 80%)",
                left: glareX,
                top: glareY,
                opacity: glareOpacity,
                transform: "translateZ(150px) translate(-50%, -50%)",
              }}
              className="absolute w-[200%] h-[200%] pointer-events-none"
            />

            {/* Subtle light streak that fast-animates on hover */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-[100%] transition-transform duration-1000 pointer-events-none" />
          </motion.div>

          {/* Floating Shadow - Negative Depth (Darker) */}
          <motion.div 
            style={{
              rotateX,
              rotateY,
              x: useTransform(mouseXSpring, [-0.5, 0.5], ["30px", "-30px"]),
              y: useTransform(mouseYSpring, [-0.5, 0.5], ["30px", "-30px"]),
            }}
            className="absolute -inset-10 bg-black/60 -z-10 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
        </div>

        {/* Right: Text & Stats */}
        <div className="md:col-span-7 flex flex-col justify-center">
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
            
            <blockquote className="border-l-2 border-gold pl-6 py-2 my-12">
              <p className="font-cormorant italic text-3xl md:text-4xl text-ice">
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
