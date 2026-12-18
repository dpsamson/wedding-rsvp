import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from './config/wedding';
import { downloadIcsFile, getGoogleCalendarUrl } from './utils/calendar';
import LeafSprig from './LeafSprig';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

interface HeroProps {
  ready?: boolean;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

export default function Hero({ ready = true }: HeroProps) {
  const { couple, date } = weddingConfig;
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft(date.iso));
  const [showCalendarOptions, setShowCalendarOptions] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(date.iso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [date.iso]);

  const countdownUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Mins', value: timeLeft.minutes },
    { label: 'Secs', value: timeLeft.seconds },
  ];

  return (
    <section
      id="home"
      className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 pt-20 pb-12 font-serif overflow-hidden"
    >
      {/* Botanical corner accents, echoing the wedding deck */}
      <LeafSprig className="absolute -top-4 -left-6 w-32 h-44 sm:w-44 sm:h-60 rotate-[140deg] opacity-60 pointer-events-none" />
      <LeafSprig className="absolute -bottom-6 -right-6 w-32 h-44 sm:w-44 sm:h-60 -rotate-[30deg] opacity-60 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center text-center max-w-2xl w-full"
      >
        <p className="mb-4 text-xs sm:text-sm italic tracking-widest text-stone-700 font-sans">
          {couple.inviteLine1}
          <br />
          {couple.inviteLine2}
        </p>

        <h1
          className="text-5xl sm:text-7xl md:text-[7.5rem] leading-tight tracking-tight text-transparent bg-clip-text drop-shadow-xs"
          style={{
            backgroundImage: 'linear-gradient(90deg, #4A5635, #C9AD8C, #6B7A4F, #4A5635)',
            backgroundSize: '200% auto',
            animation: 'shine 6s linear infinite',
          }}
        >
          {couple.heroTitle}
        </h1>

        <p
          className="mt-4 text-2xl sm:text-3xl md:text-4xl tracking-widest text-transparent bg-clip-text"
          style={{
            backgroundImage: 'linear-gradient(90deg, #4A5635, #C9AD8C, #6B7A4F, #4A5635)',
            backgroundSize: '200% auto',
            animation: 'shine 6s linear infinite',
          }}
        >
          {date.display}
        </p>

        {/* Frosted Glass Live Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 w-full max-w-md"
        >
          {timeLeft.isPast ? (
            <p className="px-6 py-3 rounded-full glass-light text-sm tracking-widest uppercase font-sans text-olive-deep">
              Happily Ever After
            </p>
          ) : (
            <div className="grid grid-cols-4 gap-2 sm:gap-3 px-3 py-3.5 sm:px-5 sm:py-4 rounded-2xl glass-light">
              {countdownUnits.map((unit) => (
                <div key={unit.label} className="flex flex-col items-center">
                  <span className="text-xl sm:text-3xl font-serif text-olive-deep tabular-nums">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  <span className="mt-0.5 text-[10px] sm:text-xs tracking-widest uppercase font-sans text-stone-500">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Add to Calendar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 flex flex-col items-center gap-2.5 font-sans"
        >
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowCalendarOptions((prev) => !prev)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-olive-deep/95 backdrop-blur-md text-ivory text-xs tracking-widest uppercase hover:bg-olive-darker transition-colors shadow-md"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            Add to Calendar
          </motion.button>

          {showCalendarOptions && (
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="flex flex-wrap justify-center gap-2"
            >
              <a
                href={getGoogleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full glass-light text-olive-deep text-xs tracking-wider uppercase hover:bg-paper/90 transition-colors"
              >
                Google Calendar
              </a>
              <button
                type="button"
                onClick={downloadIcsFile}
                className="px-4 py-2 rounded-full glass-light text-olive-deep text-xs tracking-wider uppercase hover:bg-paper/90 transition-colors"
              >
                Apple / Outlook (.ics)
              </button>
            </motion.div>
          )}
        </motion.div>
      </motion.div>

      {/* Subtle Scroll Cue */}
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-stone-500/80 font-sans text-[10px] tracking-[0.25em] uppercase flex flex-col items-center gap-1 pointer-events-none"
      >
        <span>Scroll</span>
        <svg
          className="w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </motion.div>
    </section>
  );
}
