export interface MenuItemType {
  _id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  description: string;
  image: string;
  tags?: string[];
  rating?: number;
  isAvailable?: boolean;
  isFeatured?: boolean;
  ingredients?: string[];
  calories?: number;
}

export interface EventType {
  _id: string;
  title: string;
  type: string;
  date: string;
  time: string;
  artist?: string;
  description: string;
  image: string;
  price: number;
  capacity?: number;
  bookedSeats?: number;
  isFeatured?: boolean;
}

export interface BlogType {
  _id: string;
  title: string;
  slug: string;
  category: string;
  tags: string[];
  summary: string;
  content: string;
  image: string;
  author: {
    name: string;
    role: string;
    avatar?: string;
  };
  readTime: string;
  createdAt?: string;
}

export interface GalleryItemType {
  _id: string;
  title: string;
  category: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  isFeatured?: boolean;
}

export interface TestimonialType {
  _id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  avatar?: string;
  source?: string;
}

export interface ReservationPayload {
  name: string;
  phone: string;
  email: string;
  guests: number;
  date: string;
  time: string;
  seatingArea: string;
  message?: string;
}

export interface ReservationType extends ReservationPayload {
  _id: string;
  status: 'Pending' | 'Approved' | 'Cancelled' | 'Completed';
  createdAt: string;
}

export interface CartItem {
  item: MenuItemType;
  quantity: number;
  notes?: string;
}

export interface OrderType {
  _id: string;
  orderId: string;
  customerName: string;
  phone: string;
  tableNumber?: string;
  orderType: 'Dine-In' | 'Takeaway' | 'Workstation Delivery';
  items: {
    menuItemId?: string;
    name: string;
    price: number;
    quantity: number;
    notes?: string;
  }[];
  totalAmount: number;
  status: 'Pending' | 'Preparing' | 'Completed' | 'Cancelled';
  paymentStatus: 'Unpaid' | 'Paid';
  createdAt: string;
}

export interface SiteSettingsType {
  brandName: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  phone: string;
  email: string;
  address: string;
  googleMapsUrl?: string;
  openingHours: string;
  wifiSpeed: string;
  metaTitle: string;
  metaDescription: string;
  instagramUrl: string;
  facebookUrl: string;
  whatsappNumber: string;
}
