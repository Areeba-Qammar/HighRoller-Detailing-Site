// Edit everything about the business in this one file.
// Colors, name, phone, prices, towns, reviews, socials, stats.

const SITE_URL = 'https://highroller-mobile-detailing.vercel.app';

const site = {
  SITE_URL,

  name: 'Highroller Mobile Detailing',
  shortName: 'Highroller',
  tagline: 'Showroom shine, delivered to your driveway.',
  description:
    'Premium mobile car detailing in Myrtle Beach, SC. Ceramic coatings, full interior and exterior details for cars, trucks, boats and RVs. We come to you.',
  trade: 'Mobile car detailing',
  owner: 'Logan',

  phone: '+18437422717',
  phoneDisplay: '(843) 742-2717',

  baseCity: 'Myrtle Beach, SC',
  serviceArea: [
    'Myrtle Beach',
    'North Myrtle Beach',
    'Socastee',
    'Carolina Forest',
    'Surfside Beach',
    'Murrells Inlet',
    'Conway',
    'Pawleys Island',
  ],
  geo: { lat: 33.583877, lng: -78.9618856 },
  hours: 'Mon to Sat, 9 AM to 6 PM',

  rating: {
    value: '5.0',
    count: 14,
    url: 'https://www.google.com/maps/place/Highroller+Mobile+Detailing/@33.583877,-78.9618856,10z/data=!4m6!3m5!1s0x665fcfad41885c65:0x222254a51c3b7d31!8m2!3d33.583877!4d-78.9618856!16s%2Fg%2F11rxm_6k8d',
  },

  stats: [
    { value: 500, suffix: '+', label: 'Vehicles detailed' },
    { value: 5, suffix: '.0', label: 'Google rating' },
    { value: 8, suffix: '', label: 'Towns covered' },
    { value: 100, suffix: '%', label: 'Five star reviews' },
  ],

  packages: [
    {
      name: 'Express Wash',
      price: 79,
      image: '/images/car-1.webp',
      blurb: 'The fast refresh. Hand wash, wheels, tires, windows and a quick interior wipe down.',
      features: ['Foam hand wash', 'Wheel and tire shine', 'Exterior windows', 'Quick interior wipe'],
    },
    {
      name: 'Interior Deep Clean',
      price: 149,
      image: '/images/car-13-card.webp',
      blurb: 'Every seam, vent and seat. Steam, extraction and conditioning for a factory fresh cabin.',
      features: ['Full vacuum and steam', 'Shampoo and extraction', 'Leather conditioning', 'Interior glass and trim'],
    },
    {
      name: 'Full Detail',
      price: 249,
      image: '/images/car-2-card.webp',
      blurb: 'Inside and out, bumper to bumper. Our most popular package for a reason.',
      features: ['Everything in Express', 'Everything in Interior', 'Clay bar and sealant', 'Engine bay wipe down'],
      featured: true,
    },
    {
      name: 'Ceramic Coating',
      price: 599,
      image: '/images/car-15.webp',
      blurb: 'Years of gloss and protection. Paint correction followed by a professional ceramic coat.',
      features: ['Single stage correction', 'Professional grade coating', 'Hydrophobic finish', 'Multi year protection'],
    },
  ],
  packagesNote: 'Prices are starting points for sedans. Trucks, SUVs, boats and RVs quoted by size and condition.',

  addons: [
    { name: 'Pet hair removal', price: 40 },
    { name: 'Engine bay detail', price: 50 },
    { name: 'Headlight restoration', price: 60 },
    { name: 'Odor removal', price: 75 },
  ],

  reviews: [
    {
      name: 'Brian F',
      when: '7 months ago',
      text: 'Excellent job on my ceramic coating! Thank you very much for the incredible job! Definitely recommend giving Logan a call!',
    },
    {
      name: 'Alexis Brock',
      when: '2 years ago',
      text: 'Logan is very flexible and always does an amazing job! Plus he is mobile so he can always come to you no matter where you are! Love the results every time, I recommend him to everyone!',
    },
    {
      name: 'Christina Craig',
      when: 'a year ago',
      text: 'Logan detailed our car yesterday and it looks brand new. He pays exceptional attention to details. Do not hesitate to call Logan, he does an excellent job',
    },
  ],

  socials: [
    { name: 'Instagram', url: 'https://instagram.com', color: '#E1306C' },
    { name: 'Facebook', url: 'https://facebook.com', color: '#1877F2' },
    { name: 'TikTok', url: 'https://tiktok.com', color: '#69C9D0' },
  ],

  heroImage: '/images/car-3.webp',
  aboutImage: '/images/car-11.webp',

  beforeAfterPairs: [
    { before: '/images/car-5-before.webp', after: '/images/car-5.webp', label: 'Jeep Wrangler, full detail' },
    { before: '/images/car-16-before.webp', after: '/images/car-16.webp', label: 'Ford F-250, exterior detail' },
  ],

  rubToClean: {
    before: '/images/car-10-before.webp',
    after: '/images/car-10.webp',
  },

  marquee: [
    '/images/car-2.webp',
    '/images/car-3.webp',
    '/images/car-4.webp',
    '/images/car-19.webp',
    '/images/car-12.webp',
    '/images/car-7.webp',
    '/images/car-9.webp',
    '/images/car-10.webp',
  ],

  portfolio: [
    { src: '/images/car-4-sq.webp', alt: 'Green BMW convertible after detail' },
    { src: '/images/car-6-sq.webp', alt: 'Silver Jeep Grand Cherokee SRT' },
    { src: '/images/car-8-sq.webp', alt: 'White Rolls Royce Ghost' },
    { src: '/images/car-9-sq.webp', alt: 'Boat interior detail at the dock' },
    { src: '/images/car-7-sq.webp', alt: 'Class A motorhome wash and wax' },
    { src: '/images/car-12-sq.webp', alt: 'Show truck on massive wheels' },
    { src: '/images/car-17-sq.webp', alt: 'Black GMC Yukon Denali' },
    { src: '/images/car-19-sq.webp', alt: 'Lime green McLaren 650S' },
  ],

  colors: {
    base: '#0B0F14',
    surface: '#151C25',
    edge: '#232E3B',
    accent: '#D8AE4F',
    accentSoft: '#E8CE8A',
    text: '#F2F0EA',
    muted: '#96A2AE',
  },
};

module.exports = site;
