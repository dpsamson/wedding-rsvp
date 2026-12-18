import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { weddingConfig } from './config/wedding';
import LeafSprig from './LeafSprig';

interface IntroSplashProps {
  onComplete: () => void;
}

export default function IntroSplash({ onComplete }: IntroSplashProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1850);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion, onComplete]);

  const handleDismiss = () => {
    setVisible(false);
  };

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="intro-splash"
          role="dialog"
          aria-label="Wedding invitation intro"
          onClick={handleDismiss}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-olive-deep text-ivory overflow-hidden cursor-pointer select-none px-6"
        >
          {/* Ambient radial glow behind the crest */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1.1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-butter/15 blur-3xl pointer-events-none"
          />

          {/* Botanical corner silhouettes */}
          <motion.div
            initial={{ opacity: 0, x: -20, y: -20 }}
            animate={{ opacity: 0.25, x: 0, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="absolute -top-6 -left-6 w-36 h-52 sm:w-48 sm:h-64 rotate-[140deg] pointer-events-none"
          >
            <LeafSprig className="w-full h-full" color="#F7E7CE" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20, y: 20 }}
            animate={{ opacity: 0.25, x: 0, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="absolute -bottom-6 -right-6 w-36 h-52 sm:w-48 sm:h-64 -rotate-[35deg] pointer-events-none"
          >
            <LeafSprig className="w-full h-full" color="#F7E7CE" />
          </motion.div>

          {/* Animated Monogram Medallion */}
          <div className="relative flex items-center justify-center">
            {/* Expanding pulse halo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: [0, 0.55, 0], scale: [0.8, 1.38, 1.55] }}
              transition={{ duration: 1.5, ease: 'easeOut', delay: 0.2 }}
              className="absolute w-36 h-36 sm:w-44 sm:h-44 rounded-full border border-butter/60 pointer-events-none"
            />

            {/* Main Frosted Crest */}
            <motion.div
              initial={{ opacity: 0, scale: 0.78 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex items-center justify-center w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-champagne/12 backdrop-blur-md border border-butter/55 shadow-[0_0_50px_rgba(245,230,163,0.2)] overflow-hidden"
            >
              {/* Delicate rotating inner ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-2 rounded-full border border-dashed border-mocha/55 pointer-events-none"
              />

              {/* Diagonal light sheen sweep */}
              <span
                aria-hidden="true"
                className="absolute inset-y-0 w-1/2 bg-linear-to-r from-transparent via-butter/35 to-transparent pointer-events-none"
                style={{ animation: 'sheen 1.4s ease-in-out 0.35s 1 both' }}
              />

              {/* Monogram Letters */}
              <motion.span
                initial={{ opacity: 0, letterSpacing: '0.35em' }}
                animate={{ opacity: 1, letterSpacing: '0.14em' }}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="relative font-serif text-4xl sm:text-5xl text-butter pl-[0.14em] drop-shadow-xs"
              >
                {weddingConfig.couple.monogram}
              </motion.span>
            </motion.div>
          </div>

          {/* Couple Name & Date Fade-In */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: 'easeOut' }}
            className="mt-7 text-center"
          >
            <p className="font-serif text-2xl sm:text-3xl tracking-wide text-ivory">
              {weddingConfig.couple.displayName}
            </p>
            <p className="mt-1.5 font-sans text-xs tracking-[0.3em] uppercase text-butter/85">
              {weddingConfig.date.display}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
