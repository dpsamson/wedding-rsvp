import { useState } from 'react';
import { motion } from 'framer-motion';

export default function VenueDetails() {
  const [activeTab, setActiveTab] = useState('church');
  const [originInput, setOriginInput] = useState('');
  // New state to hold the confirmed starting location for the embedded map route
  const [routeOrigin, setRouteOrigin] = useState(''); 

  const locations = {
    church: {
      title: "The Ceremony",
      name: "San Roque Parish Church",
      address: "Colago Ave, San Pablo City, Laguna",
      time: "---- PM",
      mapQuery: "San+Roque+Parish+Church+San+Pablo+City+Laguna"
    },
    reception: {
      title: "The Venue",
      name: "Auravel Grande Hotel and Resort",
      address: "San Francisco Calihan, San Pablo City, Laguna",
      time: "---- PM",
      mapQuery: "Auravel+Grande+Hotel+and+Resort+San+Pablo+City+Laguna"
    }
  };

  const active = locations[activeTab as keyof typeof locations];

  const handleDirections = (e: React.FormEvent) => {
    e.preventDefault();
    if (!originInput) return;
    // Instead of opening a new tab, we set the route origin to update the iframe src
    setRouteOrigin(originInput);
  };

  // Helper function to build the correct Google Maps embed URL
  const getMapSrc = () => {
    // 1. If viewing the general directions tab (Church to Reception)
    if (activeTab === 'directions') {
      return `https://maps.google.com/maps?saddr=${locations.church.mapQuery}&daddr=${locations.reception.mapQuery}&output=embed`;
    }
    
    // 2. If the user entered their own starting location
    if (routeOrigin) {
      return `https://maps.google.com/maps?saddr=${encodeURIComponent(routeOrigin)}&daddr=${active.mapQuery}&output=embed`;
    }

    // 3. Default: Just show the pinned location
    return `https://maps.google.com/maps?q=${active.mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  };

  return (
    <div className="py-24 bg-[#FAFAF5] border-t border-[#e6e6df]" id="logistics">
      <div className="max-w-6xl px-4 mx-auto lg:px-8">
        <h2 className="mb-12 text-5xl text-center text-[#3E5340] font-serif">Directions</h2>
        
        {/* lg:flex-row keeps it side-by-side on desktop, flex-col stacks it on mobile */}
        <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
          
          {/* Left Side: Details & Input */}
          <div className="flex-1 space-y-8 lg:max-w-md">
            
            {/* Tabs */}
            <div className="flex gap-4 border-b border-[#e6e6df] pb-4 font-sans uppercase tracking-widest text-xs sm:text-sm overflow-x-auto whitespace-nowrap">
              <button 
                onClick={() => { setActiveTab('church'); setRouteOrigin(''); }} // Clear route when switching tabs
                className={`pb-2 transition-colors ${activeTab === 'church' ? 'text-[#3E5340] font-bold border-b-2 border-[#3E5340]' : 'text-stone-400 hover:text-stone-600'}`}
              >
                The Church
              </button>
              <button 
                onClick={() => { setActiveTab('reception'); setRouteOrigin(''); }}
                className={`pb-2 transition-colors ${activeTab === 'reception' ? 'text-[#3E5340] font-bold border-b-2 border-[#3E5340]' : 'text-stone-400 hover:text-stone-600'}`}
              >
                The Reception
              </button>
              <button 
                onClick={() => { setActiveTab('directions'); setRouteOrigin(''); }}
                className={`pb-2 transition-colors ${activeTab === 'directions' ? 'text-[#3E5340] font-bold border-b-2 border-[#3E5340]' : 'text-stone-400 hover:text-stone-600'}`}
              >
                Church to Venue
              </button>
            </div>

            <motion.div 
              key={activeTab}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4 font-serif"
            >
              {activeTab !== 'directions' ? (
                <>
                  <p className="text-sm italic text-[#D4AF37] font-sans">{active.title}</p>
                  <h3 className="text-3xl text-stone-800">{active.name}</h3>
                  <p className="text-lg text-stone-600">{active.address}</p>
                  <p className="text-lg text-stone-600">Starts at {active.time}</p>
                </>
              ) : (
                <div>
                  <h3 className="text-2xl text-stone-800">Route from Church to Venue</h3>
                  <p className="mt-2 text-lg text-stone-600 font-sans">The map shows the standard route from {locations.church.name} to {locations.reception.name}.</p>
                </div>
              )}
            </motion.div>

            {/* User Location Input Form (Hidden on the 'Directions' tab) */}
            {activeTab !== 'directions' && (
              <form onSubmit={handleDirections} className="pt-6">
                <label className="block mb-2 text-sm text-stone-600 font-sans">Plan your route from your location</label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input 
                    type="text" 
                    placeholder="Enter starting location..." 
                    value={originInput}
                    onChange={(e) => setOriginInput(e.target.value)}
                    required
                    className="flex-1 p-3 border rounded-sm border-[#e6e6df] focus:ring-1 focus:ring-[#3E5340] outline-none font-sans text-sm bg-[#fdfdfb]"
                  />
                  <button type="submit" className="px-6 py-3 text-sm text-white transition-colors rounded-sm bg-[#3E5340] hover:bg-[#2B3A2C] font-sans whitespace-nowrap">
                    Show Route
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Side: Integrated Live Map */}
          {/* h-[400px] on mobile, lg:h-[600px] makes it much taller on desktop */}
          <div className="flex-1 w-full h-[400px] lg:h-[600px] bg-stone-200 rounded-sm shadow-inner overflow-hidden border border-[#e6e6df]">
            <iframe
              title="Google Map"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              // This src dynamically updates based on the state above
              src={getMapSrc()}
            ></iframe>
          </div>

        </div>
      </div>
    </div>
  );
}