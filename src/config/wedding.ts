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
    displayName: 'Jim & Niña',
    heroTitle: 'Jim & Niña',
    monogram: 'J & N',
    inviteLine1: "you're cordially invited",
    inviteLine2: 'to the adventure that is...',
    hashtag: '#JimAndNina2027',
  },

  date: {
    // ISO 8601 date-time in Philippine Standard Time (+08:00) for countdown & calendar links
    iso: '2027-04-24T14:00:00+08:00',
    display: '04 · 24 · 2027',
    longDisplay: 'April 24, 2027',
    calendarTitle: 'Jim & Niña Wedding',
    calendarDescription:
      'Ceremony at San Roque Parish Church (Buncayo) followed by reception at Auravel Grande Hotel & Resort, San Pablo City, Laguna.',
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
      name: 'San Roque Parish Church (Buncayo)',
      city: 'San Pablo City, Laguna',
      address: 'Buncayo, San Pablo City, Laguna',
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

  attire: {
    theme: 'Modern Filipiniana',
    guestNote:
      'Guests are encouraged to wear Modern Filipiniana. However, if this is not possible, you may use our wedding color palette as a guide when choosing your attire.',
    guestPalette: [
      { name: 'Olive Green', hex: '#6B7A4F' },
      { name: 'Champagne', hex: '#F7E7CE' },
      { name: 'Light Mocha', hex: '#C9AD8C' },
      { name: 'Butter Yellow', hex: '#F5E6A3' },
    ],
    sponsors: {
      ninang: {
        title: 'Ninang',
        description: 'Modern Filipiniana Gown',
        palette: [
          { name: 'Champagne', hex: '#F7E7CE' },
          { name: 'Dusty Beige', hex: '#B7A89B' },
        ],
      },
      ninong: {
        title: 'Ninong',
        items: ['Neutral-colored Barong Tagalog', 'Black pants'],
      },
    },
  },

  sponsors: {
    subtitle: 'To provide guidance, support, and wisdom as we begin our journey',
    ninongs: [
      'Mr. Limuel Ilagan',
      'Mr. Norvin Sotoya',
      'Mr. Alex Baet',
      'Mr. Reynold Astronomo',
      'Mr. Jeffrey Vargas',
      'Mr. Poljon Astronomo',
      'Mr. Ninong Manny', // TODO: confirm full name
      'Mr. Jojo Coronado',
      'Mr. Paul Jess Estrellado',
      'Mr. Jun Alad',
      'Hon. Benjamin Felismino',
      'Mr. Angko', // TODO: confirm full name
      'Mr. Ocs', // TODO: confirm full name
      'Mr. Jon Vincent Viriña',
      'Mr. Jonathan Viterbo',
      'Mr. Rene Boy Marco',
    ],
    ninangs: [
      'Mrs. Jacquiline Ilagan',
      'Mrs. Maela Dipon',
      'Mrs. Lilian Baet',
      'Mrs. Reng Aljama',
      'Mrs. Leilani Vargas',
      'Ms. Maylin Marco',
      'Ms. Ninang Leet', // TODO: confirm full name
      'Mrs. Genalyn de Guzman',
      'Mrs. Jessa Estrellado',
      'Mrs. Apple Joy Dorado',
      'Mrs. Almie', // TODO: confirm full name
      'Mrs. Angko', // TODO: confirm full name
      'Mrs. Jona Yoshimura',
      'Mrs. Joan Sarmiento',
      'Ms. Trixie Collins',
      'Mrs. Girly Rowen Marco',
    ],
  },

  entourage: {
    vips: [
      { role: 'Best Man', name: 'Mr. Jan Matthew Pasco', image: bestManImg },
      { role: 'Maid of Honor', name: 'Ms. Kian Tamia Samson', image: maidOfHonorImg },
    ],
    secondarySponsors: [
      {
        role: 'Candle',
        meaning: 'To light our path',
        members: ['Mr. Dirk Samson', 'Ms. Madeleine Pasco'],
      },
      {
        role: 'Veil',
        meaning: 'To clothe us as one',
        members: ['Mr. Jonas Meynard Pasco', 'Ms. Joana Rica Bermejo'],
      },
      {
        role: 'Cord',
        meaning: 'To bind us together',
        members: ['Mr. Lester Lynel Hernandez', 'Ms. Shiela Marie Esguerra'],
      },
    ],
    // TODO: replace with finalized groomsmen & bridesmaids names
    groomsmen: ['TBA', 'TBA', 'TBA', 'TBA', 'TBA', 'TBA', 'TBA'],
    bridesmaids: ['TBA', 'TBA', 'TBA', 'TBA', 'TBA', 'TBA', 'TBA'],
    bearers: [
      { role: 'Ring Bearer', name: 'Maxene Louise Pasco' },
      { role: 'Coin Bearer', name: 'Althea Jade Balita' },
      { role: 'Bible Bearer', name: 'Finn Theodore Macandile' },
    ],
    flowerGirls: [
      'Zarina Therese Ilagan',
      'Zaria Marie Ilagan',
      'Samarah Behati Fernes',
      'Elizabeth Claire Tenorio',
    ],
  },
} as const;
