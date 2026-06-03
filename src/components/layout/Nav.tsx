'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const links = [
  { href: '#capacidades', label: 'Capacidades' },
  { href: '#servicios',   label: 'Servicios'   },
  { href: '#proceso',     label: 'Proceso'     },
  { href: '#casos',       label: 'Casos'       },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      className="fixed top-0 inset-x-0 z-50"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
    >
      {/* Scrolled backdrop */}
      <motion.div
        className="absolute inset-0 border-b border-ivory/5"
        animate={{
          backgroundColor: scrolled ? 'rgba(36,53,13,0.85)' : 'rgba(36,53,13,0)',
          backdropFilter: scrolled ? 'blur(16px)' : 'blur(0px)',
        }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      />

      <div className="relative mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-16">
        <nav className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <motion.a
            href="/"
            aria-label="Tundama Labs — inicio"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <img
              src="/logo-blanco.png"
              alt="Tundama Labs"
              className="h-8 w-auto"
              width="120"
              height="32"
            />
          </motion.a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-6">
            {links.map(({ href, label }, i) => (
              <motion.li
                key={href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.35 + i * 0.08, ease: 'easeOut' }}
              >
                <NavLink href={href}>{label}</NavLink>
              </motion.li>
            ))}
          </ul>

          {/* CTA */}
          <motion.a
            href="#contacto"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-moss text-forest text-base font-bold relative overflow-hidden group"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.7, ease: 'easeOut' }}
            whileHover="hover"
            whileTap="tap"
          >
            {/* Shimmer sweep */}
            <motion.span
              aria-hidden
              className="absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
              variants={{
                hover: { x: ['−100%', '160%'], transition: { duration: 0.55, ease: 'easeInOut' } },
                tap:   {},
              }}
              initial={{ x: '-100%' }}
            />

            {/* Label */}
            <motion.span
              className="relative"
              variants={{
                hover: { scale: 1.05 },
                tap:   { scale: 0.96 },
              }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >
              Hablemos
            </motion.span>

            {/* Arrow that slides right */}
            <motion.svg
              className="relative w-4 h-4"
              viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"
              variants={{
                hover: { x: 4 },
                tap:   { x: 1 },
              }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >
              <path d="M3 8h10M9 4l4 4-4 4"/>
            </motion.svg>
          </motion.a>

          {/* Mobile toggle */}
          <motion.button
            className="md:hidden p-2 text-ivory"
            aria-label="Abrir menú"
            onClick={() => setOpen(v => !v)}
            whileTap={{ scale: 0.9 }}
          >
            <motion.svg
              width="24" height="24" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2"
            >
              <motion.line
                x1="3" y1="6" x2="21" y2="6"
                animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3 }}
              />
              <motion.line
                x1="3" y1="12" x2="21" y2="12"
                animate={open ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.2 }}
              />
              <motion.line
                x1="3" y1="18" x2="21" y2="18"
                animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.svg>
          </motion.button>
        </nav>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="md:hidden absolute top-full inset-x-0 bg-forest/95 backdrop-blur-lg border-t border-ivory/10"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ overflow: 'hidden' }}
          >
            <ul className="flex flex-col px-6 py-6 gap-1">
              {links.map(({ href, label }, i) => (
                <motion.li
                  key={href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                >
                  <a
                    href={href}
                    className="block py-3 text-ivory/80 hover:text-ivory text-lg font-medium transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    {label}
                  </a>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: links.length * 0.06, duration: 0.3 }}
                className="pt-4"
              >
                <a
                  href="#contacto"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-moss text-forest text-sm font-bold"
                  onClick={() => setOpen(false)}
                >
                  Hablemos
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <motion.a
      href={href}
      className="group relative inline-flex items-center px-4 py-2 text-base font-semibold rounded-full overflow-hidden"
      whileHover="hover"
      whileTap="tap"
      initial="rest"
      animate="rest"
    >
      {/* Moss pill that scales in from center */}
      <motion.span
        aria-hidden
        className="absolute inset-0 rounded-full bg-moss/20"
        variants={{
          rest:  { scale: 0,    opacity: 0 },
          hover: { scale: 1,    opacity: 1 },
          tap:   { scale: 0.95, opacity: 1 },
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 24 }}
      />

      {/* Text: always visible via CSS, lifts + scales via Framer Motion */}
      <motion.span
        className="relative text-ivory/70 group-hover:text-lime transition-colors duration-200"
        variants={{
          rest:  { y: 0,  scale: 1    },
          hover: { y: -2, scale: 1.06 },
          tap:   { y: 0,  scale: 0.97 },
        }}
        transition={{ type: 'spring', stiffness: 380, damping: 22 }}
      >
        {children}
      </motion.span>
    </motion.a>
  );
}
