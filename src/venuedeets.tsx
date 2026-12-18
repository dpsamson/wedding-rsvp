import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from './config/wedding';

type VenueTab = 'church' | 'reception' | 'directions';

export default function VenueDetails() {
  const [activeTab, setActiveTab] = useState<VenueTab>('church');
  const [originInput, setOriginInput] = useState('');
  const [routeOrigin, setRouteOrigin] = useState('');
  const mapTopRef = useRef<HTMLDivElement | null>(null);

  const { church, reception } = weddingConfig.venues;
  const activeVenue = activeTab === 'reception' ? reception : church;

  const handleDirections = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = originInput.trim();
    if (!trimmed) return;
    setRouteOrigin(trimmed);
  };

  const focusVenueOnMap = (tab: 'church' | 'reception') => {
    setActiveTab(tab);
    setRouteOrigin('');
    mapTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const getMapSrc = () => {
    if (activeTab === 'directions') {
      return `https://maps.google.com/maps?saddr=${church.mapQuery}&daddr=${reception.mapQuery}&output=embed`;
    }
    if (routeOrigin) {
      return `https://maps.google.com/maps?saddr=${encodeURIComponent(routeOrigin)}&daddr=${activeVenue.mapQuery}&output=embed`;
    }
    return `https://maps.google.com/maps?q=${activeVenue.mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  };

  const churchToReceptionMapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${church.mapQuery}&destination=${reception.mapQuery}`;

  const venueCards = [
    { key: 'church' as const, venue: church },
    { key: 'reception' as const, venue: reception },
  ];

  return (
    <section
      className="relative py-24 sm:py-28 bg-champagne-soft border-t border-line overflow-hidden scroll-mt-16"
      id="details"
    >
      {/* Rich internal ambient orbs for visible frosted glass depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-16 w-96 h-96 rounded-full bg-olive/22 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/3 w-96 h-96 rounded-full bg-butter/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 w-96 h-96 rounded-full bg-mocha/35 blur-3xl"
      />

      <div id="logistics" className="relative z-10 max-w-6xl px-4 mx-auto lg:px-8 scroll-mt-20">
        <motion.div
          ref={mapTopRef}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mb-12 text-center scroll-mt-24"
        >
          <p className="text-xs tracking-[0.25em] uppercase font-sans text-mocha-deep">
            When, Where &amp; Getting There
          </p>
          <h2 className="mt-2 text-4xl sm:text-5xl text-olive-deep font-serif">
            Directions &amp; Details
          </h2>
          <div className="w-12 h-0.5 bg-mocha mx-auto mt-5" />
        </motion.div>

        {/* Top: Interactive Map & Directions */}
        <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
          {/* Left Side: Glassmorphic Controls & Route Input */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="flex-1 space-y-6 lg:max-w-md glass-light rounded-2xl p-6 sm:p-8"
          >
            {/* Tabs */}
            <div className="flex gap-4 border-b border-line pb-4 font-sans uppercase tracking-widest text-xs sm:text-sm overflow-x-auto whitespace-nowrap">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('church');
                  setRouteOrigin('');
                }}
                className={`pb-2 transition-colors ${
                  activeTab === 'church'
                    ? 'text-olive-deep font-bold border-b-2 border-olive-deep'
                    : 'text-stone-400 hover:text-stone-600'
                }`}
              >
                The Church
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('reception');
                  setRouteOrigin('');
                }}
                className={`pb-2 transition-colors ${
                  activeTab === 'reception'
                    ? 'text-olive-deep font-bold border-b-2 border-olive-deep'
                    : 'text-stone-400 hover:text-stone-600'
                }`}
              >
                The Reception
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('directions');
                  setRouteOrigin('');
                }}
                className={`pb-2 transition-colors ${
                  activeTab === 'directions'
                    ? 'text-olive-deep font-bold border-b-2 border-olive-deep'
                    : 'text-stone-400 hover:text-stone-600'
                }`}
              >
                Church to Venue
              </button>
            </div>

            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
              className="space-y-3 font-serif"
            >
              {activeTab !== 'directions' ? (
                <>
                  <p className="text-sm italic text-mocha-deep font-sans">{activeVenue.title}</p>
                  <h3 className="text-2xl sm:text-3xl text-stone-800">{activeVenue.name}</h3>
                  <p className="text-base sm:text-lg text-stone-600">{activeVenue.address}</p>
                  <p className="text-base sm:text-lg text-stone-600">
                    Starts at {activeVenue.time}
                  </p>

                  {/* One-Tap Mobile Navigation Buttons */}
                  <div className="pt-3 flex flex-wrap gap-2.5 font-sans">
                    <a
                      href={activeVenue.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-olive-deep text-ivory text-xs tracking-widest uppercase hover:bg-olive-darker transition-colors"
                    >
                      <svg
                        className="w-4 h-4 shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      Google Maps
                    </a>
                    <a
                      href={activeVenue.wazeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-olive-deep/40 bg-white/60 backdrop-blur-sm text-olive-deep text-xs tracking-widest uppercase hover:bg-white/90 transition-colors"
                    >
                      <svg
                        className="w-4 h-4 shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polygon points="3 11 22 2 13 21 11 13 3 11" />
                      </svg>
                      Open in Waze
                    </a>
                  </div>
                </>
              ) : (
                <div className="space-y-4">
                  <h3 className="text-2xl text-stone-800">Route from Church to Venue</h3>
                  <p className="text-base sm:text-lg text-stone-600 font-sans">
                    Standard driving route from {church.name} to {reception.name}.
                  </p>
                  <div className="pt-1 flex flex-wrap gap-2.5 font-sans">
                    <a
                      href={churchToReceptionMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-olive-deep text-ivory text-xs tracking-widest uppercase hover:bg-olive-darker transition-colors"
                    >
                      Open Route in Google Maps
                    </a>
                    <a
                      href={reception.wazeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-olive-deep/40 bg-white/60 backdrop-blur-sm text-olive-deep text-xs tracking-widest uppercase hover:bg-white/90 transition-colors"
                    >
                      Navigate in Waze
                    </a>
                  </div>
                </div>
              )}
            </motion.div>

            {/* User Location Input Form */}
            {activeTab !== 'directions' && (
              <form onSubmit={handleDirections} className="pt-4 border-t border-line">
                <label className="block mb-2 text-sm text-stone-600 font-sans">
                  Preview route from your location
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    type="text"
                    placeholder="Enter starting location..."
                    value={originInput}
                    onChange={(e) => setOriginInput(e.target.value)}
                    required
                    className="flex-1 p-3 border rounded-sm border-line focus:ring-1 focus:ring-olive-deep outline-none font-sans text-sm bg-white/75"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm text-white transition-colors rounded-sm bg-olive-deep hover:bg-olive-darker font-sans whitespace-nowrap"
                  >
                    Show Route
                  </button>
                </div>
                {routeOrigin && (
                  <button
                    type="button"
                    onClick={() => {
                      setRouteOrigin('');
                      setOriginInput('');
                    }}
                    className="mt-2 text-xs font-sans text-stone-500 underline hover:text-olive-deep"
                  >
                    Reset map pin
                  </button>
                )}
              </form>
            )}
          </motion.div>

          {/* Right Side: Glass-Framed Integrated Live Map */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="flex-1 w-full h-96 lg:h-[540px] p-2 glass-light rounded-2xl"
          >
            <div className="w-full h-full bg-stone-200 rounded-xl shadow-inner overflow-hidden">
              <iframe
                title="Wedding Venue Map"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                src={getMapSrc()}
              />
            </div>
          </motion.div>
        </div>

        {/* Bottom: Ceremony & Reception Details Cards (with Photos, Times & Notes) */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {venueCards.map(({ key, venue }, idx) => (
            <motion.article
              key={key}
              initial={{ opacity: 0, y: 22, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="glass-light rounded-2xl p-4 sm:p-5 flex flex-col overflow-hidden"
            >
              {/* Venue Photo with Frosted Time Pill */}
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={venue.image}
                  alt={venue.name}
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover"
                />
                <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-olive-deep/85 backdrop-blur-md border border-white/30 text-butter text-[11px] tracking-[0.2em] uppercase font-sans shadow-sm">
                  {venue.time}
                </span>
              </div>

              {/* Venue Info */}
              <div className="pt-5 pb-1 px-2 flex-1 flex flex-col justify-between text-center sm:text-left">
                <div className="space-y-2">
                  <p className="text-xs tracking-[0.22em] uppercase font-sans text-mocha-deep">
                    {venue.title}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-serif text-olive-deep leading-snug">
                    {venue.name}
                  </h3>
                  <p className="text-sm font-sans text-stone-600">{venue.address}</p>
                  <p className="pt-1 text-sm italic font-serif text-stone-500">{venue.note}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-olive-deep/10 flex flex-wrap items-center justify-center sm:justify-between gap-3 font-sans">
                  <span className="text-xs tracking-widest uppercase text-olive-deep font-medium">
                    Starts at {venue.time}
                  </span>
                  <button
                    type="button"
                    onClick={() => focusVenueOnMap(key)}
                    className="text-xs tracking-widest uppercase text-mocha-deep hover:text-olive-deep transition-colors font-medium"
                  >
                    View on Map ↑
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
