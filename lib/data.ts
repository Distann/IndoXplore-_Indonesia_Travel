// lib/data.ts

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR',
    minimumFractionDigits: 0, maximumFractionDigits: 0,
  }).format(price).replace('IDR', 'Rp')
}

export const heroSlides = [
  {
    id: 'h1', title: 'Discover Bali',
    subtitle: 'Experience the Island of Gods with our premium tour packages and custom itineraries.',
    location: 'Bali, Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1600&q=80',
    cta: 'Explore Tours', ctaHref: '/tours',
  },
  {
    id: 'h2', title: 'Komodo Island',
    subtitle: 'Encounter the legendary Komodo dragons and snorkel in pristine coral gardens.',
    location: 'Komodo, NTT',
    image: 'https://images.unsplash.com/photo-1570789210967-2cac24afeb00?w=1600&q=80',
    cta: 'Book Adventure', ctaHref: '/tours',
  },
  {
    id: 'h3', title: 'Raja Ampat',
    subtitle: "Dive into the world's most biodiverse marine ecosystem with crystal-clear waters.",
    location: 'Raja Ampat, Papua',
    image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=1600&q=80',
    cta: 'Dive In', ctaHref: '/activities',
  },
]

export const stats = [
  { value: '50,000+', label: 'Happy Travelers' },
  { value: '200+',    label: 'Tour Packages' },
  { value: '34+',     label: 'Destinations' },
  { value: '12+',     label: 'Years Experience' },
]

// TOURS — semua foto pemandangan alam Indonesia
export const tours = [
  {
    id: 't1', title: 'Mount Batur Sunrise Trek',
    description: 'Hike the active volcano at dawn and witness a breathtaking sunrise above the clouds.',
    location: 'Kintamani, Bali', category: 'Adventure',
    image: 'https://images.unsplash.com/photo-1604999565976-8913ad2ddb37?w=800&q=80',
    price: 700000, duration: '6 Hours', type: 'Private', rating: 4.9, reviews: 312, highlight: 'Best Seller',
  },
  {
    id: 't2', title: 'Bali Cultural Heritage Tour',
    description: 'Immerse yourself in Balinese culture — from sacred temple ceremonies to traditional dances.',
    location: 'Ubud, Bali', category: 'Culture',
    image: 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&q=80',
    price: 850000, duration: '3 Days', type: 'Private', rating: 4.8, reviews: 512, highlight: 'Top Rated',
  },
  {
    id: 't3', title: 'Komodo Dragon Expedition',
    description: 'Encounter the legendary Komodo dragons and snorkel in pristine coral gardens.',
    location: 'Komodo, NTT', category: 'Adventure',
    image: 'https://images.unsplash.com/photo-1570789210967-2cac24afeb00?w=800&q=80',
    price: 3500000, duration: '3 Days', type: 'Group', rating: 4.9, reviews: 234, highlight: 'Popular',
  },
  {
    id: 't4', title: 'Nusa Penida Island Hopping',
    description: 'Visit Kelingking Beach, Angel Billabong, and Broken Beach on this epic day trip.',
    location: 'Nusa Penida, Bali', category: 'Beach',
    image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800&q=80',
    price: 950000, duration: '1 Day', type: 'Group', rating: 4.7, reviews: 489, highlight: null,
  },
  {
    id: 't5', title: 'Tegalalang Rice Terrace Walk',
    description: 'Walk through the iconic Tegalalang rice terraces and explore the lush jungle valleys.',
    location: 'Ubud, Bali', category: 'Nature',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    price: 650000, duration: '1 Day', type: 'Private', rating: 4.8, reviews: 623, highlight: null,
  },
  {
    id: 't6', title: 'Mount Bromo Sunrise Tour',
    description: 'Witness the iconic sunrise over the smoking crater of Mount Bromo in East Java.',
    location: 'Probolinggo, Java', category: 'Adventure',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    price: 1200000, duration: '2 Days', type: 'Group', rating: 4.9, reviews: 187, highlight: 'Must Try',
  },
  {
    id: 't7', title: 'Uluwatu Cliff Temple & Sunset',
    description: 'Visit the dramatic clifftop Uluwatu Temple perched 70m above the Indian Ocean at golden hour.',
    location: 'Uluwatu, Bali', category: 'Culture',
    image: 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&q=80',
    price: 450000, duration: '4 Hours', type: 'Group', rating: 4.8, reviews: 891, highlight: null,
  },
  {
    id: 't8', title: 'Lovina Dolphin & Snorkel Tour',
    description: 'Watch wild dolphins leap at sunrise then snorkel in the calm azure waters of north Bali.',
    location: 'Lovina, Bali', category: 'Beach',
    image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=800&q=80',
    price: 350000, duration: '4 Hours', type: 'Group', rating: 4.6, reviews: 278, highlight: null,
  },
]

