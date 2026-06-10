import { useState } from 'react';
import { motion } from 'framer-motion';

export default function FloatingPlayer() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed z-50 bottom-6 right-6 font-sans">
      <motion.div 
        animate={{ height: isOpen ? 352 : 56, width: isOpen ? 300 : 56 }}
        className="overflow-hidden bg-[#FAFAF5] rounded-xl shadow-2xl border border-[#D4AF37]/50 flex flex-col items-center"
      >
        {/* Toggle Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-center w-full h-[56px] text-xl transition-colors hover:bg-[#e6e6df]"
        >
          {isOpen ? "✕" : "🎵"}
        </button>
        
        {/* Spotify Embed - Swap the src link with your actual playlist embed link */}
        <div className="w-[300px]">
          <iframe 
            src="https://open.spotify.com/embed/playlist/1izSVrHOiV7JsKs0B51QiF?utm_source=generator" 
            width="100%" 
            height="352" 
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
            loading="lazy"
            className="border-none"
          ></iframe>
        </div>
      </motion.div>
    </div>
  );
}