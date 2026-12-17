import heroPoster from '../assets/hero.png';
import polaroid1 from '../assets/1.jpg';
import polaroid2 from '../assets/polaroid-2.jpg';
import polaroid3 from '../assets/polaroid-3.jpg';
import churchImg from '../assets/church.jpg';
import venueImg from '../assets/venue.jpg';
import maidOfHonorImg from '../assets/women.png';
import bestManImg from '../assets/men.png';

export const weddingConfig = {
  couple: {
    displayName: 'N & J',
    heroTitle: 'N & J',
    monogram: 'N & J',
    inviteLine1: "you're cordially invited",
    inviteLine2: 'to the adventure that is...',
    hashtag: '#NandJ2027',
  },

  date: {
    // ISO 8601 date-time in Philippine Standard Time (+08:00) for countdown & calendar links
    iso: '2027-04-24T14:00:00+08:00',
    display: '04 · 24 · 2027',
    longDisplay: 'April 24, 2027',
    calendarTitle: 'N & J Wedding',
    calendarDescription:
      'Ceremony at San Roque Parish Church followed by reception at Auravel Grande Hotel & Resort, San Pablo City, Laguna.',
    calendarDurationHours: 6,
  },

  rsvp: {
    deadline: 'March 15, 2027',
    scriptUrl:
      import.meta.env.VITE_GOOGLE_SCRIPT_URL ||
      'https://script.google.com/macros/s/AKfycbyzTIYr-MDGGIvaAdWMFmGi3powGGsKMMsxHO3xBBXbvbVCm7BHHF_8tQ5qFmrsHbzQYg/exec',
  },

  media: {
    /**
     * Drop your compressed MP4 into /public/prenup.mp4 and set this to '/prenup.mp4',
     * OR paste a hosted MP4 URL (e.g. Cloudinary / Cloudflare R2).
     * While empty, the poster image displays cleanly as the ambient background.
     */
    prenupVideoUrl: '/james%20doakes%20dexter%20meme.mp4',
    prenupPoster: heroPoster,
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/playlist/1izSVrHOiV7JsKs0B51QiF?utm_source=generator',
  },

  moments: [
    { id: 1, title: 'First Sight', img: polaroid1, rotate: -5 },
    { id: 2, title: 'The Proposal', img: polaroid2, rotate: 4 },
    { id: 3, title: 'Always', img: polaroid3, rotate: -2 },
  ],

  venues: {
    church: {
      title: 'The Ceremony',
      name: 'San Roque Parish Church',
      city: 'San Pablo City, Laguna',
      address: 'Colago Ave, San Pablo City, Laguna',
      time: 'TBA',
      note: 'Please arrive 30 minutes before the ceremony',
      image: churchImg,
      mapQuery: 'San+Roque+Parish+Church+San+Pablo+City+Laguna',
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=San+Roque+Parish+Church+San+Pablo+City+Laguna',
      wazeUrl:
        'https://waze.com/ul?q=San%20Roque%20Parish%20Church%20San%20Pablo%20City%20Laguna&navigate=yes',
    },
    reception: {
      title: 'The Reception',
      name: 'Auravel Grande Hotel & Resort',
      city: 'San Pablo City, Laguna',
      address: 'San Francisco Calihan, San Pablo City, Laguna',
      time: 'TBA',
      note: 'Dinner & celebration immediately following the ceremony',
      image: venueImg,
      mapQuery: 'Auravel+Grande+Hotel+and+Resort+San+Pablo+City+Laguna',
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Auravel+Grande+Hotel+and+Resort+San+Pablo+City+Laguna',
      wazeUrl:
        'https://waze.com/ul?q=Auravel%20Grande%20Hotel%20and%20Resort%20San%20Pablo%20City%20Laguna&navigate=yes',
    },
  },

  sponsors: {
    ninongs: [
      'Mr. Juan Dela Cruz',
      'Mr. TBA',
      'Mr. TBA',
      'Mr. TBA',
      'Mr. TBA',
      'Mr. TBA',
      'Mr. TBA',
      'Mr. TBA',
      'Mr. TBA',
    ],
    ninangs: [
      'Ms. Maria Clara',
      'Ms. TBA',
      'Ms. TBA',
      'Ms. TBA',
      'Ms. TBA',
      'Ms. TBA',
      'Ms. TBA',
      'Ms. TBA',
      'Ms. TBA',
    ],
  },

  entourage: {
    vips: [
      { role: 'Best Man', name: 'TBA', image: bestManImg },
      { role: 'Maid of Honor', name: 'TBA', image: maidOfHonorImg },
    ],
    groomsmen: ['TBA', 'TBA', 'TBA', 'TBA'],
    bridesmaids: ['TBA', 'TBA', 'TBA', 'TBA'],
  },
} as const;
