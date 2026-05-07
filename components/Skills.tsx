'use client';

import { useRef } from 'react';
import { motion, useInView } from 'motion/react';

const skills = [
  { name: 'React / Next.js', percent: 90 },
  { name: 'TypeScript', percent: 87 },
  { name: 'Node.js', percent: 86 },
  { name: 'PostgreSQL', percent: 80 },
  { name: 'Python', percent: 70 },
  { name: 'CSS / Tailwind', percent: 95 },
];

const tools = ['Git', 'Figma', 'AWS', 'Linux', 'GraphQL', 'Redis', 'Docker', 'WebSockets'];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-10%" });

  return (
    <section id="skills" className="py-32 px-6 md:px-16 max-w-7xl mx-auto w-full overflow-hidden">
      <div className="flex items-center gap-6 overflow-hidden mb-24">
        <motion.div 
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: false, margin: "-10%" }}
          transition={{ duration: 1 }}
          className="h-[1px] bg-gold flex-1 origin-right mt-4"
        />
        <motion.h2 
          initial={{ y: "100%", filter: 'blur(10px)' }}
          whileInView={{ y: 0, filter: 'blur(0px)' }}
          animate={{ y: [0, -5, 0] }}
          viewport={{ once: false, margin: "-10%" }}
          transition={{ 
            y: { 
              duration: 4, 
              repeat: Infinity, 
              ease: "easeInOut",
              times: [0, 0.5, 1]
            }
          }}
          className="font-cormorant text-6xl md:text-8xl text-ice font-light tracking-tighter"
        >
          02. Skills
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-24 relative" ref={ref}>
        {/* Left: Progress Bars */}
        <div className="space-y-10 border-l border-gold/20 pl-8">
          {skills.map((skill, i) => (
            <div key={i} className="relative">
              <div className="flex justify-between items-end mb-3">
                <span className="font-mono text-xs tracking-widest uppercase text-ice/80">{skill.name}</span>
                <span className="font-mono text-xs text-gold">{skill.percent}%</span>
              </div>
              <div className="h-[2px] bg-[#222] w-full relative overflow-hidden">
                <motion.div 
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: skill.percent / 100 } : { scaleX: 0 }}
                  transition={{ duration: 1.5, delay: 0.2 + i * 0.1, ease: [0.25, 1, 0.5, 1] }}
                  className="absolute top-0 left-0 h-full bg-gold origin-left"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Right: 3D Floating Badges */}
        <div className="relative h-[400px] perspective-1000 flex items-center justify-center">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold/5 via-black/0 to-transparent pointer-events-none" />
          
          <div className="flex flex-wrap gap-4 justify-center relative z-10 max-w-sm justify-items-center preserve-3d">
            {tools.map((tool, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, z: -100 }}
                animate={isInView ? { 
                  opacity: 1, 
                  z: 0, 
                  y: [0, -10, 0],
                  rotateX: [0, 5, 0],
                  rotateY: [0, -5, 0]
                } : { opacity: 0, z: -100 }}
                transition={{ 
                  opacity: { duration: 0.5, delay: i * 0.1 },
                  z: { duration: 0.8, delay: i * 0.1, type: "spring" },
                  y: { duration: 3 + (i % 3) * 1, repeat: Infinity, delay: (i % 2) * 0.5, ease: "easeInOut", repeatType: "reverse" },
                  rotateX: { duration: 4 + (i % 2), repeat: Infinity, ease: "easeInOut", repeatType: "reverse" },
                  rotateY: { duration: 5 + (i % 3), repeat: Infinity, ease: "easeInOut", repeatType: "reverse" }
                }}
                whileHover={{ scale: 1.1, rotateX: 10, rotateY: -10, borderColor: '#c9a84c', backgroundColor: 'rgba(201, 168, 76, 0.1)' }}
                className="px-6 py-3 border border-gold/20 rounded-full font-mono text-sm text-ice/80 backdrop-blur-sm bg-obsidian cursor-pointer transition-colors"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {tool}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
