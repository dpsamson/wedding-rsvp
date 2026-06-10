import { motion } from 'framer-motion';
import maidofhonor from './assets/women.png';
import bestman from './assets/men.png';

export default function Entourage() {
  const vips = [
    { role: "Best Man", name: "Kian Tamia Samson" },
    { role: "Maid of Honor", name: "Kian Tamia Samson" }
  ];

  const groomsmen = ["Kian Tamia Samson", "Kian Tamia Samson", "Kian Tamia Samson", "Kian Tamia Samson"];
  const bridesmaids = ["Kian Tamia Samson", "Kian Tamia Samson", "Kian Tamia Samson", "Kian Tamia Samson"];

  return (
    <div className="relative py-32 bg-[#FAFAF5] text-[#3E5340] overflow-hidden" id="entourage">
      
      {/* Abstract Shimmer Background */}
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, transparent 20%, rgba(240, 195, 48, 0.15) 50%, transparent 80%)',
          backgroundSize: '300% 300%',
        }}
        animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      />

      <div className="relative z-10 max-w-6xl px-8 mx-auto text-center">
        <h2 className="mb-16 text-5xl font-serif text-[#3E5340]">The Entourage</h2>

        {/* Distinct Design for Best Man & Maid of Honor */}
        <div className="flex flex-col items-center justify-center gap-12 mb-20 md:flex-row">
          {vips.map((vip, i) => (
            <motion.div key={i} whileHover={{ scale: 1.02 }} className="flex flex-col items-center">
              
              {/* Clean arch frame with centered Filipiniana SVG Crest */}
              <div className="relative flex items-center justify-center w-64 h-80 mb-6 bg-[#fdfdfb] rounded-t-full border-4 border-[#D4AF37]/50 shadow-xl overflow-hidden">
                
                {vip.role === "Maid of Honor" ? (
                  <img src={maidofhonor} alt="Maid of Honor" className="w-full h-full object-cover" />
                ) : vip.role === "Best Man" ? (
                  <img src={bestman} alt="Best Man" className="w-full h-full object-cover" />
                ) : (
                  <svg viewBox="0 0 100 100" className="w-24 h-24 text-[#D4AF37] opacity-60" fill="currentColor">
                    <path d="M50 0L54 35L85 15L65 46L100 50L65 54L85 85L54 65L50 100L46 65L15 85L35 54L0 50L35 46L15 15L46 35L50 0Z" />
                    <circle cx="50" cy="50" r="15" fill="#fdfdfb" stroke="currentColor" strokeWidth="4"/>
                  </svg>
                )}

              </div>

              {/* Name and Role */}
              <h3 className="mb-1 text-2xl font-serif text-[#3E5340]">{vip.name}</h3>
              <p className="text-sm tracking-widest uppercase font-sans text-stone-500">{vip.role}</p>
            </motion.div>
          ))}
        </div>

        {/* Groomsmen & Bridesmaids List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 border-t border-stone-300 pt-16">
          <div>
            <h3 className="mb-8 text-xl font-semibold tracking-widest uppercase text-[#3E5340] font-sans">Groomsmen</h3>
            <ul className="space-y-4 font-serif text-xl text-stone-700">
              {groomsmen.map((name, i) => <li key={i}>{name}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="mb-8 text-xl font-semibold tracking-widest uppercase text-[#3E5340] font-sans">Bridesmaids</h3>
            <ul className="space-y-4 font-serif text-xl text-stone-700">
              {bridesmaids.map((name, i) => <li key={i}>{name}</li>)}
            </ul>
          </div>
        </div>
        
      </div>
    </div>
  );
}