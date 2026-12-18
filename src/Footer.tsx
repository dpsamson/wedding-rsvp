import { motion } from 'framer-motion';
import { weddingConfig } from './config/wedding';
import LeafSprig from './LeafSprig';

export default function Footer() {
  const { couple, date, venues } = weddingConfig;

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="relative bg-olive-deep text-ivory border-t border-mocha/30 py-16 px-6 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto flex flex-col items-center text-center"
      >
        {/* Monogram Crest flanked by olive sprigs */}
        <div className="flex items-center gap-4 mb-6">
          <LeafSprig className="w-10 h-14 -rotate-[60deg] opacity-80" color="#C9AD8C" />
          <div className="relative flex items-center justify-center w-24 h-24 rounded-full border border-mocha/60 bg-ivory/10 backdrop-blur-md shadow-inner">
            <div className="absolute inset-1.5 rounded-full border border-mocha/30" />
            <span className="font-serif text-2xl tracking-widest text-butter pl-[0.12em] translate-x-[1px]">
              {couple.monogram}
            </span>
          </div>
          <LeafSprig className="w-10 h-14 rotate-[60deg] -scale-x-100 opacity-80" color="#C9AD8C" />
        </div>

        <p className="font-serif text-xl sm:text-2xl tracking-wide text-butter">
          {date.longDisplay}
        </p>
        <p className="mt-1 font-sans text-xs sm:text-sm tracking-widest uppercase text-stone-300">
          {venues.church.city}
        </p>

        {couple.hashtag && (
          <p className="mt-4 font-sans text-xs tracking-[0.2em] uppercase text-butter/80">
            {couple.hashtag}
          </p>
        )}

        {/* Quick Links */}
        <div className="mt-8 pt-6 border-t border-ivory/15 w-full max-w-md flex flex-wrap justify-center gap-x-6 gap-y-2 font-sans text-xs tracking-widest uppercase text-stone-300">
          <a href="#home" onClick={(e) => scrollToSection(e, 'home')} className="hover:text-butter transition-colors">
            Top
          </a>
          <a href="#attire" onClick={(e) => scrollToSection(e, 'attire')} className="hover:text-butter transition-colors">
            Attire
          </a>
          <a href="#sponsors" onClick={(e) => scrollToSection(e, 'sponsors')} className="hover:text-butter transition-colors">
            Sponsors
          </a>
          <a href="#details" onClick={(e) => scrollToSection(e, 'details')} className="hover:text-butter transition-colors">
            Directions
          </a>
          <a href="#rsvp" onClick={(e) => scrollToSection(e, 'rsvp')} className="hover:text-butter transition-colors">
            RSVP
          </a>
        </div>

        <p className="mt-6 font-sans text-xs text-stone-400">
          With love, {couple.displayName}
        </p>
      </motion.div>
    </footer>
  );
}
