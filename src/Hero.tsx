import { motion } from 'framer-motion';
import heroBg from './assets/testing.gif';

export default function Hero() {
  // Smooth scroll function
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div id="home" className="relative flex flex-col items-center justify-center min-h-screen font-serif overflow-hidden">
      
      {/* Big Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Couple" 
          className="object-cover w-full h-full opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#fdfdfb]"></div>
      </div>
      
      {/* Navbar */}
      <nav className="absolute top-0 left-0 right-0 z-40 flex flex-col gap-4 md:flex-row items-center justify-between px-8 py-6">
        <div className="text-xl tracking-widest text-stone-800">N & J</div>
        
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
        <p className="mb-4 text-sm italic tracking-widest text-stone-700 font-sans">
          you're cordially invited<br/>to the adventure that is...
        </p>
        
        <h1 
          className="text-[6rem] md:text-[8rem] leading-none tracking-tight text-transparent bg-clip-text drop-shadow-sm"
          style={{
            backgroundImage: 'linear-gradient(90deg, #4a5c50, #fcebaf, #4a5c50)',
            backgroundSize: '200% auto',
            animation: 'shine 6s linear infinite'
          }}
        >
          NIJI Photography whaaaat
        </h1>
        <p
          className="mt-4 text-4xl tracking-tight text-transparent bg-clip-text"
          style={{
            backgroundImage: 'linear-gradient(90deg, #4a5c50, #fcebaf, #4a5c50)',
            backgroundSize: '200% auto',
            animation: 'shine 6s linear infinite'
          }}
        >
          04-24-2027
        </p>
      </motion.div>

    </div>
  );
}