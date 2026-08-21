export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  joinedAt: string;
  rating?: number;
  reviewCount?: number;
  isOnline: boolean;
  lastSeen?: string;
  isVerified?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  subcategories?: Category[];
}

export interface Location {
  id: string;
  region: string;
  city: string;
}

export interface Review {
  id: string;
  sellerId: string;
  reviewerName: string;
  reviewerAvatar?: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  createdAt: string;
  isRead: boolean;
}

export interface Conversation {
  id: string;
  participants: string[];
  lastMessage?: ChatMessage;
  unreadCount: number;
  updatedAt: string;
}

export interface Advert {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  isNegotiable: boolean;
  category: string;
  subcategoryId?: string;
  location: Location;
  images: string[];
  videoUrl?: string;
  sellerId: string;
  status: 'active' | 'pending' | 'sold' | 'declined';
  condition: 'Brand New' | 'Used' | 'Refurbished';
  createdAt: string;
  updatedAt: string;
  views: number;
  isPromoted: boolean;
  attributes: Record<string, string>;
}