export const activities = [
  {
    id: 'a1', title: 'Kintamani Volcano Cycling',
    description: 'Cycle downhill through volcanic highlands, passing traditional villages and rice paddies.',
    location: 'Kintamani, Bali', category: 'adventure',
    image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800&q=80',
    price: 450000, duration: '6 hours', rating: 4.7, reviews: 284,
  },
  {
    id: 'a2', title: 'Tegalalang Rice Terrace Swing',
    description: 'Soar above the iconic Tegalalang rice terraces on a thrilling jungle swing.',
    location: 'Ubud, Bali', category: 'adventure',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    price: 350000, duration: '3 hours', rating: 4.6, reviews: 421,
  },
  {
    id: 'a3', title: 'Jimbaran Sunset Seafood Dinner',
    description: 'Dine on fresh seafood with your feet in the sand as the sun sets over the Indian Ocean.',
    location: 'Jimbaran, Bali', category: 'culinary',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    price: 550000, duration: '3 hours', rating: 4.8, reviews: 562,
  },
  {
    id: 'a4', title: 'Uluwatu Kecak Fire Dance',
    description: 'Watch the mesmerizing Kecak fire dance at sunset on the clifftop Uluwatu Temple.',
    location: 'Uluwatu, Bali', category: 'culture',
    image: 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&q=80',
    price: 250000, duration: '2 hours', rating: 4.9, reviews: 789,
  },
  {
    id: 'a5', title: 'Ayung River White Water Rafting',
    description: 'Navigate the exciting rapids of the Ayung River surrounded by lush tropical jungle.',
    location: 'Ubud, Bali', category: 'adventure',
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80',
    price: 400000, duration: '4 hours', rating: 4.7, reviews: 345,
  },
  {
    id: 'a6', title: 'Balinese Cooking Class',
    description: 'Learn to cook authentic Balinese dishes with a local family in their traditional compound.',
    location: 'Ubud, Bali', category: 'culinary',
    image: 'https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=800&q=80',
    price: 350000, duration: '4 hours', rating: 4.8, reviews: 198,
  },
]

// VEHICLES — foto MOBIL yang benar, bukan pemandangan
export const vehicles = [
  {
    id: 'v1', name: 'Toyota Avanza', category: 'Economy',
    seats: 7, fuel: 'Petrol', transmission: 'Manual/Auto',
    halfDayPrice: 300000, fullDayPrice: 550000, rating: 4.7, badge: null,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80',
  },
  {
    id: 'v2', name: 'Toyota Innova Reborn', category: 'Comfort',
    seats: 7, fuel: 'Diesel', transmission: 'Auto',
    halfDayPrice: 500000, fullDayPrice: 900000, rating: 4.8, badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80',
  },
  {
    id: 'v3', name: 'Toyota Hiace', category: 'Comfort / Van',
    seats: 15, fuel: 'Diesel', transmission: 'Manual',
    halfDayPrice: 700000, fullDayPrice: 1200000, rating: 4.7, badge: null,
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80',
  },
  {
    id: 'v4', name: 'Toyota Alphard', category: 'Premium Luxury',
    seats: 7, fuel: 'Petrol', transmission: 'Auto',
    halfDayPrice: 1200000, fullDayPrice: 2200000, rating: 5.0, badge: 'Luxury',
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&q=80',
  },
]

export const blogPosts = [
  {
    id: 'b1', title: '10 Must-Visit Hidden Gems in Indonesia 2024',
    excerpt: 'Beyond the tourist trail, Indonesia hides extraordinary destinations waiting to be discovered by adventurous travelers.',
    category: 'Destinations', date: '2024-12-15', readTime: '8 min read',
    author: 'Dewi Rahayu', authorAvatar: 'https://i.pravatar.cc/40?img=1',
    image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800&q=80', featured: true,
  },
  {
    id: 'b2', title: 'The Complete Guide to Diving in Raja Ampat',
    excerpt: "Everything you need to know about planning the perfect diving trip to the world's most biodiverse marine ecosystem.",
    category: 'Adventure', date: '2024-12-08', readTime: '12 min read',
    author: 'Bagas Pratama', authorAvatar: 'https://i.pravatar.cc/40?img=3',
    image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=800&q=80', featured: true,
  },
  {
    id: 'b3', title: 'Understanding Balinese Culture and Traditions',
    excerpt: 'A complete guide to temple etiquette, traditional dances, and local customs for respectful travel.',
    category: 'Culture', date: '2024-11-20', readTime: '6 min read',
    author: 'Sari Dewi', authorAvatar: 'https://i.pravatar.cc/40?img=5',
    image: 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&q=80', featured: false,
  },
  {
    id: 'b4', title: 'Best Time to Visit Bali: Month-by-Month Guide',
    excerpt: 'Plan your perfect Bali trip with our comprehensive guide to weather, festivals, and crowd levels.',
    category: 'Travel Tips', date: '2024-11-10', readTime: '7 min read',
    author: 'Dewi Rahayu', authorAvatar: 'https://i.pravatar.cc/40?img=1',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80', featured: false,
  },
  {
    id: 'b5', title: 'Mount Batur Trek: What to Expect',
    excerpt: 'Everything you need to know before hiking the iconic Mount Batur volcano at sunrise.',
    category: 'Adventure', date: '2024-10-25', readTime: '5 min read',
    author: 'Bagas Pratama', authorAvatar: 'https://i.pravatar.cc/40?img=3',
    image: 'https://images.unsplash.com/photo-1604999565976-8913ad2ddb37?w=800&q=80', featured: false,
  },
  {
    id: 'b6', title: 'Komodo Island: The Ultimate Visitor Guide',
    excerpt: 'Everything from boat trips to dragon encounters — plan your Komodo adventure right.',
    category: 'Destinations', date: '2024-10-15', readTime: '9 min read',
    author: 'Sari Dewi', authorAvatar: 'https://i.pravatar.cc/40?img=5',
    image: 'https://images.unsplash.com/photo-1570789210967-2cac24afeb00?w=800&q=80', featured: false,
  },
]