'use client';

import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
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

  return (
    <section id="about" className="py-32 px-6 md:px-16 max-w-7xl mx-auto w-full">
      <SectionHeader title="01. About" subtitle="The Architect Behind the Code" />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-start mt-16">
        
        {/* Left: Portrait Placeholder */}
        <div className="md:col-span-5 relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: false, margin: "-10%" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="aspect-[4/5] bg-[#111] relative border border-gold/10 overflow-hidden group"
          >
            <div className="absolute inset-0 noise-bg opacity-30 mix-blend-overlay" />
            {/* Corner accents */}
            <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-gold/50" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-gold/50" />
            
            {/* 
              Untuk menggunakan foto asli:
              1. Simpan foto di /public/images/profile.jpg
              2. Hapus <div> placeholder di bawah
              3. Gunakan komponen <Image /> dari next/image
            */}
            {/* <Image 
              src="/images/profile.jpg" 
              alt="Almas Jinan" 
              fill 
              className="object-cover"
              priority
            /> */}
            
           <Image 
              src="/images/profile.jpeg" 
              alt="Almas Jinan" 
              fill 
              className="object-cover"
              priority
            />
            
            {/* Hover shine */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          </motion.div>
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
