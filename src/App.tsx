import Hero from './Hero';
import Polaroids from './polaroids';
import Details from './details';
import VenueDetails from './venuedeets';
import Sponsors from './sponsors';
import Entourage from './entourage';
import RSVPModal from './RSVPModal';
import FloatingPlayer from './player';

export default function App() {
  return (
    <div className="bg-[#FAFAF5] text-stone-800 min-h-screen">
      <Hero />
      <FloatingPlayer />
      <Polaroids />
      <Details />
      <VenueDetails />
      <Sponsors />
      <Entourage />
      <RSVPModal />
      
    </div>
  );
}