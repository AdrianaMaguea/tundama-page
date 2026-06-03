'use client';

import { useEffect } from 'react';

export default function SmoothScroll() {
  useEffect(() => {
    let lenis: import('lenis').default | null = null;

    async function init() {
      const Lenis = (await import('lenis')).default;
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true });

      function raf(time: number) {
        lenis!.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!mq.matches) init();

    return () => { lenis?.destroy(); };
  }, []);

  return null;
}
