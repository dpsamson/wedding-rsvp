import { motion } from 'framer-motion';
import { weddingConfig } from './config/wedding';

export default function Polaroids() {
  const { moments } = weddingConfig;

  return (
    <section className="bg-[#FAFAF5]/70 backdrop-blur-[1px] relative z-10 overflow-x-clip" id="story">
      {/* Sticky Animated Background Orbs (absolute wrapper avoids adding an extra 100vh blank gap) */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="sticky top-0 w-full h-screen overflow-hidden">
          <motion.div
            className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] bg-[#D4AF37]/10 rounded-full blur-[100px]"
            animate={{ x: [0, 100, 0], y: [0, 100, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute -bottom-[10%] -right-[10%] w-[60vw] h-[60vw] bg-[#4a5c50]/5 rounded-full blur-[120px]"
            animate={{ x: [0, -100, 0], y: [0, -100, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </div>

      {moments.map((moment, i) => (
        <div
          key={moment.id}
          className="h-screen sticky top-0 flex items-center justify-center px-6 relative z-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0, rotate: moment.rotate }}
            viewport={{ once: false, amount: 0.45 }}
            transition={{ type: 'spring', bounce: 0.35 }}
            className="bg-[#fdfdfb] p-3 pb-8 sm:p-4 sm:pb-12 shadow-2xl border border-[#e6e6df] w-[min(22rem,calc(100vw-3rem))] sm:w-96"
            style={{ zIndex: i }}
          >
            <img
              src={moment.img}
              alt={moment.title}
              loading="lazy"
              className="w-full aspect-4/5 max-h-[58vh] object-cover sepia-[0.2]"
            />
            <p className="mt-4 sm:mt-6 font-serif text-xl sm:text-2xl text-center text-[#3E5340]">
              {moment.title}
            </p>
          </motion.div>
        </div>
      ))}
    </section>
  );
}
