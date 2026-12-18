import { motion } from 'framer-motion';
import { weddingConfig } from './config/wedding';
import LeafSprig from './LeafSprig';

export default function Sponsors() {
  const { subtitle, ninongs, ninangs } = weddingConfig.sponsors;

  // Pair each Ninong with their corresponding Ninang
  const pairs = Array.from({ length: Math.max(ninongs.length, ninangs.length) }, (_, i) => ({
    ninong: ninongs[i] ?? '',
    ninang: ninangs[i] ?? '',
  }));

  return (
    // overflow-x-clip (not overflow-hidden) keeps lg:sticky working cleanly on desktop
    <section
      className="relative py-24 sm:py-32 bg-olive overflow-x-clip scroll-mt-16"
      id="sponsors"
    >
      {/* Rich internal ambient orbs + drifting botanical accents */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-8 -left-16 w-96 h-96 rounded-full bg-butter/22 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] rounded-full bg-champagne/14 blur-3xl" />
        <div className="absolute bottom-12 -right-20 w-96 h-96 rounded-full bg-olive-deep/45 blur-3xl" />
        <motion.div
          className="absolute top-10 right-[6%] w-24 h-36 opacity-20"
          style={{ rotate: 24 }}
          animate={{ y: [0, -14, 0], opacity: [0.14, 0.28, 0.14] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        >
          <LeafSprig className="w-full h-full" color="#F5E6A3" />
        </motion.div>
        <motion.div
          className="absolute bottom-12 left-[4%] w-20 h-32 opacity-20"
          style={{ rotate: -18 }}
          animate={{ y: [0, -12, 0], opacity: [0.12, 0.25, 0.12] }}
          transition={{ duration: 11, delay: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <LeafSprig className="w-full h-full" color="#F5E6A3" />
        </motion.div>
      </div>

      <div className="relative z-10 max-w-6xl px-4 sm:px-8 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-4 lg:sticky lg:top-28 text-center lg:text-left"
          >
            <p className="text-xs tracking-[0.25em] uppercase font-sans text-butter/85">
              With Gratitude
            </p>
            <h2 className="mt-2 text-4xl sm:text-5xl font-serif text-ivory leading-tight">
              Principal Sponsors
            </h2>
            <div className="w-12 h-0.5 bg-butter/60 mx-auto lg:mx-0 my-5" />
            <p className="font-serif italic text-base text-ivory/85 leading-relaxed max-w-sm mx-auto lg:mx-0">
              {subtitle}
            </p>

            {/* Subtle legend & decorative sprig */}
            <div className="mt-7 flex items-center justify-center lg:justify-start gap-3">
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-butter/30 bg-olive-deep/40 text-[11px] tracking-[0.2em] uppercase font-sans text-butter/90">
                Ninong &amp; Ninang
              </span>
            </div>

            <div className="hidden lg:block mt-10 opacity-45 pointer-events-none">
              <LeafSprig className="w-24 h-36 -rotate-12" color="#F7E7CE" />
            </div>
          </motion.div>

          {/* Right Paired Sponsor Cards Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            {pairs.map((pair, index) => (
              <motion.div
                key={`${pair.ninong}-${pair.ninang}-${index}`}
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.45, delay: (index % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group relative px-5 py-5 glass-on-olive rounded-2xl transition-shadow hover:shadow-[0_18px_42px_rgba(34,41,23,0.26)] text-center"
              >
                {/* Delicate luminous corner hairlines */}
                <span className="absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l border-butter/60 rounded-tl-[2px]" />
                <span className="absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b border-r border-butter/60 rounded-br-[2px]" />

                <p className="font-serif text-base sm:text-lg text-ivory leading-snug">
                  {pair.ninong}
                </p>

                <div className="my-2 flex items-center justify-center gap-2.5">
                  <span className="w-6 h-px bg-butter/45" />
                  <span className="font-serif italic text-xs text-butter">&amp;</span>
                  <span className="w-6 h-px bg-butter/45" />
                </div>

                <p className="font-serif text-base sm:text-lg text-ivory leading-snug">
                  {pair.ninang}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
