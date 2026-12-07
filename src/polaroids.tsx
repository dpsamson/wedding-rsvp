import polaroid1 from './assets/1.jpg';
import polaroid2 from './assets/polaroid-2.jpg';
import polaroid3 from './assets/polaroid-3.jpg';
import { motion } from 'framer-motion';

const moments = [
  { id: 1, title: "First Sight", img: polaroid1, rotate: -6 },
  { id: 2, title: "The Proposal", img: polaroid2, rotate: 4 },
  { id: 3, title: "Always", img: polaroid3, rotate: -2 },
];

export default function Polaroids() {
  return (
    <div className="bg-[#FAFAF5]/70 backdrop-blur-[1px] relative z-10" id="story">
      
      {/* Sticky Animated Background Orbs */}
      <div className="sticky top-0 w-full h-screen overflow-hidden pointer-events-none z-0">
        <motion.div 
          className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[#D4AF37]/10 rounded-full blur-[100px]"
          animate={{ x: [0, 100, 0], y: [0, 100, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-[#4a5c50]/5 rounded-full blur-[120px]"
          animate={{ x: [0, -100, 0], y: [0, -100, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {moments.map((moment, i) => (
        // Added relative z-10 here so the cards stay above the background orbs
        <div key={moment.id} className="h-[100vh] sticky top-0 flex items-center justify-center relative z-10">
          
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0, rotate: moment.rotate }}
            viewport={{ once: false, amount: 0.5 }} 
            transition={{ type: "spring", bounce: 0.4 }}
            className="absolute bg-[#fdfdfb] p-4 pb-12 shadow-2xl border border-[#e6e6df] w-[26rem] max-w-full"
            style={{ zIndex: i }}
          >
            <img src={moment.img} alt={moment.title} className="w-full h-[32rem] object-cover sepia-[.2]" />
            <p className="mt-6 font-serif text-2xl text-center text-[#3E5340]">{moment.title}</p>
          </motion.div>
          
        </div>
      ))}
      
    </div>
  );
}