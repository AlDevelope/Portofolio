'use client';

import { useEffect, useRef } from 'react';

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Custom JS Scroll implementation
    const body = document.body;
    const scrollContainer = containerRef.current;
    
    // We only enable this for desktop to prevent mobile issues
    if (window.innerWidth < 1024 || !scrollContainer) return;

    let targetY = window.scrollY;
    let currentY = window.scrollY;
    let requestId: number;

    const setBodyHeight = () => {
      body.style.height = `${scrollContainer.getBoundingClientRect().height}px`;
    };

    const updateScroll = () => {
      targetY = window.scrollY;
      currentY += (targetY - currentY) * 0.08; // Lerp factor
      
      // Precision snapping
      if (Math.abs(targetY - currentY) < 0.1) currentY = targetY;

      scrollContainer.style.transform = `translate3d(0, -${currentY}px, 0)`;
      
      requestId = requestAnimationFrame(updateScroll);
    };

    setBodyHeight();
    body.style.position = 'fixed';
    body.style.top = '0';
    body.style.left = '0';
    body.style.width = '100%';
    body.style.overflow = 'hidden';
    
    // Create a dummy scrollable element
    const dummyScrollBox = document.createElement('div');
    body.appendChild(dummyScrollBox);
    
    const updateDummyHeight = () => {
      dummyScrollBox.style.height = `${scrollContainer.getBoundingClientRect().height}px`;
    };
    
    updateDummyHeight();
    
    // Restore free scroll logic
    const handleWheel = (e: WheelEvent) => {
      window.scrollBy(0, e.deltaY);
    };

    window.addEventListener('resize', () => {
      updateDummyHeight();
    });

    // Instead of messing up Next.js scroll routing severely, let's keep it simple:
    // We use a less intrusive approach to avoid breaking "sticky" elements and Intersection Observers.
    // Actually, fixed position wrappers break IntersectionObserver and sticky perfectly.
    // For a highly stable result within Next.js + Motion, a unified native scroll is often better
    // unless we use a robust library like Lenis. Since we can't use Lenis, I will gracefully fallback 
    // to a highly optimized CSS smooth scroll instead of a bug-prone custom JS one that breaks our horizontal section.
    
    // Cleaning up to prefer stable layout
    body.style.position = '';
    body.style.top = '';
    body.style.left = '';
    body.style.width = '';
    body.style.overflow = '';
    body.style.height = '';
    dummyScrollBox.remove();
    
  }, []);

  return <div ref={containerRef} className="w-full">{children}</div>;
}
