export interface MenuItem {
  id: string;
  name: string;
  category: 'signature' | 'ethiopian' | 'foreign' | 'drinks' | 'desserts';
  price: number; // in ETB
  description: string;
  image?: string;
  isSignature: boolean;
  spicyLevel?: 0 | 1 | 2 | 3; // 0 = non-spicy, 3 = very spicy
}

export interface RoomType {
  id: string;
  name: string;
  pricePerNight: number; // in ETB
  description: string;
  capacity: number;
  amenities: string[];
  image: string;
  available: boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number; // 1-5
  date: string;
  comment: string;
  source: 'Google' | 'Tripadvisor' | 'Visitor';
  edited?: boolean;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface Booking {
  id: string;
  type: 'room' | 'table';
  guestName: string;
  email: string;
  phone: string;
  date: string; // or checkIn date
  checkOutDate?: string; // only for room
  guestsCount: number;
  specialRequests?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  totalPrice?: number;
  roomName?: string; // for room bookings
  tableNumber?: number; // for table bookings
  orderedItems?: { name: string; quantity: number }[]; // for pre-ordered food
}
