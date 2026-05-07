'use client';

import { motion } from 'motion/react';

export default function Education() {
  const coursework = ['Algorithms', 'Data Structures', 'Networks', 'Software Eng.', 'Database Systems', 'Cyber Security'];
  const certs = ['CompTIA Security+', 'Cisco CCST Cybersecurity', 'Google Cybersecurity Spec.'];

  return (
    <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto w-full">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-4">
          <motion.h2 
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false }}
            transition={{ duration: 0.8 }}
            className="font-cormorant text-5xl md:text-6xl text-ice font-light tracking-tighter mb-4"
          >
            Education &<br/>Certifications
          </motion.h2>
          <motion.div 
             initial={{ scaleX: 0 }} 
             whileInView={{ scaleX: 1 }} 
             viewport={{ once: false }}
             className="w-16 h-[1px] bg-gold origin-left"
          />
        </div>

        <div className="md:col-span-8 flex flex-col gap-12">
          {/* Degree */}
          <motion.div 
            initial={{ opacity: 0, y: 40, scale: 0.95, filter: 'blur(15px)' }}
            whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(0,0,0,0.4)', borderColor: 'rgba(201, 168, 76, 0.4)' }}
            viewport={{ once: false, margin: "-5%" }}
            transition={{ delay: 0.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="p-8 border border-gold/10 bg-[#0a0a0a] relative group overflow-hidden transition-colors"
          >
            <div className="absolute inset-0 bg-gold/5 scale-x-0 origin-left transition-transform duration-700 group-hover:scale-x-100" />
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-6 gap-4">
                <div>
                  <h3 className="font-cormorant text-3xl text-ice group-hover:text-gold transition-colors duration-500">S1 Teknik Informatika</h3>
                  <p className="font-outfit text-ice/60 mt-1">Universitas Pembangunan Jaya</p>
                </div>
                <div className="text-left md:text-right">
                  <span className="font-mono text-gold text-xs tracking-widest block uppercase">2026 – Selesai</span>
                  <span className="font-mono text-ice/40 text-xs italic">Student Athlete / Tech Enthusiast</span>
                </div>
              </div>
              
              <div className="pt-6 border-t border-gold/10">
                <p className="font-mono text-xs uppercase tracking-widest text-ice/40 mb-3">Principal Coursework</p>
                <div className="flex flex-wrap gap-2">
                  {coursework.map((course, i) => (
                    <motion.span 
                      key={i} 
                      whileHover={{ scale: 1.05, borderColor: '#C9A84C', color: '#F5F5F0' }}
                      className="px-3 py-1 bg-[#111] border border-white/5 text-ice/70 text-[11px] rounded-full transition-all"
                    >
                      {course}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
            {/* Elegant Glint Animation */}
            <div className="absolute top-0 -left-[100%] w-[120%] h-full bg-gradient-to-r from-transparent via-white/[0.03] to-transparent -skew-x-12 transition-all duration-1000 group-hover:left-[100%]" />
          </motion.div>

          {/* Certifications */}
          <motion.div 
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <p className="font-mono text-xs uppercase tracking-widest text-gold mb-4 mb-6 flex items-center gap-4">
              Professional Credentials
              <span className="h-[1px] bg-gold/20 flex-1" />
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {certs.map((cert, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ y: -5, borderColor: 'rgba(201, 168, 76, 0.5)', scale: 1.02 }}
                  className="p-5 border border-gold/10 bg-[#0a0a0a] flex items-center justify-center text-center hover:bg-gold/5 transition-all duration-500 relative group overflow-hidden"
                >
                  <span className="font-cormorant italic text-xl text-ice/80 group-hover:text-gold transition-colors">{cert}</span>
                  {/* Micro shimmer */}
                  <div className="absolute top-0 -left-full w-1/2 h-full bg-gradient-to-r from-transparent via-gold/5 to-transparent skew-x-12 group-hover:left-full transition-all duration-1000" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
