import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import IntroSplash from './IntroSplash';
import AmbientVideo from './AmbientVideo';
import Navbar from './Navbar';
import Hero from './Hero';
import Polaroids from './polaroids';
import Attire from './Attire';
import VenueDetails from './venuedeets';
import Sponsors from './sponsors';
import Entourage from './entourage';
import RSVPModal from './RSVPModal';
import Footer from './Footer';
import FloatingPlayer from './player';
import { weddingConfig } from './config/wedding';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [isSpotifyOpen, setIsSpotifyOpen] = useState(false);

  const hasVideo = Boolean(weddingConfig.media.prenupVideoUrl);
  const handleIntroComplete = useCallback(() => setIntroDone(true), []);

  const handleToggleSpotify = () => {
    setIsSpotifyOpen((prev) => {
      const nextOpen = !prev;
      if (nextOpen) {
        setIsVideoMuted(true);
      }
      return nextOpen;
    });
  };

  const handleToggleVideoMute = () => {
    setIsVideoMuted((prev) => {
      const nextMuted = !prev;
      if (!nextMuted) {
        setIsSpotifyOpen(false);
      }
      return nextMuted;
    });
  };

  return (
    <div className="relative bg-ivory text-stone-800 min-h-screen">
      <IntroSplash onComplete={handleIntroComplete} />
      <AmbientVideo isMuted={isVideoMuted} />
      <Navbar />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: introDone ? 1 : 0.35 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <Hero ready={introDone} />
      </motion.div>
      <FloatingPlayer
        isOpen={isSpotifyOpen}
        onToggleOpen={handleToggleSpotify}
        hasVideo={hasVideo}
        isVideoMuted={isVideoMuted}
        onToggleVideoMute={handleToggleVideoMute}
      />
      <Polaroids />
      <div className="relative z-20 bg-ivory">
        <Attire />
        <Sponsors />
        <Entourage />
        <VenueDetails />
        <RSVPModal />
        <Footer />
      </div>
    </div>
  );
}
