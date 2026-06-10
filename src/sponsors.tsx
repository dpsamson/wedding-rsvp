import { motion } from 'framer-motion';

// Quick sub-component for the floating background elements
const FloatingAccents = () => {
  // Array defining the starting positions and animation delays for 5 floating shapes
  const accents = [
    { left: "10%", top: "20%", delay: 0 },
    { left: "80%", top: "15%", delay: 2 },
    { left: "25%", top: "70%", delay: 1 },
    { left: "75%", top: "80%", delay: 3 },
    { left: "50%", top: "40%", delay: 4 },
  ];

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      {accents.map((pos, i) => (
        <motion.div
          key={i}
          className="absolute w-12 h-12 opacity-20"
          style={{ left: pos.left, top: pos.top }}
          // Floats up and down, and fades in and out slowly
          animate={{ 
            y: [0, -30, 0], 
            opacity: [0.1, 0.3, 0.1],
            rotate: [0, 10, 0] 
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity, 
            delay: pos.delay,
            ease: "easeInOut" 
          }}
        >
          {/* Simple SVG for a Filipiniana-style sun ray / leaf accent */}
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="#D4AF37"/>
          </svg>
        </motion.div>
      ))}
    </div>
  );
};

export default function Sponsors() {
  const ninongs = ["Mr. Juan Dela Cruz", "Mr.", "Mr.", "Mr.", "Mr.", "Mr.", "Mr.", "Mr.", "Mr."];
  const ninangs = ["Ms. Maria Clara", "Ms.", "Ms.", "Ms.", "Ms.", "Ms.", "Ms.", "Ms.", "Ms."];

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
    <div className="relative py-32 bg-[#4a5c50]" id="sponsors">
      
      {/* The new moving background layer */}
      <FloatingAccents />

      <div className="relative z-10 max-w-5xl px-8 mx-auto text-center">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-5xl font-serif text-[#FAFAF5]"
        >
          Principal Sponsors
        </motion.h2>

        <div className="relative p-8 md:p-16 bg-[#fdfdfb] border border-[#e6e6df] shadow-[0_10px_40px_rgba(62,83,64,0.05)] rounded-sm">
          <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-[#D4AF37] opacity-60"></div>
          <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-[#D4AF37] opacity-60"></div>
          <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-[#D4AF37] opacity-60"></div>
          <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-[#D4AF37] opacity-60"></div>

          <div className="relative grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
            <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-[1px] bg-gradient-to-b from-transparent via-[#e6e6df] to-transparent -translate-x-1/2"></div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={listVariants} className="flex flex-col">
              <h3 className="mb-8 text-xl font-semibold tracking-widest uppercase text-[#D4AF37] font-sans">Ninong</h3>
              <motion.ul className="space-y-4" variants={listVariants}>
                {ninongs.map((name, index) => (
                  <motion.li key={index} variants={itemVariants} className="pb-2 mx-4 text-lg border-b border-dotted font-serif text-stone-700 border-stone-300 md:mx-8">
                    {name}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={listVariants} className="flex flex-col">
              <h3 className="mb-8 text-xl font-semibold tracking-widest uppercase text-[#D4AF37] font-sans">Ninang</h3>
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
    </div>
  );
}