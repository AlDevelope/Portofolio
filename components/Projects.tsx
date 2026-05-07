'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useVelocity, useAnimationFrame } from 'motion/react';
import { Github, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'Stok Cafe BSD',
    desc: 'Automated stock management and POS system for food & beverage business. Streamlining operations and inventory precision.',
    tags: ['Next.js', 'Firebase', 'Tailwind', 'Motion'],
    img: 'linear-gradient(to bottom right, #111, #222)',
    link: 'https://stokcafebsd.netlify.app/'
  },
  {
    title: 'Mitra Finance 99',
    desc: 'Financial services directory and consulting platform. Connecting clients with trusted financial partners efficiently.',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Frammotion'],
    img: 'linear-gradient(to bottom left, #1a1a1a, #0a0a0a)',
    link: 'https://mitra-finance-99.vercel.app'
  },
  {
    title: 'Cipher Auth',
    desc: 'OAuth2 microservice. Open source, 1.2k GitHub stars.',
    tags: ['Go', 'Docker', 'Kubernetes'],
    img: 'linear-gradient(to top right, #0f0f0f, #1f1f1f)',
    link: 'https://github.com'
  },
  {
    title: 'LuminAI',
    desc: 'AI content assistant. 800+ active users processing 50k requests/day.',
    tags: ['Python', 'FastAPI', 'OpenAI', 'React'],
    img: 'linear-gradient(to top left, #222, #000)',
    link: 'https://openai.com'
  }
];

function ProjectCard({ project, index, skewX }: { project: any, index: number, skewX: any }) {
  const ref = useRef<HTMLDivElement>(null);
  
  // Microlink logic for automatic screenshots - using a more reliable format
  const screenshotUrl = project.link 
    ? `https://api.microlink.io?url=${encodeURIComponent(project.link)}&screenshot=true&embed=screenshot.url`
    : null;

  // 3D Tilt Effect State
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glareX, setGlareX] = useState(50);
  const [glareY, setGlareY] = useState(50);
  const [glareOpacity, setGlareOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const rY = ((mouseX / width) - 0.5) * 20; // max rotation 20deg
    const rX = ((mouseY / height) - 0.5) * -20;

    setRotateY(rY);
    setRotateX(rX);
    setGlareX((mouseX / width) * 100);
    setGlareY((mouseY / height) * 100);
    setGlareOpacity(1);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlareOpacity(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => project.link && window.open(project.link, '_blank')}
      initial={{ opacity: 0, y: 50, scale: 0.95, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: false, margin: "-5%" }}
      style={{ skewX }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="shrink-0 w-[280px] sm:w-[320px] md:w-[380px] h-[420px] sm:h-[480px] md:h-[520px] rounded-sm perspective-2000 group cursor-pointer mr-10 md:mr-24"
    >
      <motion.div
        animate={{ rotateX, rotateY }}
        transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.5 }}
        className="w-full h-full relative preserve-3d border-[0.5px] border-gold/30 bg-[#121212] flex flex-col overflow-hidden shadow-[30px_30px_90px_rgba(0,0,0,0.6)] rounded-lg"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Dynamic Interactive Glare */}
        <div 
          className="absolute inset-0 pointer-events-none z-50 transition-opacity duration-300 mix-blend-overlay"
          style={{
            opacity: glareOpacity * 0.8,
            background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.4) 0%, transparent 60%)`
          }}
        />

        {/* Persistent Luxury Shine */}
        <motion.div 
          animate={{ x: ["-100%", "200%"], y: ["-100%", "200%"] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-gold/5 to-transparent skew-x-12 z-40"
        />

        {/* Image Display */}
        <div className="h-[55%] w-full relative border-b border-gold/10 overflow-hidden bg-[#0a0a0a]">
          <div className="absolute inset-0 noise-bg opacity-30" />
          
          {/* Automatic Screenshot or Gradient Placeholder */}
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 2 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 bg-cover bg-top" 
            style={{ 
              backgroundImage: screenshotUrl ? `url(${screenshotUrl})` : (project.img || 'none'),
              backgroundSize: 'cover',
              backgroundPosition: 'top'
            }} 
          />
          
          <div className="absolute font-cormorant text-9xl text-ice/5 -bottom-8 -right-4 italic pointer-events-none select-none">
            0{index + 1}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 flex flex-col justify-between relative bg-[#121212]" style={{ transform: 'translateZ(60px)' }}>
          <div>
            <motion.h3 
              animate={glareOpacity ? { color: '#c9a84c', x: 5 } : { color: '#F5F5F0', x: 0 }}
              className="font-cormorant text-3xl text-ice drop-shadow-md transition-all"
            >
              {project.title}
            </motion.h3>
            <p className="font-mono text-xs text-ice/50 mt-2 leading-relaxed max-w-[90%]">{project.desc}</p>
          </div>
          
          <div className="mt-4">
            <div className="flex gap-2 flex-wrap mb-4">
              {project.tags.map((tag: string, i: number) => (
                <motion.span 
                  key={i} 
                  whileHover={{ scale: 1.1, backgroundColor: 'rgba(201, 168, 76, 0.2)', y: -2 }}
                  className="text-[10px] uppercase tracking-[0.1em] font-mono text-gold border-[0.5px] border-gold rounded-full px-[10px] py-[4px] transition-all"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
            <div className="flex gap-4">
              <a href="#" className="text-ice/70 hover:text-gold transition-colors block magnetic p-2 -ml-2"><Github className="w-5 h-5" /></a>
              <a href="#" className="text-ice/70 hover:text-gold transition-colors block magnetic p-2"><ExternalLink className="w-5 h-5" /></a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: targetRef });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-65%"]);
  const springX = useSpring(x, { stiffness: 400, damping: 90 });

  // Scroll velocity skew logic
  const velocity = useVelocity(scrollYProgress);
  const skewX = useTransform(velocity, [-0.5, 0.5], [10, -10]);
  const springSkewX = useSpring(skewX, { stiffness: 100, damping: 30 });

  return (
    <section id="projects" ref={targetRef} className="relative h-[400vh]">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden bg-[#080808]">
        
        <div className="max-w-7xl mx-auto w-full px-6 md:px-16 mb-16 relative z-10">
          <div className="flex items-center gap-6 overflow-hidden">
            <motion.h2 
              initial={{ y: "100%", opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-cormorant text-5xl md:text-8xl text-ice font-light tracking-tighter"
            >
              03. Selected Work
            </motion.h2>
            <motion.div 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4 }}
              className="h-[1px] bg-gold flex-1 origin-left mt-4"
            />
          </div>
        </div>

        <motion.div style={{ x: springX }} className="flex pl-6 md:pl-16 pr-[50vw]">
          {projects.map((proj, i) => (
            <ProjectCard key={i} project={proj} index={i} skewX={springSkewX} />
          ))}
        </motion.div>

        {/* Decorative background lines */}
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gold/5 -translate-y-1/2 pointer-events-none" />
      </div>
    </section>
  );
}
