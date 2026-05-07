'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let current = 0;
    const updateProgress = () => {
      current += Math.random() * 5 + 2;
      if (current >= 100) {
        setProgress(100);
        setTimeout(() => {
          setLoading(false);
          setTimeout(onComplete, 800); // Wait for exit animation
        }, 300);
      } else {
        setProgress(Math.floor(current));
        requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
  }, [onComplete]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
          exit={{ clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[200] flex items-end justify-between p-8 md:p-16 bg-obsidian text-gold overflow-hidden"
        >
          <div className="absolute inset-0 noise-bg opacity-20 pointer-events-none" />
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col"
          >
            <span className="font-mono text-xs tracking-widest text-gold/60 uppercase">Loading Experience</span>
            <span className="font-cormorant text-2xl mt-2 tracking-wide text-ice">Almas Jinan © 2026</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-cormorant text-[12vw] leading-none font-light tracking-tighter"
          >
            {progress}%
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
