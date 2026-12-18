import { motion } from 'framer-motion';
import { weddingConfig } from './config/wedding';
import LeafSprig from './LeafSprig';

export default function Entourage() {
  const { vips, secondarySponsors, groomsmen, bridesmaids, bearers, flowerGirls } =
    weddingConfig.entourage;

  const bestMan = vips[0];
  const maidOfHonor = vips[1];

  return (
    <section
      className="relative py-24 sm:py-32 bg-ivory text-olive-deep overflow-hidden scroll-mt-16"
      id="entourage"
    >
      {/* Abstract Shimmer Background */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(135deg, transparent 20%, rgba(245, 230, 163, 0.35) 50%, transparent 80%)',
          backgroundSize: '300% 300%',
        }}
        animate={{ backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
      />

      {/* Richer internal ambient orbs + subtle botanical corners */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 -left-20 w-96 h-96 rounded-full bg-olive/22 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] rounded-full bg-butter/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 -right-20 w-96 h-96 rounded-full bg-mocha/30 blur-3xl"
      />
      <LeafSprig className="absolute -top-6 -left-6 w-28 h-40 sm:w-36 sm:h-48 rotate-[135deg] opacity-30 pointer-events-none" />
      <LeafSprig className="absolute -bottom-8 -right-6 w-28 h-40 sm:w-36 sm:h-48 -rotate-[35deg] opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-5xl px-4 sm:px-8 mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="mb-12 sm:mb-16"
        >
          <p className="text-xs tracking-[0.25em] uppercase font-sans text-mocha-deep">
            Standing Beside Us
          </p>
          <h2 className="mt-2 text-4xl sm:text-5xl font-serif text-olive-deep">The Entourage</h2>
          <div className="w-12 h-0.5 bg-mocha mx-auto mt-5" />
        </motion.div>

        {/* 1. Best Man & Maid of Honor — Elevated Deep Olive VIP Stationery Cards */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl mx-auto mb-14 sm:mb-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-stretch gap-5 md:gap-6">
            {bestMan && (
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25 }}
                className="relative bg-olive-deep/84 backdrop-blur-xl text-ivory border border-butter/40 rounded-2xl px-7 py-8 sm:py-9 shadow-[0_20px_48px_rgba(74,86,53,0.26),inset_0_1.5px_0_rgba(255,255,255,0.22)] flex flex-col items-center justify-center overflow-hidden"
              >
                {/* Inset stationery frame */}
                <span className="pointer-events-none absolute inset-2.5 rounded-lg border border-butter/25" />
                <LeafSprig
                  className="pointer-events-none absolute -bottom-4 -right-3 w-16 h-24 -rotate-12 opacity-15"
                  color="#F5E6A3"
                />
                <p className="relative text-xs font-semibold tracking-[0.28em] uppercase font-sans text-butter">
                  {bestMan.role}
                </p>
                <div className="relative w-10 h-px bg-butter/55 my-4" />
                <h3 className="relative text-2xl sm:text-[1.7rem] font-serif text-ivory tracking-wide">
                  {bestMan.name}
                </h3>
              </motion.div>
            )}

            {/* Delicate olive-sprig center divider */}
            <div className="flex md:flex-col items-center justify-center gap-3">
              <span className="w-12 h-px md:w-px md:h-10 bg-linear-to-r md:bg-linear-to-b from-transparent via-mocha/70 to-transparent" />
              <LeafSprig className="w-7 h-10 opacity-75" />
              <span className="w-12 h-px md:w-px md:h-10 bg-linear-to-r md:bg-linear-to-b from-transparent via-mocha/70 to-transparent" />
            </div>

            {maidOfHonor && (
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25 }}
                className="relative bg-olive-deep/84 backdrop-blur-xl text-ivory border border-butter/40 rounded-2xl px-7 py-8 sm:py-9 shadow-[0_20px_48px_rgba(74,86,53,0.26),inset_0_1.5px_0_rgba(255,255,255,0.22)] flex flex-col items-center justify-center overflow-hidden"
              >
                {/* Inset stationery frame */}
                <span className="pointer-events-none absolute inset-2.5 rounded-lg border border-butter/25" />
                <LeafSprig
                  className="pointer-events-none absolute -bottom-4 -left-3 w-16 h-24 rotate-12 -scale-x-100 opacity-15"
                  color="#F5E6A3"
                />
                <p className="relative text-xs font-semibold tracking-[0.28em] uppercase font-sans text-butter">
                  {maidOfHonor.role}
                </p>
                <div className="relative w-10 h-px bg-butter/55 my-4" />
                <h3 className="relative text-2xl sm:text-[1.7rem] font-serif text-ivory tracking-wide">
                  {maidOfHonor.name}
                </h3>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* 2. Secondary Sponsors (Candle, Veil, Cord) */}
        <div className="border-t border-line pt-14 sm:pt-16">
          <p className="text-xs tracking-[0.25em] uppercase font-sans text-mocha-deep">
            Secondary Sponsors
          </p>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {secondarySponsors.map((group, idx) => (
              <motion.div
                key={group.role}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative bg-olive/80 backdrop-blur-xl text-ivory border border-white/35 rounded-2xl p-6 shadow-[0_16px_36px_rgba(74,86,53,0.2),inset_0_1.5px_0_rgba(255,255,255,0.28)] flex flex-col items-center overflow-hidden"
              >
                <span className="pointer-events-none absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l border-butter/40" />
                <span className="pointer-events-none absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b border-r border-butter/40" />
                <h3 className="text-sm font-semibold tracking-[0.2em] uppercase font-sans text-butter">
                  {group.role}
                </h3>
                <p className="mt-1 text-xs italic font-serif text-champagne/90">{group.meaning}</p>
                <div className="w-8 h-px bg-butter/45 my-4" />
                <ul className="space-y-1.5 font-serif text-lg text-ivory">
                  {group.members.map((member) => (
                    <li key={member}>{member}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3. Groomsmen & Bridesmaids */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 sm:mt-16 border-t border-line pt-14 sm:pt-16 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
        >
          <div className="glass-light rounded-2xl p-7 sm:p-8">
            <h3 className="mb-6 text-base sm:text-lg font-semibold tracking-widest uppercase text-mocha-deep font-sans">
              Groomsmen
            </h3>
            <ul className="space-y-3 font-serif text-lg sm:text-xl text-stone-700">
              {groomsmen.map((name, i) => (
                <li
                  key={`groomsman-${i}`}
                  className={name === 'TBA' ? 'italic text-stone-400 text-base' : ''}
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-light rounded-2xl p-7 sm:p-8">
            <h3 className="mb-6 text-base sm:text-lg font-semibold tracking-widest uppercase text-mocha-deep font-sans">
              Bridesmaids
            </h3>
            <ul className="space-y-3 font-serif text-lg sm:text-xl text-stone-700">
              {bridesmaids.map((name, i) => (
                <li
                  key={`bridesmaid-${i}`}
                  className={name === 'TBA' ? 'italic text-stone-400 text-base' : ''}
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* 4. Bearers & Flower Girls */}
        <div className="mt-14 sm:mt-16 border-t border-line pt-14 sm:pt-16 space-y-12">
          {/* Ring, Coin & Bible Bearers */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
            {bearers.map((bearer, idx) => (
              <motion.div
                key={bearer.role}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="bg-olive/18 backdrop-blur-xl border border-white/70 ring-1 ring-olive/20 rounded-2xl px-5 py-5 shadow-[0_12px_30px_rgba(74,86,53,0.10),inset_0_1.5px_0_rgba(255,255,255,0.8)]"
              >
                <p className="text-xs font-semibold tracking-[0.2em] uppercase font-sans text-olive-deep/80">
                  {bearer.role}
                </p>
                <p className="mt-2 font-serif text-lg sm:text-xl text-olive-deep">
                  {bearer.name}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Flower Girls */}
          <div>
            <h3 className="mb-6 text-sm sm:text-base font-semibold tracking-[0.25em] uppercase text-mocha-deep font-sans">
              Flower Girls
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {flowerGirls.map((girl, idx) => (
                <motion.div
                  key={girl}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="bg-olive/18 backdrop-blur-xl border border-white/70 ring-1 ring-olive/20 rounded-xl px-4 py-3.5 font-serif text-base sm:text-lg text-olive-deep shadow-[0_10px_24px_rgba(74,86,53,0.09),inset_0_1.5px_0_rgba(255,255,255,0.8)]"
                >
                  {girl}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
