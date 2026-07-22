import {
  MenuItemType,
  EventType,
  BlogType,
  GalleryItemType,
  TestimonialType,
  ReservationPayload,
  ReservationType,
  OrderType,
  SiteSettingsType
} from '../types';

const API_BASE = '/api';

const getHeaders = () => {
  const token = localStorage.getItem('trio_beans_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
};

export const apiService = {
  // Auth
  login: async (credentials: { email?: string; password?: string }) => {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    return res.json();
  },

  getMe: async () => {
    const res = await fetch(`${API_BASE}/auth/me`, { headers: getHeaders() });
    return res.json();
  },

  // Menu
  getMenu: async (): Promise<{ success: boolean; data: MenuItemType[] }> => {
    const res = await fetch(`${API_BASE}/menu`);
    return res.json();
  },

  createMenuItem: async (data: Partial<MenuItemType>) => {
    const res = await fetch(`${API_BASE}/menu`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    return res.json();
  },

  deleteMenuItem: async (id: string) => {
    const res = await fetch(`${API_BASE}/menu/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    return res.json();
  },

  // Reservations
  createReservation: async (data: ReservationPayload) => {
    const res = await fetch(`${API_BASE}/reservations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  getReservations: async (): Promise<{ success: boolean; data: ReservationType[] }> => {
    const res = await fetch(`${API_BASE}/reservations`, { headers: getHeaders() });
    return res.json();
  },

  updateReservationStatus: async (id: string, status: string) => {
    const res = await fetch(`${API_BASE}/reservations/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ status })
    });
    return res.json();
  },

  // Orders
  createOrder: async (orderData: any) => {
    const res = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData)
    });
    return res.json();
  },

  getOrders: async (): Promise<{ success: boolean; data: OrderType[] }> => {
    const res = await fetch(`${API_BASE}/orders`, { headers: getHeaders() });
    return res.json();
  },

  updateOrderStatus: async (id: string, status: string) => {
    const res = await fetch(`${API_BASE}/orders/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ status })
    });
    return res.json();
  },

  // Content
  getEvents: async (): Promise<{ success: boolean; data: EventType[] }> => {
    const res = await fetch(`${API_BASE}/events`);
    return res.json();
  },

  createEvent: async (eventData: Partial<EventType>) => {
    const res = await fetch(`${API_BASE}/events`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(eventData)
    });
    return res.json();
  },

  getBlogs: async (): Promise<{ success: boolean; data: BlogType[] }> => {
    const res = await fetch(`${API_BASE}/blogs`);
    return res.json();
  },

  getBlogBySlug: async (slug: string): Promise<{ success: boolean; data: BlogType }> => {
    const res = await fetch(`${API_BASE}/blogs/${slug}`);
    return res.json();
  },

  getGallery: async (): Promise<{ success: boolean; data: GalleryItemType[] }> => {
    const res = await fetch(`${API_BASE}/gallery`);
    return res.json();
  },

  getTestimonials: async (): Promise<{ success: boolean; data: TestimonialType[] }> => {
    const res = await fetch(`${API_BASE}/testimonials`);
    return res.json();
  },

  submitContact: async (contactData: any) => {
    const res = await fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(contactData)
    });
    return res.json();
  },

  subscribeNewsletter: async (email: string) => {
    const res = await fetch(`${API_BASE}/newsletter`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    return res.json();
  },

  // Site Settings
  getSettings: async (): Promise<{ success: boolean; data: SiteSettingsType }> => {
    const res = await fetch(`${API_BASE}/settings`);
    return res.json();
  },

  updateSettings: async (settingsData: Partial<SiteSettingsType>) => {
    const res = await fetch(`${API_BASE}/settings`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(settingsData)
    });
    return res.json();
  },

  // Seed trigger
  seedData: async () => {
    const res = await fetch(`${API_BASE}/seed`, { method: 'POST' });
    return res.json();
  }
};
