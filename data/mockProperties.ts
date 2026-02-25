export interface Property {
  id: string;
  title: string;
  location: string;
  imageUrl: string;
  images: string[];
  rating: number;
  reviewCount: number;
  pricePerNight: number;
  distance?: string;
  host: {
    name: string;
    avatar: string;
    isSuperhost: boolean;
  };
  amenities: string[];
  description: string;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  category?: string;
}

export const mockProperties: Property[] = [
  {
    id: '1',
    title: 'Beachfront Villa with Ocean Views',
    location: 'Malibu, California',
    imageUrl: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80',
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    ],
    rating: 4.9,
    reviewCount: 127,
    pricePerNight: 450,
    distance: '2.5 miles away',
    host: {
      name: 'Sarah',
      avatar: '',
      isSuperhost: true,
    },
    amenities: ['WiFi', 'Free parking', 'Pool', 'Kitchen', 'Air conditioning', 'TV'],
    description: 'Wake up to breathtaking ocean views in this stunning beachfront villa. Perfect for a romantic getaway or family vacation, featuring direct beach access and modern amenities.',
    bedrooms: 3,
    bathrooms: 2,
    maxGuests: 6,
    category: 'beachfront',
  },
  {
    id: '2',
    title: 'Cozy Mountain Cabin Retreat',
    location: 'Aspen, Colorado',
    imageUrl: 'https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=800&q=80',
      'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=800&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    ],
    rating: 4.8,
    reviewCount: 89,
    pricePerNight: 320,
    distance: '12 miles away',
    host: {
      name: 'Michael',
      avatar: '',
      isSuperhost: true,
    },
    amenities: ['WiFi', 'Free parking', 'Kitchen', 'Air conditioning', 'TV'],
    description: 'Escape to this charming mountain cabin surrounded by pine trees and hiking trails. Features a cozy fireplace, full kitchen, and stunning mountain views.',
    bedrooms: 2,
    bathrooms: 1,
    maxGuests: 4,
    category: 'cabins',
  },
  {
    id: '3',
    title: 'Modern Downtown Loft',
    location: 'Brooklyn, New York',
    imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80',
      'https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=800&q=80',
    ],
    rating: 4.7,
    reviewCount: 203,
    pricePerNight: 280,
    distance: '0.8 miles away',
    host: {
      name: 'Emily',
      avatar: '',
      isSuperhost: false,
    },
    amenities: ['WiFi', 'Kitchen', 'Air conditioning', 'TV'],
    description: 'Industrial-chic loft in the heart of Brooklyn. Walking distance to trendy restaurants, cafes, and entertainment. Perfect for urban explorers.',
    bedrooms: 1,
    bathrooms: 1,
    maxGuests: 2,
    category: 'unique',
  },
  {
    id: '4',
    title: 'Lakeside Cottage with Dock',
    location: 'Lake Tahoe, Nevada',
    imageUrl: 'https://images.unsplash.com/photo-1499696010180-025ef6e1a8f9?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1499696010180-025ef6e1a8f9?w=800&q=80',
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    ],
    rating: 4.9,
    reviewCount: 156,
    pricePerNight: 380,
    distance: '5 miles away',
    host: {
      name: 'David',
      avatar: '',
      isSuperhost: true,
    },
    amenities: ['WiFi', 'Free parking', 'Kitchen', 'TV'],
    description: 'Tranquil lakeside cottage with private dock. Enjoy kayaking, fishing, or simply relaxing by the water. Perfect for nature lovers.',
    bedrooms: 2,
    bathrooms: 2,
    maxGuests: 5,
    category: 'mountains',
  },
  {
    id: '5',
    title: 'Historic Castle Estate',
    location: 'Scottish Highlands',
    imageUrl: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80',
      'https://images.unsplash.com/photo-1605283176568-9b41fde6c2e8?w=800&q=80',
      'https://images.unsplash.com/photo-1585543805890-6051f7829f98?w=800&q=80',
    ],
    rating: 5.0,
    reviewCount: 78,
    pricePerNight: 890,
    distance: '18 miles away',
    host: {
      name: 'William',
      avatar: '',
      isSuperhost: true,
    },
    amenities: ['WiFi', 'Free parking', 'Kitchen', 'TV'],
    description: 'Live like royalty in this magnificent 16th-century castle. Features grand halls, period furnishings, and sprawling gardens.',
    bedrooms: 5,
    bathrooms: 4,
    maxGuests: 10,
    category: 'castles',
  },
  {
    id: '6',
    title: 'Tropical Treehouse Escape',
    location: 'Bali, Indonesia',
    imageUrl: 'https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=800&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80',
    ],
    rating: 4.9,
    reviewCount: 234,
    pricePerNight: 195,
    distance: '3 miles away',
    host: {
      name: 'Made',
      avatar: '',
      isSuperhost: true,
    },
    amenities: ['WiFi', 'Pool', 'Kitchen'],
    description: 'Unique treehouse nestled in lush jungle. Experience Bali from a new perspective with panoramic views and open-air living.',
    bedrooms: 1,
    bathrooms: 1,
    maxGuests: 2,
    category: 'unique',
  },
  {
    id: '7',
    title: 'Desert Adobe Sanctuary',
    location: 'Santa Fe, New Mexico',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
    ],
    rating: 4.8,
    reviewCount: 92,
    pricePerNight: 265,
    distance: '7 miles away',
    host: {
      name: 'Maria',
      avatar: '',
      isSuperhost: false,
    },
    amenities: ['WiFi', 'Free parking', 'Kitchen', 'Air conditioning'],
    description: 'Authentic adobe home with Southwest charm. Features traditional architecture, private courtyard, and stunning desert sunsets.',
    bedrooms: 2,
    bathrooms: 2,
    maxGuests: 4,
    category: 'trending',
  },
  {
    id: '8',
    title: 'Luxury Yacht Experience',
    location: 'Miami, Florida',
    imageUrl: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=800&q=80',
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
      'https://images.unsplash.com/photo-1605281317010-fe5ffe798166?w=800&q=80',
    ],
    rating: 4.9,
    reviewCount: 145,
    pricePerNight: 720,
    distance: '1 mile away',
    host: {
      name: 'Captain James',
      avatar: '',
      isSuperhost: true,
    },
    amenities: ['WiFi', 'Kitchen', 'Air conditioning', 'TV'],
    description: 'Set sail in style on this luxurious yacht. Includes full crew service, gourmet dining, and access to water sports equipment.',
    bedrooms: 3,
    bathrooms: 3,
    maxGuests: 6,
    category: 'boats',
  },
];
