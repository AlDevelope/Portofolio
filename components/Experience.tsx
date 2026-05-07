'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';

const experiences = [
  {
    year: '2023–Now',
    role: 'Senior Frontend Dev',
    company: 'TechCorp Indonesia',
    desc: 'Led a team of 4 to architect and rebuild the core product using Next.js and Tailwind, reducing bundle size by 40%.'
  },
  {
    year: '2021–2023',
    role: 'Full Stack Dev',
    company: 'Startupku.id',
    desc: 'Built scalable microservices in Node.js, integrated PostgreSQL and Redis. Designed the primary user dashboard.'
  },
  {
    year: '2020–2021',
    role: 'Junior Dev',
    company: 'Freelance',
    desc: 'Delivered custom web applications for 15+ local businesses focusing on performance and accessible design.'
  },
  {
    year: '2019–2020',
    role: 'Intern',
    company: 'Digital Agency Nusantara',
    desc: 'Assisted in front-end deployments and WordPress theme creations. First exposure to professional Git workflows.'
  }
];

export default function Experience() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "100%"]), { stiffness: 200, damping: 40 });

  return (
    <section id="experience" className="py-32 px-6 md:px-16 max-w-5xl mx-auto w-full relative">
      <div className="flex items-center gap-6 overflow-hidden mb-24 md:mb-40">
        <motion.div 
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1 }}
          className="h-[1px] bg-gold flex-1 origin-right mt-4"
        />
        <motion.h2 
          initial={{ y: "100%" }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
          className="font-cormorant text-6xl md:text-8xl text-ice font-light tracking-tighter"
        >
          04. Experience
        </motion.h2>
      </div>

      <div ref={containerRef} className="relative">
        {/* Center Line */}
        <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[1px] bg-gold/10 md:-translate-x-1/2" />
        <motion.div 
          className="absolute left-[20px] md:left-1/2 top-0 w-[1px] bg-gold md:-translate-x-1/2"
          style={{ height: lineHeight }}
        />

        {experiences.map((exp, i) => {
          const isLeft = i % 2 === 0;
          return (
            <div key={i} className={`relative flex items-center justify-start md:justify-between mb-16 md:mb-24 last:mb-0 ${isLeft ? 'md:flex-row-reverse' : ''}`}>
              
              <div className="hidden md:block w-1/2" /> {/* Spacer */}

              {/* Node dot */}
              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ margin: "-20%", once: true }}
                transition={{ type: "spring", delay: 0.2 }}
                className="absolute left-[16px] md:left-1/2 w-[9px] h-[9px] bg-obsidian border-2 border-gold rounded-full md:-translate-x-1/2 z-10 shadow-[0_0_10px_#C9A84C]"
              />

              {/* Content Card */}
              <motion.div 
                initial={{ opacity: 0, x: isLeft ? -50 : 50, scale: 0.9, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
                whileHover={{ scale: 1.02, x: isLeft ? -5 : 5 }}
                viewport={{ margin: "-10%", once: false }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={`w-full md:w-5/12 pl-12 md:pl-0 cursor-default group ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12 text-left'}`}
              >
                <motion.div 
                  className="p-6 border border-transparent group-hover:border-gold/20 group-hover:bg-gold/5 transition-all duration-500 rounded-lg relative overflow-hidden"
                >
                  <span className="font-mono text-gold text-xs tracking-widest uppercase mb-2 block">{exp.year}</span>
                  <h3 className="font-cormorant text-3xl md:text-4xl text-ice mb-1 group-hover:text-gold transition-colors">{exp.role}</h3>
                  <h4 className="font-outfit font-medium text-ice/60 mb-4">{exp.company}</h4>
                  <p className="font-light text-ice/50 text-sm leading-relaxed">{exp.desc}</p>
                  
                  {/* Subtle corner accent on hover */}
                  <div className={`absolute top-0 ${isLeft ? 'right-0' : 'left-0'} w-0 h-0 border-t-2 border-${isLeft ? 'r' : 'l'}-2 border-gold/40 transition-all duration-500 group-hover:w-4 group-hover:h-4`} />
                </motion.div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
