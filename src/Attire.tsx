import { motion } from 'framer-motion';
import { weddingConfig } from './config/wedding';
import LeafSprig from './LeafSprig';

/** Minimalist editorial line-art for Barong Tagalog & Modern Filipiniana (inspired by the wedding deck). */
function FilipinianaIllustration() {
  return (
    <div className="flex items-end justify-center gap-6 sm:gap-10 py-2" aria-hidden="true">
      {/* Barong Tagalog + Black Pants */}
      <svg
        viewBox="0 0 110 210"
        fill="none"
        className="w-24 sm:w-28 h-auto text-olive-deep"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Collar */}
        <path d="M44 18 L55 24 L66 18 L63 12 L47 12 Z" fill="#FFFDF8" />
        {/* Shoulders & Sleeves */}
        <path d="M44 18 L24 26 L12 88 L26 90 L34 46" />
        <path d="M66 18 L86 26 L98 88 L84 90 L76 46" />
        {/* Shirt Body */}
        <path d="M34 46 L32 108 L78 108 L76 46" fill="#FFFDF8" />
        {/* Placket & Delicate Callado Embroidery */}
        <line x1="55" y1="24" x2="55" y2="76" stroke="#8A6D4B" strokeWidth="1.2" />
        <path
          d="M44 30 L44 74 M66 30 L66 74"
          stroke="#C9AD8C"
          strokeWidth="1.1"
          strokeDasharray="2 3"
        />
        <path
          d="M48 36 L55 42 L62 36 M48 48 L55 54 L62 48 M48 60 L55 66 L62 60"
          stroke="#8A6D4B"
          strokeWidth="1.1"
        />
        {/* Side Slits */}
        <line x1="32" y1="100" x2="32" y2="108" />
        <line x1="78" y1="100" x2="78" y2="108" />
        {/* Black Pants */}
        <path
          d="M36 108 L74 108 L76 198 L58 198 L55 138 L52 198 L34 198 Z"
          fill="#2F3428"
          stroke="#2F3428"
        />
        <line x1="45" y1="116" x2="43" y2="192" stroke="#FCFAF4" strokeWidth="0.7" opacity="0.25" />
        <line x1="65" y1="116" x2="67" y2="192" stroke="#FCFAF4" strokeWidth="0.7" opacity="0.25" />
      </svg>

      {/* Modern Filipiniana Gown (Butterfly Sleeves) */}
      <svg
        viewBox="0 0 130 210"
        fill="none"
        className="w-28 sm:w-32 h-auto text-olive-deep"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Signature Butterfly / Terno Sleeves */}
        <path
          d="M46 28 C 30 8, 16 20, 22 44 C 26 56, 36 58, 44 50"
          fill="#F7E7CE"
          fillOpacity="0.55"
        />
        <path
          d="M84 28 C 100 8, 114 20, 108 44 C 104 56, 94 58, 86 50"
          fill="#F7E7CE"
          fillOpacity="0.55"
        />
        {/* Square / Sweetheart Bodice */}
        <path
          d="M46 28 L52 36 Q 65 40 78 36 L84 28 L82 78 Q 65 82 48 78 Z"
          fill="#F7E7CE"
          fillOpacity="0.45"
        />
        {/* Waist Accent */}
        <path d="M48 78 Q 65 83 82 78" stroke="#8A6D4B" strokeWidth="1.3" />
        {/* Flowing Skirt with Train */}
        <path
          d="M48 78 C 42 118, 30 162, 18 198 C 44 204, 88 204, 116 196 C 100 162, 88 118, 82 78 Z"
          fill="#F7E7CE"
          fillOpacity="0.35"
        />
        {/* Subtle Skirt Drape Lines */}
        <path d="M58 84 C 54 126, 46 164, 40 196" stroke="#C9AD8C" strokeWidth="1.1" />
        <path d="M72 84 C 76 126, 86 164, 96 195" stroke="#C9AD8C" strokeWidth="1.1" />
      </svg>
    </div>
  );
}

