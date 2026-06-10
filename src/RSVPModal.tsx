import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// 1. Mock Backend: This is where you'll store your actual guest list
const GUEST_DATABASE = [
  { id: 1, name: "Dirk Samson", table: 1, role: "Groomsmen" },
  { id: 2, name: "Maria Ruchelle Samson", table: 1, role: "Mother" },
  { id: 3, name: "Delfin Pullan", table: 1, role: "Grandfather" },
  { id: 4, name: "Kian Tamia Samson", table: 1, role: "Sister" },
  { id: 4, name: "Arlowe Jean Samson", table: 1, role: "Father" },
  { id: 4, name: "Rosita Pullan", table: 1, role: "Grandmother" }
];

export default function RSVPModal() {
  // State for Step 1: Searching
  const [searchQuery, setSearchQuery] = useState('');
  const [searchError, setSearchError] = useState('');
  
  // State for Step 2: Confirmation
  const [foundGuest, setFoundGuest] = useState<typeof GUEST_DATABASE[0] | null>(null);
  const [status, setStatus] = useState<'IDLE' | 'SUCCESS' | 'ERROR'>('IDLE');
  const [isAttending, setIsAttending] = useState<string | null>(null);

  // Formspree endpoint (you can still use this to receive the final confirmation!)
  const FORMSPREE_ENDPOINT = "https://formspree.io/f/mnjlogke";

  // Handles the search logic
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError('');
    
    // Clean up the input (lowercase, remove extra spaces)
    const cleanQuery = searchQuery.toLowerCase().trim();
    
    // Find a guest whose name includes the search query
    const guest = GUEST_DATABASE.find(g => 
      g.name.toLowerCase().includes(cleanQuery)
    );

    if (guest) {
      setFoundGuest(guest);
    } else {
      setSearchError("We couldn't find that name on the guest list. Please try a different spelling or contact the couple.");
    }
  };

  // Handles the final submission
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!foundGuest || !isAttending) return;

    // Build the data to send
    const data = new FormData();
    data.append("Name", foundGuest.name);
    data.append("Table", foundGuest.table.toString());
    data.append("Attending", isAttending);
    data.append("Diet", (e.currentTarget.elements.namedItem('diet') as HTMLInputElement)?.value || "None");
    data.append("Message", (e.currentTarget.elements.namedItem('message') as HTMLTextAreaElement)?.value || "None");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      });
      
      if (response.ok) {
        setStatus('SUCCESS');
      } else {
        setStatus('ERROR');
      }
    } catch (error) {
      setStatus('ERROR');
    }
  };

  return (
    <div className="py-32 bg-[#4a5c50] flex justify-center px-4 md:px-8" id="rsvp">
      <div className="relative w-full max-w-2xl p-8 md:p-12 bg-[#FAFAF5] rounded-sm shadow-2xl border-t-4 border-[#D4AF37] min-h-[400px]">
        
        <h2 className="mb-2 text-4xl text-center font-serif text-[#3E5340]">RSVP</h2>
        
        <AnimatePresence mode="wait">
          
          {/* STATE 1: SUCCESSFUL SUBMISSION */}
          {status === 'SUCCESS' ? (
            <motion.div key="success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8 mt-8 text-center border rounded-sm bg-[#fdfdfb] border-[#D4AF37]/30 text-[#3E5340]">
              <p className="mb-2 text-2xl font-serif">Thank you, {foundGuest?.name}!</p>
              <p className="font-sans text-stone-600">Your response has been securely received.</p>
            </motion.div>
          ) 

          /* STATE 2: GUEST FOUND -> CONFIRMATION FORM */
          : foundGuest ? (
            <motion.div key="confirm" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="mt-8">
              <div className="p-6 mb-8 border border-stone-200 rounded-sm bg-[#fdfdfb]">
                <h3 className="text-xl font-serif text-[#3E5340]">Whats the plaaan, {foundGuest.name}?</h3>
                <p className="mt-2 text-sm text-stone-600 font-sans">You are listed as: <span className="font-semibold">{foundGuest.role}</span></p>
                <p className="text-sm text-stone-600 font-sans">Assigned to: <span className="font-semibold text-[#D4AF37]">Table {foundGuest.table}</span></p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6 font-sans">
                <div>
                  <label className="block mb-3 text-sm tracking-wide text-[#3E5340]">Will you be attending?</label>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 p-3 border cursor-pointer rounded-sm border-stone-200 hover:bg-stone-50 transition-colors">
                      <input type="radio" name="attending" value="Yes" required onChange={(e) => setIsAttending(e.target.value)} className="w-4 h-4 text-[#3E5340] focus:ring-[#D4AF37] accent-[#3E5340]" />
                      <span className="text-stone-700">Absolutely!</span>
                    </label>
                    <label className="flex items-center gap-3 p-3 border cursor-pointer rounded-sm border-stone-200 hover:bg-stone-50 transition-colors">
                      <input type="radio" name="attending" value="No" onChange={(e) => setIsAttending(e.target.value)} className="w-4 h-4 text-[#3E5340] focus:ring-[#D4AF37] accent-[#3E5340]" />
                      <span className="text-stone-700">Regretfully Decline</span>
                    </label>
                  </div>
                </div>

                <AnimatePresence>
                  {isAttending === 'Yes' && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="space-y-6 overflow-hidden">
                      <div className="pt-2">
                        <label className="block mb-2 text-sm tracking-wide text-[#3E5340]">Dietary Restrictions (Optional)</label>
                        <input type="text" name="diet" placeholder="e.g., Peanut allergy, Vegetarian" className="w-full p-3 border rounded-sm border-stone-300 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none bg-[#fdfdfb] text-stone-800" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div>
                  <label className="block mb-2 text-sm tracking-wide text-[#3E5340]">Message for the Couple</label>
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
          ) 

          /* STATE 3: INITIAL SEARCH FORM */
          : (
            <motion.div key="search" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="mt-8">
              <p className="mb-8 text-sm text-center tracking-widest uppercase font-sans text-stone-500">
                Kindly reply by May 15th
              </p>
              <form onSubmit={handleSearch} className="space-y-6 font-sans">
                <div>
                  <label className="block mb-2 text-sm tracking-wide text-[#3E5340]">Please enter your name to find your invitation</label>
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    required 
                    placeholder="e.g., Dirk Samson" 
                    className="w-full p-4 text-lg border rounded-sm border-stone-300 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none bg-[#fdfdfb] text-stone-800" 
                  />
                  {searchError && (
                    <p className="mt-2 text-sm text-red-600">{searchError}</p>
                  )}
                </div>
                <button type="submit" className="w-full py-4 mt-4 text-[#FAFAF5] tracking-widest uppercase transition-colors rounded-sm bg-[#3E5340] hover:bg-[#2c3b2e] font-sans">
                  Find Invitation
                </button>
              </form>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}