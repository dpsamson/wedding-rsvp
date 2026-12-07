import { motion } from 'framer-motion';
import { weddingConfig } from './config/wedding';

export default function Hero() {
  const { couple, date } = weddingConfig;

  // Smooth scroll function
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div id="home" className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 font-serif overflow-hidden">
      {/* Navbar */}
      <nav className="absolute top-0 left-0 right-0 z-40 flex flex-col gap-4 md:flex-row items-center justify-between px-8 py-6">
        <div className="text-xl tracking-widest text-stone-800">{couple.monogram}</div>
        
        {/* Added the onClick handler to all links for smooth scrolling */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-xs md:text-sm tracking-widest uppercase font-sans text-stone-600">
          <a href="#home" onClick={(e) => handleScroll(e, 'home')} className="hover:text-stone-800 transition-colors">Home</a>
          <a href="#story" onClick={(e) => handleScroll(e, 'story')} className="hover:text-stone-800 transition-colors">Our Story</a>
          <a href="#details" onClick={(e) => handleScroll(e, 'details')} className="hover:text-stone-800 transition-colors">Details</a>
          <a href="#logistics" onClick={(e) => handleScroll(e, 'logistics')} className="hover:text-stone-800 transition-colors">Directions</a>
          <a href="#sponsors" onClick={(e) => handleScroll(e, 'sponsors')} className="hover:text-stone-800 transition-colors">Sponsors</a>
          <a href="#entourage" onClick={(e) => handleScroll(e, 'entourage')} className="hover:text-stone-800 transition-colors">Entourage</a>
          <a href="#rsvp" onClick={(e) => handleScroll(e, 'rsvp')} className="hover:text-[#4a5c50] font-bold transition-colors">RSVP</a>
        </div>
      </nav>

      {/* Main Title Area */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 1, delay: 0.2 }}
        className="relative z-10 text-center"
      >
        <p className="mb-4 text-xs sm:text-sm italic tracking-widest text-stone-700 font-sans">
          {couple.inviteLine1}<br/>{couple.inviteLine2}
        </p>
        
        <h1 
          className="text-6xl sm:text-7xl md:text-[8rem] leading-none tracking-tight text-transparent bg-clip-text drop-shadow-sm"
          style={{
            backgroundImage: 'linear-gradient(90deg, #4a5c50, #fcebaf, #4a5c50)',
            backgroundSize: '200% auto',
            animation: 'shine 6s linear infinite'
          }}
        >
          {couple.heroTitle}
        </h1>
        <p
          className="mt-4 text-2xl sm:text-3xl md:text-4xl tracking-widest text-transparent bg-clip-text"
          style={{
            backgroundImage: 'linear-gradient(90deg, #4a5c50, #fcebaf, #4a5c50)',
            backgroundSize: '200% auto',
            animation: 'shine 6s linear infinite'
          }}
        >
          {date.display}
        </p>
      </motion.div>

    </div>
  );
}