export default function Attire() {
  const { theme, guestNote, guestPalette, sponsors } = weddingConfig.attire;

  return (
    <section
      id="attire"
      className="relative py-24 sm:py-28 bg-champagne-soft border-t border-line overflow-hidden scroll-mt-16"
    >
      {/* Richer internal ambient orbs so frosted glass cards visibly refract soft color */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 -left-16 w-88 h-88 rounded-full bg-olive/22 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] rounded-full bg-butter/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 -right-16 w-96 h-96 rounded-full bg-mocha/35 blur-3xl"
      />

      {/* Subtle botanical corners */}
      <LeafSprig className="absolute -top-6 -right-6 w-28 h-40 sm:w-36 sm:h-48 rotate-[210deg] opacity-35 pointer-events-none" />
      <LeafSprig className="absolute -bottom-8 -left-6 w-28 h-40 sm:w-36 sm:h-48 rotate-[25deg] opacity-35 pointer-events-none" />

      <div className="relative z-10 max-w-5xl px-4 sm:px-8 mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-xs tracking-[0.25em] uppercase font-sans text-mocha-deep">
            Theme &amp; Dress Code
          </p>
          <h2 className="mt-2 text-4xl sm:text-5xl font-serif text-olive-deep">{theme}</h2>
          <div className="w-12 h-0.5 bg-mocha mx-auto my-6" />
          <p className="text-sm sm:text-base leading-relaxed font-sans text-stone-600">
            {guestNote}
          </p>
        </motion.div>

        {/* Guest Wedding Color Palette */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {guestPalette.map((swatch, index) => (
            <motion.div
              key={swatch.hex}
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="glass-light rounded-2xl p-3 sm:p-4 text-center transition-shadow hover:shadow-[0_18px_40px_rgba(74,86,53,0.12)]"
            >
              <div
                className="w-full aspect-square rounded-lg border border-black/5 shadow-inner"
                style={{ backgroundColor: swatch.hex }}
                aria-label={`${swatch.name} (${swatch.hex})`}
              />
              <p className="mt-3 font-serif text-base sm:text-lg text-olive-deep">
                {swatch.name}
              </p>
              <p className="mt-0.5 font-sans text-xs tracking-widest uppercase text-stone-500">
                {swatch.hex}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Principal Sponsors Attire Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-14 p-6 sm:p-10 md:p-12 glass-light rounded-2xl"
        >
          {/* Decorative Corner Accents */}
          <div className="absolute top-3.5 left-3.5 w-4 h-4 border-t border-l border-mocha opacity-60" />
          <div className="absolute top-3.5 right-3.5 w-4 h-4 border-t border-r border-mocha opacity-60" />
          <div className="absolute bottom-3.5 left-3.5 w-4 h-4 border-b border-l border-mocha opacity-60" />
          <div className="absolute bottom-3.5 right-3.5 w-4 h-4 border-b border-r border-mocha opacity-60" />

          <div className="text-center mb-8 sm:mb-10">
            <p className="text-xs tracking-[0.2em] uppercase font-sans text-mocha-deep">
              Dress Guide
            </p>
            <h3 className="mt-1 text-2xl sm:text-3xl font-serif text-olive-deep">
              Principal Sponsors Attire
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left: Barong & Filipiniana Line-Art */}
            <div className="flex flex-col items-center">
              <FilipinianaIllustration />
              <p className="mt-3 text-xs tracking-widest uppercase font-sans text-stone-500">
                Barong Tagalog &amp; Modern Filipiniana
              </p>
            </div>

            {/* Right: Ninang & Ninong Details */}
            <div className="space-y-8 text-center md:text-left">
              {/* Ninang */}
              <div>
                <h4 className="text-sm font-semibold tracking-widest uppercase font-sans text-mocha-deep">
                  Color Palette for {sponsors.ninang.title}
                </h4>
                <p className="mt-1 text-sm font-sans text-stone-600">
                  {sponsors.ninang.description}
                </p>
                <div className="mt-4 flex justify-center md:justify-start gap-5">
                  {sponsors.ninang.palette.map((swatch) => (
                    <div key={swatch.hex} className="flex flex-col items-center">
                      <div
                        className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg border border-black/10 shadow-inner"
                        style={{ backgroundColor: swatch.hex }}
                        aria-label={`${swatch.name} (${swatch.hex})`}
                      />
                      <span className="mt-2 font-serif text-sm text-olive-deep">
                        {swatch.name}
                      </span>
                      <span className="font-sans text-[11px] tracking-wider uppercase text-stone-500">
                        {swatch.hex}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="h-px bg-line" />

              {/* Ninong */}
              <div>
                <h4 className="text-sm font-semibold tracking-widest uppercase font-sans text-mocha-deep">
                  For {sponsors.ninong.title}
                </h4>
                <ul className="mt-3 space-y-2 font-sans text-sm sm:text-base text-stone-700">
                  {sponsors.ninong.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-center md:justify-start gap-2.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-olive shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
