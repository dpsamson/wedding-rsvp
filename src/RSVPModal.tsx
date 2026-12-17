import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { weddingConfig } from './config/wedding';
import LeafSprig from './LeafSprig';

interface GuestMember {
  name: string;
  group: string;
  table: string | number;
  role: string;
  attending: string;
  message: string;
}

interface GuestChoice {
  name: string;
  role: string;
  group: string;
}

interface PartyData {
  partyName: string;
  members: GuestMember[];
}

export default function RSVPModal() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchError, setSearchError] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const [choices, setChoices] = useState<GuestChoice[]>([]);
  const [party, setParty] = useState<PartyData | null>(null);
  const [attendanceMap, setAttendanceMap] = useState<Record<string, 'Yes' | 'No'>>({});
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [status, setStatus] = useState<'IDLE' | 'SUCCESS'>('IDLE');

  const scriptUrl = weddingConfig.rsvp.scriptUrl;

  const loadPartyIntoForm = (partyData: PartyData) => {
    const initialAttendance: Record<string, 'Yes' | 'No'> = {};
    let existingMessage = '';

    for (const member of partyData.members) {
      const normalized = member.attending.trim().toLowerCase();
      if (normalized === 'yes') initialAttendance[member.name] = 'Yes';
      else if (normalized === 'no') initialAttendance[member.name] = 'No';
      if (!existingMessage && member.message && member.message !== 'None') {
        existingMessage = member.message;
      }
    }

    setParty(partyData);
    setChoices([]);
    setAttendanceMap(initialAttendance);
    setMessage(existingMessage);
    setSubmitError('');
    setStatus('IDLE');
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;

    setSearchError('');
    setChoices([]);
    setIsSearching(true);

    try {
      const res = await fetch(
        `${scriptUrl}?action=search&q=${encodeURIComponent(trimmed)}&name=${encodeURIComponent(trimmed)}`,
        { method: 'GET', redirect: 'follow' }
      );
      const data = await res.json();

      if (!data.found) {
        setSearchError("We couldn't find that name. Please check the spelling or try your last name.");
        return;
      }

      if (data.mode === 'choices' && Array.isArray(data.matches)) {
        setChoices(data.matches);
        return;
      }

      if (data.mode === 'party' && Array.isArray(data.members)) {
        loadPartyIntoForm({
          partyName: data.partyName || data.members[0]?.name || trimmed,
          members: data.members,
        });
        return;
      }

      // Fallback compatibility if the older single-guest Apps Script is still deployed
      loadPartyIntoForm({
        partyName: data.name,
        members: [
          {
            name: data.name,
            group: '',
            table: data.table ?? 'TBA',
            role: data.role || 'Guest',
            attending: data.attending || '',
            message: data.message || '',
          },
        ],
      });
    } catch (err) {
      console.error('RSVP search error:', err);
      setSearchError('Could not reach the guest list right now. Please try again in a moment.');
    } finally {
      setIsSearching(false);
    }
  };

  const handleSelectChoice = async (choice: GuestChoice) => {
    setSearchError('');
    setIsSearching(true);

    try {
      const res = await fetch(
        `${scriptUrl}?action=party&name=${encodeURIComponent(choice.name)}`,
        { method: 'GET', redirect: 'follow' }
      );
      const data = await res.json();

      if (data.found && Array.isArray(data.members)) {
        loadPartyIntoForm({
          partyName: data.partyName || choice.group || choice.name,
          members: data.members,
        });
      } else {
        setSearchError('Could not load that invitation. Please try searching again.');
      }
    } catch (err) {
      console.error('RSVP party fetch error:', err);
      setSearchError('Network error loading invitation. Please try again.');
    } finally {
      setIsSearching(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!party || isSubmitting) return;

    const unanswered = party.members.filter((m) => !attendanceMap[m.name]);
    if (unanswered.length > 0) {
      setSubmitError(
        unanswered.length === 1
          ? `Please select Accept or Decline for ${unanswered[0].name}.`
          : 'Please select Accept or Decline for every guest in your party.'
      );
      return;
    }

    setSubmitError('');
    setIsSubmitting(true);

    const payload = {
      responses: party.members.map((m) => ({
        name: m.name,
        attending: attendanceMap[m.name],
      })),
      message: message.trim(),
    };

    try {
      // text/plain avoids CORS preflight while letting us read the real JSON response from Apps Script
      const res = await fetch(scriptUrl, {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!data.ok) {
        throw new Error(data.error || 'Failed to save your response.');
      }

      setStatus('SUCCESS');
    } catch (err) {
      console.error('RSVP submit error:', err);
      setSubmitError(
        'We had trouble saving your response. Please check your connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetAll = () => {
    setParty(null);
    setChoices([]);
    setAttendanceMap({});
    setMessage('');
    setSearchError('');
    setSubmitError('');
    setStatus('IDLE');
  };

  const hasExistingRsvp = Boolean(
    party?.members.some((m) => m.attending && m.attending.trim() !== '')
  );
  const isGroupParty = Boolean(party && party.members.length > 1);
  const attendingCount = party
    ? party.members.filter((m) => attendanceMap[m.name] === 'Yes').length
    : 0;

  return (
    <section
      className="py-24 sm:py-32 bg-olive-deep flex justify-center px-4 md:px-8 scroll-mt-16"
      id="rsvp"
    >
      <div className="relative w-full max-w-2xl p-6 sm:p-10 md:p-12 bg-ivory rounded-sm shadow-2xl border-t-4 border-mocha overflow-hidden">
        <LeafSprig className="absolute -top-3 -right-3 w-16 h-24 sm:w-20 sm:h-28 rotate-[200deg] opacity-40 pointer-events-none" />
        <LeafSprig className="absolute -bottom-4 -left-3 w-16 h-24 sm:w-20 sm:h-28 rotate-[20deg] opacity-40 pointer-events-none" />
        <h2 className="relative mb-2 text-3xl sm:text-4xl text-center font-serif text-olive-deep">
          RSVP
        </h2>

        <AnimatePresence mode="wait">
          {status === 'SUCCESS' && party ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="p-6 sm:p-8 mt-6 text-center border rounded-sm bg-paper border-mocha/40 text-olive-deep space-y-4"
            >
              <div className="mx-auto w-12 h-12 rounded-full bg-olive-deep/10 flex items-center justify-center text-olive-deep">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <p className="text-2xl font-serif">Thank you, {party.partyName}!</p>
              <p className="font-sans text-sm text-stone-600">
                {attendingCount > 0
                  ? isGroupParty
                    ? `We've saved your response (${attendingCount} of ${party.members.length} attending). We can't wait to celebrate with you!`
                    : "Your response has been saved. We can't wait to celebrate with you!"
                  : "Thank you for letting us know. You'll be missed on our special day!"}
              </p>

              <div className="pt-4 flex flex-wrap justify-center gap-3 font-sans">
                <button
                  type="button"
                  onClick={() => setStatus('IDLE')}
                  className="px-4 py-2 text-xs tracking-widest uppercase border border-olive-deep/30 rounded-sm text-olive-deep hover:bg-stone-100 transition-colors"
                >
                  Edit Response
                </button>
                <button
                  type="button"
                  onClick={resetAll}
                  className="px-4 py-2 text-xs tracking-widest uppercase text-stone-500 hover:text-stone-800 transition-colors"
                >
                  Search Another Name
                </button>
              </div>
            </motion.div>
          ) : party ? (
            <motion.div
              key="confirm"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="mt-6"
            >
              {/* Welcome Header */}
              <div className="p-5 mb-6 border border-stone-200 rounded-sm bg-paper">
                <p className="text-xs tracking-widest uppercase font-sans text-mocha-deep">
                  {isGroupParty ? 'Party Invitation' : 'Personal Invitation'}
                </p>
                <h3 className="mt-1 text-2xl font-serif text-olive-deep">
                  Welcome, {party.partyName}
                </h3>
                {!isGroupParty && party.members[0] && (
                  <div className="mt-2 space-y-0.5 text-sm text-stone-600 font-sans">
                    <p>
                      Listed as: <span className="font-semibold">{party.members[0].role}</span>
                    </p>
                    <p>
                      Assigned to:{' '}
                      <span className="font-semibold text-mocha-deep">
                        Table {party.members[0].table}
                      </span>
                    </p>
                  </div>
                )}
              </div>

              {hasExistingRsvp && (
                <div className="mb-6 px-4 py-3 rounded-sm bg-mocha/10 border border-mocha/40 text-xs sm:text-sm font-sans text-olive-deep">
                  We already have a response on file — feel free to review or update it below.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6 font-sans">
                {/* Attendance Controls */}
                <div className="space-y-3">
                  <label className="block text-sm tracking-wide text-olive-deep">
                    {isGroupParty
                      ? 'Please confirm attendance for each member of your party:'
                      : 'Will you be attending?'}
                  </label>

                  {party.members.map((member) => {
                    const selected = attendanceMap[member.name];
                    return (
                      <div
                        key={member.name}
                        className="p-4 border border-stone-200 rounded-sm bg-paper flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div>
                          <p className="font-serif text-lg text-olive-deep">{member.name}</p>
                          {isGroupParty && (
                            <p className="text-xs text-stone-500">
                              {member.role} · Table {member.table}
                            </p>
                          )}
                        </div>

                        <div className="grid grid-cols-2 gap-2 sm:w-auto w-full">
                          <button
                            type="button"
                            onClick={() =>
                              setAttendanceMap((prev) => ({ ...prev, [member.name]: 'Yes' }))
                            }
                            className={`px-3.5 py-2.5 text-xs tracking-wider uppercase rounded-sm border transition-colors ${
                              selected === 'Yes'
                                ? 'bg-olive-deep text-ivory border-olive-deep font-semibold'
                                : 'bg-white text-stone-600 border-stone-300 hover:border-olive-deep'
                            }`}
                          >
                            Joyfully Accept
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setAttendanceMap((prev) => ({ ...prev, [member.name]: 'No' }))
                            }
                            className={`px-3.5 py-2.5 text-xs tracking-wider uppercase rounded-sm border transition-colors ${
                              selected === 'No'
                                ? 'bg-stone-700 text-ivory border-stone-700 font-semibold'
                                : 'bg-white text-stone-600 border-stone-300 hover:border-stone-500'
                            }`}
                          >
                            Decline
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Optional Message */}
                <div>
                  <label className="block mb-2 text-sm tracking-wide text-olive-deep">
                    Message for the Couple (Optional)
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    disabled={isSubmitting}
                    placeholder="Leave a wish or advice..."
                    className="w-full p-3 border rounded-sm border-stone-300 focus:border-mocha focus:ring-1 focus:ring-mocha outline-none bg-paper text-stone-800 resize-none disabled:opacity-60"
                  />
                </div>

                {submitError && (
                  <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-sm px-4 py-3">
                    {submitError}
                  </p>
                )}

                <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={resetAll}
                    className="px-6 py-3.5 text-xs font-semibold tracking-widest text-stone-500 uppercase transition-colors hover:text-stone-800 disabled:opacity-50"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 py-3.5 text-sm text-ivory tracking-widest uppercase transition-colors rounded-sm bg-olive-deep hover:bg-olive-darker disabled:opacity-60"
                  >
                    {isSubmitting
                      ? 'Saving Response...'
                      : hasExistingRsvp
                        ? 'Update Response'
                        : 'Confirm Response'}
                  </button>
                </div>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="search"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="mt-6"
            >
              <p className="mb-8 text-xs sm:text-sm text-center tracking-widest uppercase font-sans text-stone-500">
                Kindly reply by {weddingConfig.rsvp.deadline}
              </p>

              <form onSubmit={handleSearch} className="space-y-5 font-sans">
                <div>
                  <label className="block mb-2 text-sm tracking-wide text-olive-deep">
                    Please enter your name
                  </label>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    required
                    disabled={isSearching}
                    placeholder="e.g., Juan Dela Cruz"
                    className="w-full p-4 text-base sm:text-lg border rounded-sm border-stone-300 focus:border-mocha focus:ring-1 focus:ring-mocha outline-none bg-paper text-stone-800"
                  />
                  {searchError && <p className="mt-2 text-sm text-red-600">{searchError}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSearching}
                  className="w-full py-4 text-sm text-ivory tracking-widest uppercase transition-colors rounded-sm bg-olive-deep hover:bg-olive-darker disabled:opacity-60"
                >
                  {isSearching ? 'Searching Guest List...' : 'Find Invitation'}
                </button>
              </form>

              {/* Multiple-Match Pick-List */}
              {choices.length > 0 && (
                <div className="mt-6 pt-6 border-t border-stone-200 font-sans">
                  <p className="mb-3 text-xs tracking-widest uppercase text-stone-500">
                    Multiple guests matched — tap your name:
                  </p>
                  <ul className="space-y-2">
                    {choices.map((choice) => (
                      <li key={choice.name}>
                        <button
                          type="button"
                          disabled={isSearching}
                          onClick={() => handleSelectChoice(choice)}
                          className="w-full text-left px-4 py-3 rounded-sm border border-stone-200 bg-paper hover:border-mocha hover:bg-stone-50 transition-colors flex items-center justify-between gap-2"
                        >
                          <div>
                            <p className="font-serif text-lg text-olive-deep">{choice.name}</p>
                            <p className="text-xs text-stone-500">
                              {choice.role}
                              {choice.group ? ` · ${choice.group}` : ''}
                            </p>
                          </div>
                          <span className="text-xs tracking-widest uppercase text-olive-deep">
                            Select →
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
