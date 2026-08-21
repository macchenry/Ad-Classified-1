import { User, Category, Advert, Location, Review } from '../types';

export const mockUsers: User[] = [
  {
    id: 'u1',
    name: 'Kwame Mensah',
    email: 'kwame.m@example.com',
    phone: '024 123 4567',
    avatar: 'https://i.pravatar.cc/150?u=u1',
    joinedAt: '2022-01-15T00:00:00Z',
    rating: 4.8,
    reviewCount: 3,
    isOnline: true,
    isVerified: true,
  },
  {
    id: 'u2',
    name: 'Akua Osei',
    email: 'akua.o@example.com',
    phone: '050 987 6543',
    avatar: 'https://i.pravatar.cc/150?u=u2',
    joinedAt: '2023-05-20T00:00:00Z',
    rating: 4.2,
    reviewCount: 12,
    isOnline: false,
    lastSeen: '2023-10-26T10:00:00Z',
    isVerified: false,
  }
];

export const mockReviews: Review[] = [
  {
    id: 'r1',
    sellerId: 'u1',
    reviewerName: 'Grace A.',
    reviewerAvatar: 'https://i.pravatar.cc/150?u=r1',
    rating: 5,
    comment: 'Great communication and fast transaction. Highly recommended!',
    createdAt: '2023-10-15T14:30:00Z',
  },
  {
    id: 'r2',
    sellerId: 'u1',
    reviewerName: 'John Doe',
    reviewerAvatar: 'https://i.pravatar.cc/150?u=r2',
    rating: 4,
    comment: 'Item was exactly as described. Very reliable seller.',
    createdAt: '2023-09-20T09:15:00Z',
  },
  {
    id: 'r3',
    sellerId: 'u1',
    reviewerName: 'Sarah K.',
    rating: 5,
    comment: 'Perfect! Bought a phone and it works great. Thank you!',
    createdAt: '2023-08-05T16:45:00Z',
  }
];

export const mockLocations: Location[] = [
  { id: 'l1', region: 'Greater Accra', city: 'Accra' },
  { id: 'l2', region: 'Ashanti', city: 'Kumasi' },
  { id: 'l3', region: 'Greater Accra', city: 'Tema' },
  { id: 'l4', region: 'Central', city: 'Cape Coast' },
];

export const mockCategories: Category[] = [
  { 
    id: 'c1', name: 'Vehicles', slug: 'vehicles', icon: 'Car',
    subcategories: [
      { id: 'c1-s1', name: 'Cars', slug: 'cars', icon: 'Car' },
      { id: 'c1-s2', name: 'Buses & Microbuses', slug: 'buses', icon: 'Bus' },
      { id: 'c1-s3', name: 'Motorcycles & Scooters', slug: 'motorcycles', icon: 'Bike' }
    ]
  },
  { 
    id: 'c2', name: 'Property', slug: 'property', icon: 'Home',
    subcategories: [
      { id: 'c2-s1', name: 'Houses & Apartments for Sale', slug: 'houses-sale', icon: 'Home' },
      { id: 'c2-s2', name: 'Houses & Apartments for Rent', slug: 'houses-rent', icon: 'Home' },
      { id: 'c2-s3', name: 'Land & Plots', slug: 'land', icon: 'Map' }
    ]
  },
  { 
    id: 'c3', name: 'Mobile Phones & Tablets', slug: 'mobile-phones-tablets', icon: 'Smartphone',
    subcategories: [
      { id: 'c3-s1', name: 'Mobile Phones', slug: 'mobile-phones', icon: 'Smartphone' },
      { id: 'c3-s2', name: 'Tablets', slug: 'tablets', icon: 'Tablet' },
      { id: 'c3-s3', name: 'Accessories', slug: 'accessories', icon: 'Headphones' }
    ]
  },
  { id: 'c4', name: 'Electronics', slug: 'electronics', icon: 'Tv' },
  { id: 'c5', name: 'Home, Furniture & Appliances', slug: 'home-furniture-appliances', icon: 'Sofa' },
  { id: 'c6', name: 'Health & Beauty', slug: 'health-beauty', icon: 'Heart' },
  { id: 'c7', name: 'Fashion', slug: 'fashion', icon: 'Shirt' },
  { id: 'c8', name: 'Sports, Arts & Outdoors', slug: 'sports-arts-outdoors', icon: 'Dumbbell' },
  { id: 'c9', name: 'Seeking Work - CVs', slug: 'seeking-work-cvs', icon: 'Briefcase' },
  { id: 'c10', name: 'Services', slug: 'services', icon: 'Wrench' },
  { id: 'c11', name: 'Jobs', slug: 'jobs', icon: 'Search' },
  { id: 'c12', name: 'Babies & Kids', slug: 'babies-kids', icon: 'Baby' },
  { id: 'c13', name: 'Animals & Pets', slug: 'animals-pets', icon: 'Dog' },
  { id: 'c14', name: 'Agriculture & Food', slug: 'agriculture-food', icon: 'Wheat' },
  { id: 'c15', name: 'Commercial Equipment & Tools', slug: 'commercial-equipment-tools', icon: 'Hammer' },
  { id: 'c16', name: 'Repair & Construction', slug: 'repair-construction', icon: 'Drill' },
];

