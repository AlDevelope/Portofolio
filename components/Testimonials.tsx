'use client';

import { motion } from 'motion/react';

const testimonials = [
  {
    quote: "Working with Almas was a revelation. He doesn't just write code; he builds digital art. Our platform's performance skyrocketed.",
    name: "Sarah Jenkins",
    role: "CTO",
    company: "Nexus Dynamics"
  },
  {
    quote: "His attention to detail is unmatched. The dashboard he architected for us became the gold standard for our entire product line.",
    name: "Arief Budiman",
    role: "Product Lead",
    company: "FinTech ID"
  },
  {
    quote: "A rare mix of deep technical backend knowledge and a flawless eye for frontend aesthetics. Worth every penny.",
    name: "Elena Rostova",
    role: "Founder",
    company: "LuminAI"
  }
];

export default function Testimonials() {
  return (
    <section className="py-32 px-6 md:px-16 max-w-7xl mx-auto w-full relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-32 bg-gradient-to-b from-transparent to-gold/20" />
      
      <div className="text-center mb-24 mt-16">
        <motion.h2 
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: false, margin: "-10%" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="font-cormorant text-5xl md:text-7xl text-ice font-light tracking-tighter"
        >
          Words of <span className="italic text-gold">Praise</span>
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((test, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9, y: 50, filter: 'blur(15px)' }}
            whileInView={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, margin: "-10%" }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="p-8 bg-[#0a0a0a] border border-gold/5 border-l-2 hover:border-l-gold transition-all duration-500 hover:-translate-y-2 group"
          >
            <div className="text-gold opacity-30 mb-6 font-cormorant text-6xl leading-none">&quot;</div>
            <p className="font-cormorant italic text-xl md:text-2xl text-ice/80 leading-relaxed mb-8">
              {test.quote}
            </p>
            <div className="mt-auto">
              <h4 className="font-outfit text-ice font-medium uppercase tracking-widest text-xs mb-1 group-hover:text-gold transition-colors">{test.name}</h4>
              <p className="font-mono text-ice/40 text-[10px] uppercase tracking-widest">{test.role}, {test.company}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
