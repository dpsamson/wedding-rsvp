import { motion } from 'framer-motion';
import church from './assets/church.jpg';
import venue from './assets/venue.jpg';

export default function Details() {
  return (
    // relative z-20 forces this section to layer on top of the scrolling polaroids, hiding them cleanly.
    <div className="relative z-20 py-32 bg-[#4a5c50] text-[#FAFAF5] overflow-hidden" id="details">
      <div className="max-w-6xl px-8 mx-auto">
        
        {/* Main Details Header */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-5xl tracking-wide text-center text-[#fcebaf] font-['Playfair_Display']"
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
              src={church}
              alt="Church"
              // aspect-[4/3] guarantees identical dimensions, rounded-2xl gives smooth corners
              className="w-full aspect-[4/3] object-cover rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-[#fcebaf]/20"
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 space-y-4 text-center md:text-left font-['Inter'] md:order-2"
          >
            <h3 className="mb-4 text-4xl text-[#fcebaf] font-['Playfair_Display']">The Ceremony</h3>
            {/* Elegant gold separator line */}
            <div className="w-12 h-[2px] bg-[#fcebaf] mx-auto md:mx-0 mb-6"></div>
            <p className="text-xl tracking-widest uppercase">San Roque Parish Church</p>
            <p className="text-stone-300">San Pablo City, Laguna</p>
            <p className="pt-4 text-sm italic text-stone-400">Please arrive by ---- PM</p>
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
            className="order-1 space-y-4 text-center md:text-right font-['Inter']"
          >
            <h3 className="mb-4 text-4xl text-[#fcebaf] font-['Playfair_Display']">The Reception</h3>
            <div className="w-12 h-[2px] bg-[#fcebaf] mx-auto md:ml-auto md:mr-0 mb-6"></div>
            <p className="text-xl tracking-widest uppercase">Auravel Grande Hotel & Resort</p>
            <p className="text-stone-300">San Pablo City, Laguna</p>
            <p className="pt-4 text-sm italic text-stone-400">*some type of msg</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full order-2"
          >
            <img
              src={venue}
              alt="Reception"
              className="w-full aspect-[4/3] object-cover rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-[#fcebaf]/20"
            />
          </motion.div>
        </div>

      </div>
    </div>
  );
}