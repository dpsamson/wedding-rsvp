import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { weddingConfig } from './config/wedding';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'story', label: 'Our Story' },
  { id: 'details', label: 'Details' },
  { id: 'attire', label: 'Attire' },
  { id: 'logistics', label: 'Directions' },
  { id: 'sponsors', label: 'Sponsors' },
  { id: 'entourage', label: 'Entourage' },
] as const;

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 32);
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
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? 'bg-ivory/85 backdrop-blur-md shadow-sm border-b border-line/80'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
        {/* Monogram */}
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, 'home')}
          className="font-serif text-xl tracking-widest text-olive-deep hover:opacity-80 transition-opacity"
        >
          {weddingConfig.couple.monogram}
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 text-xs tracking-widest uppercase font-sans text-stone-700">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => scrollToSection(e, link.id)}
              className="hover:text-olive-deep transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#rsvp"
            onClick={(e) => scrollToSection(e, 'rsvp')}
            className="px-4 py-2 rounded-full bg-olive-deep text-ivory font-medium hover:bg-olive-darker transition-colors shadow-xs"
          >
            RSVP
          </a>
        </div>

        {/* Mobile Quick RSVP + Hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href="#rsvp"
            onClick={(e) => scrollToSection(e, 'rsvp')}
            className="px-3.5 py-2 rounded-full bg-olive-deep text-ivory text-xs font-sans font-medium tracking-widest uppercase hover:bg-olive-darker transition-colors"
          >
            RSVP
          </a>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            className="flex items-center justify-center w-11 h-11 rounded-full text-olive-deep hover:bg-stone-200/60 transition-colors"
          >
            {isMobileMenuOpen ? (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t border-line/80 bg-ivory/95 backdrop-blur-md"
          >
            <div className="flex flex-col px-6 py-4 space-y-1 font-sans text-xs tracking-widest uppercase text-stone-700">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => scrollToSection(e, link.id)}
                  className="py-3 border-b border-stone-200/60 last:border-b-0 hover:text-olive-deep transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
