import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Guest {
  name: string;
  table: number;
  role: string;
}

export default function RSVPModal() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchError, setSearchError] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  
  const [foundGuest, setFoundGuest] = useState<Guest | null>(null);
  const [status, setStatus] = useState<'IDLE' | 'SUCCESS' | 'ERROR'>('IDLE');
  const [isAttending, setIsAttending] = useState<string | null>(null);

  const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyzTIYr-MDGGIvaAdWMFmGi3powGGsKMMsxHO3xBBXbvbVCm7BHHF_8tQ5qFmrsHbzQYg/exec";

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError('');
    setIsSearching(true);
    
    try {
      const res = await fetch(`${GOOGLE_SCRIPT_URL}?name=${encodeURIComponent(searchQuery.trim())}`, {
        method: "GET",
        redirect: "follow"
      });
      const data = await res.json();
      
      if (data.found) {
        setFoundGuest({ name: data.name, table: data.table, role: data.role });
      } else {
        setSearchError("We couldn't find that name. Please try a different spelling.");
      }
    } catch (err) {
      console.error("HERE IS THE REAL ERROR:", err); // <-- ADD THIS EXACT LINE
      setSearchError("System error. Please try again later.");
    } finally {
      setIsSearching(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!foundGuest || !isAttending) return;

    const params = new URLSearchParams();
    params.append("Name", foundGuest.name);
    params.append("Attending", isAttending);
    params.append("Message", (e.currentTarget.elements.namedItem('message') as HTMLTextAreaElement)?.value || "None");

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString()
      });
      setStatus('SUCCESS');
    } catch (error) {
      setStatus('ERROR');
    }
  };

  return (
    <div className="py-32 bg-[#4a5c50] flex justify-center px-4 md:px-8" id="rsvp">
      <div className="relative w-full max-w-2xl p-8 md:p-12 bg-[#FAFAF5] rounded-sm shadow-2xl border-t-4 border-[#D4AF37] min-h-100">
        <h2 className="mb-2 text-4xl text-center font-serif text-[#3E5340]">RSVP</h2>
        
        <AnimatePresence mode="wait">
          {status === 'SUCCESS' ? (
            <motion.div key="success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8 mt-8 text-center border rounded-sm bg-[#fdfdfb] border-[#D4AF37]/30 text-[#3E5340]">
              <p className="mb-2 text-2xl font-serif">Thank you, {foundGuest?.name}!</p>
              <p className="font-sans text-stone-600">Your response has been updated dynamically.</p>
            </motion.div>
          ) : foundGuest ? (
            <motion.div key="confirm" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="mt-8">
              <div className="p-6 mb-8 border border-stone-200 rounded-sm bg-[#fdfdfb]">
                <h3 className="text-xl font-serif text-[#3E5340]">Welcome, {foundGuest.name}</h3>
                <p className="mt-2 text-sm text-stone-600 font-sans">You are listed as: <span className="font-semibold">{foundGuest.role}</span></p>
                <p className="text-sm text-stone-600 font-sans">Assigned to: <span className="font-semibold text-[#D4AF37]">Table {foundGuest.table}</span></p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6 font-sans">
                <div>
                  <label className="block mb-3 text-sm tracking-wide text-[#3E5340]">Will you be attending?</label>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 p-3 border cursor-pointer rounded-sm border-stone-200 hover:bg-stone-50 transition-colors">
                      <input type="radio" name="attending" value="Yes" required onChange={(e) => setIsAttending(e.target.value)} className="w-4 h-4 text-[#3E5340] focus:ring-[#D4AF37] accent-[#3E5340]" />
                      <span className="text-stone-700">Joyfully Accept</span>
                    </label>
                    <label className="flex items-center gap-3 p-3 border cursor-pointer rounded-sm border-stone-200 hover:bg-stone-50 transition-colors">
                      <input type="radio" name="attending" value="No" onChange={(e) => setIsAttending(e.target.value)} className="w-4 h-4 text-[#3E5340] focus:ring-[#D4AF37] accent-[#3E5340]" />
                      <span className="text-stone-700">Regretfully Decline</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-sm tracking-wide text-[#3E5340]">Message for the Couple (Optional)</label>
                  <textarea name="message" rows={3} placeholder="Leave a wish or advice..." className="w-full p-3 border rounded-sm border-stone-300 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none bg-[#fdfdfb] text-stone-800 resize-none"></textarea>
                </div>

                <div className="flex gap-4 mt-8">
                  <button type="button" onClick={() => setFoundGuest(null)} className="px-6 py-4 text-sm font-semibold tracking-widest text-stone-500 uppercase transition-colors hover:text-stone-800">
                    Back
                  </button>
                  <button type="submit" className="flex-1 py-4 text-[#FAFAF5] tracking-widest uppercase transition-colors rounded-sm bg-[#3E5340] hover:bg-[#2c3b2e] font-sans">
                    Confirm Response
                  </button>
                </div>
              </form>
            </motion.div>
          ) : (
            <motion.div key="search" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="mt-8">
              <p className="mb-8 text-sm text-center tracking-widest uppercase font-sans text-stone-500">Kindly reply by May 15th</p>
              <form onSubmit={handleSearch} className="space-y-6 font-sans">
                <div>
                  <label className="block mb-2 text-sm tracking-wide text-[#3E5340]">Please enter your name</label>
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    required 
                    disabled={isSearching}
                    placeholder="e.g., Juan Dela Cruz" 
                    className="w-full p-4 text-lg border rounded-sm border-stone-300 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none bg-[#fdfdfb] text-stone-800" 
                  />
                  {searchError && <p className="mt-2 text-sm text-red-600">{searchError}</p>}
                </div>
                <button type="submit" disabled={isSearching} className="w-full py-4 mt-4 text-[#FAFAF5] tracking-widest uppercase transition-colors rounded-sm bg-[#3E5340] hover:bg-[#2c3b2e] font-sans disabled:opacity-50">
                  {isSearching ? "Searching Sheet..." : "Find Invitation"}
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}