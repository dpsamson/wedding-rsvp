import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { weddingConfig } from './config/wedding';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'story', label: 'Our Story' },
  { id: 'attire', label: 'Attire' },
  { id: 'sponsors', label: 'Sponsors' },
  { id: 'entourage', label: 'Entourage' },
  { id: 'details', label: 'Directions' },
] as const;

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pt-3 pointer-events-none">
      {/* Floating Frosted Glass Pill Bar */}
      <nav
        className={`pointer-events-auto relative max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-15 rounded-full flex items-center justify-between transition-all duration-300 overflow-hidden ${
          isScrolled || isMobileMenuOpen
            ? 'glass-nav'
            : 'bg-ivory/35 backdrop-blur-md border border-white/55 shadow-[0_6px_22px_rgba(74,86,53,0.08)]'
        }`}
      >
        {/* Subtle scroll progress hairline along the bottom rim of the glass pill */}
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-linear-to-r from-olive via-mocha to-olive-deep pointer-events-none"
        />

        {/* Monogram */}
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, 'home')}
          className="font-serif text-lg sm:text-xl tracking-widest text-olive-deep hover:opacity-80 transition-opacity pl-1"
        >
          {weddingConfig.couple.monogram}
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 text-xs tracking-widest uppercase font-sans text-olive-deep/90 font-medium">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => scrollToSection(e, link.id)}
              className="relative py-1 hover:text-olive-darker transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-full after:origin-center after:scale-x-0 after:bg-olive-deep after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#rsvp"
            onClick={(e) => scrollToSection(e, 'rsvp')}
            className="px-4 py-2 rounded-full bg-olive-deep/92 backdrop-blur-md border border-white/25 text-ivory font-medium hover:bg-olive-darker transition-all shadow-sm hover:shadow-md"
          >
            RSVP
          </a>
        </div>

        {/* Mobile Quick RSVP + Morphing Animated Hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href="#rsvp"
            onClick={(e) => scrollToSection(e, 'rsvp')}
            className="px-3.5 py-1.5 rounded-full bg-olive-deep/92 border border-white/25 text-ivory text-xs font-sans font-medium tracking-widest uppercase hover:bg-olive-darker transition-colors shadow-xs"
          >
            RSVP
          </a>
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            className="relative flex flex-col items-center justify-center w-10 h-10 rounded-full bg-white/55 backdrop-blur-md border border-white/80 text-olive-deep shadow-xs hover:bg-white/80 transition-colors"
          >
            <motion.span
              animate={isMobileMenuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 26 }}
              className="block w-4.5 h-[1.75px] rounded-full bg-current origin-center"
            />
            <motion.span
              animate={isMobileMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.18 }}
              className="block w-4.5 h-[1.75px] rounded-full bg-current my-[3.5px] origin-center"
            />
            <motion.span
              animate={isMobileMenuOpen ? { rotate: -45, y: -5.5 } : { rotate: 0, y: 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 26 }}
              className="block w-4.5 h-[1.75px] rounded-full bg-current origin-center"
            />
          </motion.button>
        </div>
      </nav>

      {/* Detached Frosted Glass Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto md:hidden max-w-6xl mx-auto mt-2.5 rounded-2xl glass-nav overflow-hidden"
          >
            <div className="flex flex-col px-5 py-3 space-y-0.5 font-sans text-xs tracking-widest uppercase text-olive-deep font-medium">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.22, delay: idx * 0.035 }}
                  onClick={(e) => scrollToSection(e, link.id)}
                  className="py-3 px-2 rounded-lg border-b border-olive-deep/10 last:border-b-0 flex items-center justify-between hover:bg-white/40 transition-colors"
                >
                  <span>{link.label}</span>
                  <span className="text-mocha-deep text-[10px]">→</span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
