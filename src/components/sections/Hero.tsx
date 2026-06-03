'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { fadeUp, blurIn, stagger } from '@/lib/motion';

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const videoY  = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const variants = prefersReduced
    ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.3 } } }
    : fadeUp;

  return (
    <section
      ref={ref}
      className="relative min-h-screen bg-forest overflow-hidden flex items-center"
    >
      {/* Noise texture overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '256px',
        }}
      />

      {/* Grid lines subtle */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          backgroundImage:
            'linear-gradient(rgba(169,181,45,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(169,181,45,0.04) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Video — full-screen centered background, parallax */}
      <motion.div
        aria-hidden
        className="absolute inset-0 z-0"
        style={{ y: videoY, opacity }}
      >
        <div className="absolute inset-0 bg-forest/50 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/40 to-forest/30 z-10" />
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="/hero-video.mp4"
          autoPlay
          muted
          loop
          playsInline
          poster="/logo-negro.png"
        />
      </motion.div>

      {/* Content — left aligned */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-16 pt-24">
        <motion.div
          className="max-w-2xl"
          variants={stagger(0.1, 0.15)}
          initial="hidden"
          animate="visible"
        >
          {/* Eyebrow */}
          <motion.p
            variants={prefersReduced ? {} : blurIn}
            className="text-moss text-xs font-semibold uppercase tracking-[0.2em] mb-8"
          >
            Cloud · IA · SaaS · Automatización
          </motion.p>

          {/* Headline */}
          <motion.h1
            variants={variants}
            className="font-display font-extrabold text-ivory leading-[1.0] tracking-tighter text-5xl md:text-7xl lg:text-8xl mb-8 text-balance"
          >
            Tecnología enfocada en{' '}
            <em className="not-italic text-moss">hacer crecer</em>{' '}
            tu negocio
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={variants}
            className="text-ivory/60 text-lg md:text-xl leading-relaxed mb-12 max-w-xl text-balance"
          >
            La diferencia entre un producto que escala y uno que colapsa está en las
            decisiones de arquitectura que se toman desde el inicio.
          </motion.p>

          {/* CTA */}
          <motion.div variants={variants} className="flex flex-wrap gap-4">
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-moss text-forest text-sm font-bold hover:bg-lime transition-colors duration-200 group"
            >
              Hablemos de tu proyecto
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
                viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"
              >
                <path d="M3 8h10M9 4l4 4-4 4"/>
              </svg>
            </a>
            <a
              href="#capacidades"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-ivory/20 text-ivory text-sm font-medium hover:border-ivory/40 transition-colors duration-200"
            >
              Ver capacidades
            </a>
          </motion.div>
        </motion.div>

      </div>

      {/* Scroll indicator — centered at bottom of section */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
      >
        <span className="text-moss/50 text-[10px] uppercase tracking-[0.2em]">scroll</span>
        <motion.div
          className="w-px h-10 bg-gradient-to-b from-moss/60 to-moss/0"
          animate={{ scaleY: [1, 0.4, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
}
