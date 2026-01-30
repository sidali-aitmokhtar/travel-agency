// Simple CMS Data Structure
// This can be easily extended to fetch from an API or JSON file

export interface Destination {
  id: string;
  name: string;
  country: string;
  description: string;
  image: string;
  price: number;
  duration: string;
  highlights: string[];
  rating: number;
}

export interface Tour {
  id: string;
  title: string;
  destination: string;
  description: string;
  image: string;
  price: number;
  duration: string;
  groupSize: string;
  includes: string[];
  rating: number;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
  image?: string;
}

export const destinations: Destination[] = [
  {
    id: '1',
    name: 'Santorini',
    country: 'Greece',
    description: 'Experience the stunning sunsets and white-washed buildings of this iconic Greek island.',
    image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800',
    price: 1299,
    duration: '7 days',
    highlights: ['Sunset Views', 'Wine Tasting', 'Beach Hopping', 'Ancient Ruins'],
    rating: 4.8,
  },
  {
    id: '2',
    name: 'Bali',
    country: 'Indonesia',
    description: 'Discover tropical paradise with lush rice terraces, ancient temples, and pristine beaches.',
    image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800',
    price: 899,
    duration: '10 days',
    highlights: ['Temple Tours', 'Rice Terraces', 'Beach Resorts', 'Spa Retreats'],
    rating: 4.9,
  },
  {
    id: '3',
    name: 'Tokyo',
    country: 'Japan',
    description: 'Immerse yourself in the perfect blend of traditional culture and modern innovation.',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
    price: 1599,
    duration: '8 days',
    highlights: ['Temples & Shrines', 'Cherry Blossoms', 'Sushi Tours', 'Tech Districts'],
    rating: 4.7,
  },
  {
    id: '4',
    name: 'Paris',
    country: 'France',
    description: 'The City of Light offers romance, art, and world-class cuisine at every corner.',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800',
    price: 1199,
    duration: '6 days',
    highlights: ['Eiffel Tower', 'Louvre Museum', 'Seine Cruise', 'Fine Dining'],
    rating: 4.6,
  },
  {
    id: '5',
    name: 'Maldives',
    country: 'Maldives',
    description: 'Luxury overwater bungalows and crystal-clear waters await in this tropical paradise.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    price: 2499,
    duration: '5 days',
    highlights: ['Overwater Villas', 'Snorkeling', 'Spa Treatments', 'Sunset Cruises'],
    rating: 4.9,
  },
  {
    id: '6',
    name: 'New York',
    country: 'USA',
    description: 'The city that never sleeps offers endless entertainment, culture, and iconic landmarks.',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800',
    price: 1399,
    duration: '7 days',
    highlights: ['Broadway Shows', 'Statue of Liberty', 'Central Park', 'Museums'],
    rating: 4.5,
  },
];

export const tours: Tour[] = [
  {
    id: '1',
    title: 'European Grand Tour',
    destination: 'Multiple Cities',
    description: 'Explore the best of Europe in this comprehensive 14-day journey through 5 countries.',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800',
    price: 2999,
    duration: '14 days',
    groupSize: 'Small Group (12 max)',
    includes: ['Accommodation', 'Breakfast', 'Guided Tours', 'Transportation'],
    rating: 4.8,
  },
  {
    id: '2',
    title: 'Asian Adventure',
    destination: 'Southeast Asia',
    description: 'Discover the vibrant cultures and stunning landscapes of Thailand, Vietnam, and Cambodia.',
    image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?w=800',
    price: 1999,
    duration: '12 days',
    groupSize: 'Small Group (15 max)',
    includes: ['Hotels', 'Meals', 'Local Guides', 'Internal Flights'],
    rating: 4.7,
  },
  {
    id: '3',
    title: 'African Safari',
    destination: 'Kenya & Tanzania',
    description: 'Witness the Great Migration and experience the wildlife of the African savanna.',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319893?w=800',
    price: 3499,
    duration: '10 days',
    groupSize: 'Small Group (8 max)',
    includes: ['Lodge Stays', 'Game Drives', 'Meals', 'Park Fees'],
    rating: 4.9,
  },
  {
    id: '4',
    title: 'South American Explorer',
    destination: 'Peru & Bolivia',
    description: 'Journey to Machu Picchu and explore the ancient Incan civilization.',
    image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800',
    price: 2299,
    duration: '11 days',
    groupSize: 'Small Group (14 max)',
    includes: ['Hotels', 'Trekking Guide', 'Meals', 'Entrance Fees'],
    rating: 4.6,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    location: 'New York, USA',
    text: 'Our trip to Santorini was absolutely magical! The travel agency handled everything perfectly, and we had the most amazing experience.',
    rating: 5,
  },
  {
    id: '2',
    name: 'Michael Chen',
    location: 'London, UK',
    text: 'The European Grand Tour exceeded all expectations. Every detail was well-planned, and we saw so many incredible places.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Emma Rodriguez',
    location: 'Sydney, Australia',
    text: 'Bali was a dream come true! The agency helped us find the perfect balance of relaxation and adventure.',
    rating: 5,
  },
];

export const companyInfo = {
  name: 'Travel Agency',
  tagline: 'Your Dream Destination Awaits',
  description: 'We are a premier travel agency dedicated to creating unforgettable experiences. With years of expertise, we curate the perfect journeys tailored to your desires.',
  email: 'info@travelagency.com',
  phone: '+1 (555) 123-4567',
  address: '123 Travel Street, City, Country',
  socialMedia: {
    facebook: 'https://facebook.com/travelagency',
    instagram: 'https://instagram.com/travelagency',
    twitter: 'https://twitter.com/travelagency',
  },
};

