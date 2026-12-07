import { useState } from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from './config/wedding';

type VenueTab = 'church' | 'reception' | 'directions';

export default function VenueDetails() {
  const [activeTab, setActiveTab] = useState<VenueTab>('church');
  const [originInput, setOriginInput] = useState('');
  const [routeOrigin, setRouteOrigin] = useState('');

  const { church, reception } = weddingConfig.venues;
  const activeVenue = activeTab === 'reception' ? reception : church;

  const handleDirections = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = originInput.trim();
    if (!trimmed) return;
    setRouteOrigin(trimmed);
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

  return (
    <section className="py-24 bg-[#FAFAF5] border-t border-[#e6e6df] scroll-mt-16" id="logistics">
      <div className="max-w-6xl px-4 mx-auto lg:px-8">
        <h2 className="mb-12 text-4xl sm:text-5xl text-center text-[#3E5340] font-serif">
          Directions
        </h2>

        <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
          {/* Left Side: Details, Quick Navigation Buttons & Route Input */}
          <div className="flex-1 space-y-6 lg:max-w-md">
            {/* Tabs */}
            <div className="flex gap-4 border-b border-[#e6e6df] pb-4 font-sans uppercase tracking-widest text-xs sm:text-sm overflow-x-auto whitespace-nowrap">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('church');
                  setRouteOrigin('');
                }}
                className={`pb-2 transition-colors ${
                  activeTab === 'church'
                    ? 'text-[#3E5340] font-bold border-b-2 border-[#3E5340]'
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
                    ? 'text-[#3E5340] font-bold border-b-2 border-[#3E5340]'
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
                    ? 'text-[#3E5340] font-bold border-b-2 border-[#3E5340]'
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
                  <p className="text-sm italic text-[#D4AF37] font-sans">{activeVenue.title}</p>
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
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-[#3E5340] text-[#FAFAF5] text-xs tracking-widest uppercase hover:bg-[#2B3A2C] transition-colors"
                    >
                      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      Google Maps
                    </a>
                    <a
                      href={activeVenue.wazeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-[#3E5340]/40 bg-[#fdfdfb] text-[#3E5340] text-xs tracking-widest uppercase hover:bg-stone-100 transition-colors"
                    >
                      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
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
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-[#3E5340] text-[#FAFAF5] text-xs tracking-widest uppercase hover:bg-[#2B3A2C] transition-colors"
                    >
                      Open Route in Google Maps
                    </a>
                    <a
                      href={reception.wazeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-[#3E5340]/40 bg-[#fdfdfb] text-[#3E5340] text-xs tracking-widest uppercase hover:bg-stone-100 transition-colors"
                    >
                      Navigate in Waze
                    </a>
                  </div>
                </div>
              )}
            </motion.div>

            {/* User Location Input Form */}
            {activeTab !== 'directions' && (
              <form onSubmit={handleDirections} className="pt-4 border-t border-[#e6e6df]">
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
                    className="flex-1 p-3 border rounded-sm border-[#e6e6df] focus:ring-1 focus:ring-[#3E5340] outline-none font-sans text-sm bg-[#fdfdfb]"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm text-white transition-colors rounded-sm bg-[#3E5340] hover:bg-[#2B3A2C] font-sans whitespace-nowrap"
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
                    className="mt-2 text-xs font-sans text-stone-500 underline hover:text-[#3E5340]"
                  >
                    Reset map pin
                  </button>
                )}
              </form>
            )}
          </div>

          {/* Right Side: Integrated Live Map */}
          <div className="flex-1 w-full h-96 lg:h-[600px] bg-stone-200 rounded-sm shadow-inner overflow-hidden border border-[#e6e6df]">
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
        </div>
      </div>
    </section>
  );
}
