import { motion } from 'framer-motion';
import { weddingConfig } from './config/wedding';

export default function Details() {
  const { church, reception } = weddingConfig.venues;
  return (
    // relative z-20 forces this section to layer on top of the scrolling polaroids, hiding them cleanly.
    <section className="relative z-20 py-24 sm:py-32 bg-olive-deep text-ivory overflow-hidden scroll-mt-16" id="details">
      <div className="max-w-6xl px-8 mx-auto">
        
        {/* Main Details Header */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-5xl tracking-wide text-center text-butter font-serif"
        >
          The Details
        </motion.h2>

        {/* Ceremony Section */}
        <div className="grid items-center grid-cols-1 gap-12 mb-24 md:grid-cols-2 md:gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full order-2 md:order-1"
          >
            <img
              src={church.image}
              alt={church.name}
              // aspect-[4/3] guarantees identical dimensions, rounded-2xl gives smooth corners
              className="w-full aspect-[4/3] object-cover rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-butter/20"
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 space-y-4 text-center md:text-left font-sans md:order-2"
          >
            <h3 className="mb-4 text-4xl text-butter font-serif">{church.title}</h3>
            {/* Elegant gold separator line */}
            <div className="w-12 h-[2px] bg-butter mx-auto md:mx-0 mb-6"></div>
            <p className="text-xl tracking-widest uppercase">{church.name}</p>
            <p className="text-stone-300">{church.city}</p>
            <p className="text-sm tracking-widest uppercase text-butter/90">Starts at {church.time}</p>
            <p className="pt-2 text-sm italic text-stone-300/80">{church.note}</p>
          </motion.div>
        </div>

        {/* Reception Section */}
        <div className="grid items-center grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            // Notice md:text-right to mirror the design!
            className="order-1 space-y-4 text-center md:text-right font-sans"
          >
            <h3 className="mb-4 text-4xl text-butter font-serif">{reception.title}</h3>
            <div className="w-12 h-[2px] bg-butter mx-auto md:ml-auto md:mr-0 mb-6"></div>
            <p className="text-xl tracking-widest uppercase">{reception.name}</p>
            <p className="text-stone-300">{reception.city}</p>
            <p className="text-sm tracking-widest uppercase text-butter/90">Starts at {reception.time}</p>
            <p className="pt-2 text-sm italic text-stone-300/80">{reception.note}</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full order-2"
          >
            <img
              src={reception.image}
              alt={reception.name}
              className="w-full aspect-[4/3] object-cover rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-butter/20"
            />
          </motion.div>
        </div>

      </div>
    </section>
  );
}