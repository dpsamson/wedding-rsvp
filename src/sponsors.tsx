import { motion } from 'framer-motion';
import { weddingConfig } from './config/wedding';
import LeafSprig from './LeafSprig';

// Slow-drifting olive sprigs in the background (butter yellow on olive)
const FloatingAccents = () => {
  const accents = [
    { left: '6%', top: '12%', delay: 0, rotate: -20 },
    { left: '86%', top: '8%', delay: 2, rotate: 25 },
    { left: '12%', top: '72%', delay: 1, rotate: 15 },
    { left: '82%', top: '68%', delay: 3, rotate: -30 },
  ];

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      {accents.map((pos, i) => (
        <motion.div
          key={i}
          className="absolute w-16 h-20 sm:w-20 sm:h-28"
          style={{ left: pos.left, top: pos.top, rotate: pos.rotate }}
          animate={{ y: [0, -18, 0], opacity: [0.18, 0.35, 0.18] }}
          transition={{ duration: 9, repeat: Infinity, delay: pos.delay, ease: 'easeInOut' }}
        >
          <LeafSprig className="w-full h-full" color="#F5E6A3" />
        </motion.div>
      ))}
    </div>
  );
};

export default function Sponsors() {
  const { ninongs, ninangs } = weddingConfig.sponsors;

  const listVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    // Added relative so the absolute background stays inside this section
    <section className="relative py-24 sm:py-32 bg-olive overflow-hidden scroll-mt-16" id="sponsors">
      
      {/* The new moving background layer */}
      <FloatingAccents />

      <div className="relative z-10 max-w-5xl px-8 mx-auto text-center">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-5xl font-serif text-ivory"
        >
          Principal Sponsors
        </motion.h2>

        <div className="relative p-8 md:p-16 bg-paper border border-line shadow-[0_10px_40px_rgba(74,86,53,0.08)] rounded-sm">
          <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-mocha opacity-60"></div>
          <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-mocha opacity-60"></div>
          <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-mocha opacity-60"></div>
          <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-mocha opacity-60"></div>

          <div className="relative grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
            <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-px bg-linear-to-b from-transparent via-line to-transparent -translate-x-1/2"></div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={listVariants} className="flex flex-col">
              <h3 className="mb-8 text-xl font-semibold tracking-widest uppercase text-mocha-deep font-sans">Ninong</h3>
              <motion.ul className="space-y-4" variants={listVariants}>
                {ninongs.map((name, index) => (
                  <motion.li key={index} variants={itemVariants} className="pb-2 mx-4 text-lg border-b border-dotted font-serif text-stone-700 border-stone-300 md:mx-8">
                    {name}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={listVariants} className="flex flex-col">
              <h3 className="mb-8 text-xl font-semibold tracking-widest uppercase text-mocha-deep font-sans">Ninang</h3>
              <motion.ul className="space-y-4" variants={listVariants}>
                {ninangs.map((name, index) => (
                  <motion.li key={index} variants={itemVariants} className="pb-2 mx-4 text-lg border-b border-dotted font-serif text-stone-700 border-stone-300 md:mx-8">
                    {name}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}