export const mockAdverts: Advert[] = [
  {
    id: 'a1',
    title: 'Toyota Corolla 2018 LE White',
    description: 'Foreign used Toyota Corolla 2018 in excellent condition. No hidden faults. Buy and drive.',
    price: 155000,
    currency: 'GH₵',
    isNegotiable: true,
    category: 'c1',
    subcategoryId: 'c1-s1',
    location: mockLocations[0],
    images: [
      'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&q=80&w=600&h=400',
      'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&q=80&w=600&h=400'
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    sellerId: 'u1',
    status: 'active',
    condition: 'Used',
    createdAt: '2023-10-25T14:30:00Z',
    updatedAt: '2023-10-25T14:30:00Z',
    views: 124,
    isPromoted: true,
    attributes: {
      Make: 'Toyota',
      Model: 'Corolla',
      'Year of Manufacture': '2018',
      Color: 'White',
      Transmission: 'Automatic'
    }
  },
  {
    id: 'a2',
    title: 'Apple iPhone 13 Pro Max 256GB Sierra Blue',
    description: 'UK used iPhone 13 Pro Max, battery health 92%. Comes with original charger and box.',
    price: 7800,
    currency: 'GH₵',
    isNegotiable: false,
    category: 'c3',
    subcategoryId: 'c3-s1',
    location: mockLocations[1],
    images: [
      'https://images.unsplash.com/photo-1632661674596-618d8b64d641?auto=format&fit=crop&q=80&w=600&h=400'
    ],
    sellerId: 'u2',
    status: 'active',
    condition: 'Used',
    createdAt: '2023-10-26T09:15:00Z',
    updatedAt: '2023-10-26T09:15:00Z',
    views: 56,
    isPromoted: false,
    attributes: {
      Brand: 'Apple',
      Model: 'iPhone 13 Pro Max',
      Storage: '256GB',
      Color: 'Sierra Blue'
    }
  },
  {
    id: 'a3',
    title: 'Brand New 4 Bedroom House for Sale at East Legon',
    description: 'Executive 4 bedroom house with boys quarters, swimming pool, and fully fitted kitchen.',
    price: 3500000,
    currency: 'GH₵',
    isNegotiable: true,
    category: 'c2',
    subcategoryId: 'c2-s1',
    location: mockLocations[0],
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=600&h=400'
    ],
    sellerId: 'u1',
    status: 'active',
    condition: 'Brand New',
    createdAt: '2023-10-24T11:00:00Z',
    updatedAt: '2023-10-24T11:00:00Z',
    views: 312,
    isPromoted: true,
    attributes: {
      Bedrooms: '4',
      Bathrooms: '5',
      Furnishing: 'Unfurnished',
      PropertyType: 'House'
    }
  },
  {
    id: 'a4',
    title: 'Sony PlayStation 5 Console',
    description: 'Brand new sealed PS5 console disc edition. 1 year warranty included.',
    price: 6500,
    currency: 'GH₵',
    isNegotiable: false,
    category: 'c4',
    location: mockLocations[2],
    images: [
      'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&q=80&w=600&h=400'
    ],
    sellerId: 'u2',
    status: 'active',
    condition: 'Brand New',
    createdAt: '2023-10-27T08:00:00Z',
    updatedAt: '2023-10-27T08:00:00Z',
    views: 89,
    isPromoted: false,
    attributes: {
      Brand: 'Sony',
      Type: 'Console'
    }
  }
];

export const mockMessages: import('../types').ChatMessage[] = [
  {
    id: 'm1',
    conversationId: 'c1',
    senderId: 'u1', // Kwesi
    text: 'Hello, is the iPhone 13 Pro Max still available?',
    createdAt: '2023-11-01T10:00:00Z',
    isRead: true,
  },
  {
    id: 'm2',
    conversationId: 'c1',
    senderId: 'u2', // Ama
    text: 'Yes it is! Are you located in Accra?',
    createdAt: '2023-11-01T10:05:00Z',
    isRead: true,
  }
];

export const mockConversations: import('../types').Conversation[] = [
  {
    id: 'c1',
    participants: ['u1', 'u2'],
    lastMessage: {
      id: 'm2',
      conversationId: 'c1',
      senderId: 'u2',
      text: 'Yes it is! Are you located in Accra?',
      createdAt: '2023-11-01T10:05:00Z',
      isRead: true,
    },
    unreadCount: 0,
    updatedAt: '2023-11-01T10:05:00Z',
  }
];
