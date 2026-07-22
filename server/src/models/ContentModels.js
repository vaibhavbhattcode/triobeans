import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    type: { type: String, enum: ['Gujarati Dayro', 'Live Music', 'Open Mic', 'Standup Comedy', 'Workshop', 'Corporate Meetup', 'Private Party', 'Weekend Event'], required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    artist: { type: String },
    description: { type: String, required: true },
    image: { type: String, required: true },
    price: { type: Number, default: 0 }, // 0 = Free for guests
    capacity: { type: Number, default: 50 },
    bookedSeats: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const Event = mongoose.model('Event', eventSchema);

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    tags: [{ type: String }],
    summary: { type: String, required: true },
    content: { type: String, required: true },
    image: { type: String, required: true },
    author: {
      name: { type: String, default: 'Trio Beans Culinary Team' },
      role: { type: String, default: 'Head Roaster & Sommelier' },
      avatar: { type: String }
    },
    readTime: { type: String, default: '4 min read' },
    isPublished: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const Blog = mongoose.model('Blog', blogSchema);

const gallerySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: { type: String, enum: ['Ambience', 'Coffee & Brews', 'Gourmet Food', 'Events & Dayro', 'Workspace', 'Vibe'], required: true },
    mediaUrl: { type: String, required: true },
    mediaType: { type: String, enum: ['image', 'video'], default: 'image' },
    isFeatured: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const Gallery = mongoose.model('Gallery', gallerySchema);

const testimonialSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    role: { type: String, default: 'Regular Patron' },
    rating: { type: Number, default: 5 },
    comment: { type: String, required: true },
    avatar: { type: String },
    source: { type: String, default: 'Google Reviews' }
  },
  { timestamps: true }
);

export const Testimonial = mongoose.model('Testimonial', testimonialSchema);

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    subject: { type: String },
    message: { type: String, required: true },
    isRead: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const Contact = mongoose.model('Contact', contactSchema);

const newsletterSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true }
  },
  { timestamps: true }
);

export const Newsletter = mongoose.model('Newsletter', newsletterSchema);

const siteSettingSchema = new mongoose.Schema(
  {
    brandName: { type: String, default: 'TRIO BEANS' },
    tagline: { type: String, default: 'Brew • Work • Connect' },
    heroTitle: { type: String, default: 'Craft Coffee. Inspiring Workspace. Authentic Vibes.' },
    heroSubtitle: { type: String, default: 'Surat’s premier luxury coffee sanctuary where artisanal roast meets high-speed productivity and soul-stirring Gujarati culture.' },
    phone: { type: String, default: '+91 98765 43210' },
    email: { type: String, default: 'hello@triobeans.com' },
    address: { type: String, default: 'Unique Square, 209, Dabholi Link Rd, Katargam, Surat, Gujarat 395004' },
    googleMapsUrl: { type: String, default: 'https://share.google/YhtGgHhqRUmkcsWck' },
    openingHours: { type: String, default: 'Mon - Sun: 8:00 AM - 11:30 PM' },
    wifiSpeed: { type: String, default: '500 Mbps Dedicated Fiber' },
    metaTitle: { type: String, default: 'Trio Beans | Premium Coffee & Luxury Workspace in Surat' },
    metaDescription: { type: String, default: 'Experience artisanal coffee, artisan dining, quiet workstations, Gujarati Dayro nights, and live events at Trio Beans Surat.' },
    instagramUrl: { type: String, default: 'https://instagram.com/triobeans' },
    facebookUrl: { type: String, default: 'https://facebook.com/triobeans' },
    whatsappNumber: { type: String, default: '919876543210' }
  },
  { timestamps: true }
);

export const SiteSetting = mongoose.model('SiteSetting', siteSettingSchema);
