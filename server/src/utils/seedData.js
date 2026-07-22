import { User } from '../models/User.js';
import { MenuItem, Category } from '../models/MenuItem.js';
import { Reservation, Order } from '../models/ReservationAndOrder.js';
import { Event, Blog, Gallery, Testimonial, SiteSetting } from '../models/ContentModels.js';

export const inMemoryStore = {
  menuItems: [
    {
      _id: 'item_1',
      name: 'Trio Gold Signature Espresso',
      slug: 'trio-gold-signature-espresso',
      category: 'Coffee',
      price: 320,
      description: 'Single-origin Ethiopian Yirgacheffe espresso infused with edible 24k gold leaf and notes of jasmine and dark cocoa.',
      image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=800',
      tags: ['Chef Special', '24K Gold', 'Bestseller'],
      rating: 4.95,
      isAvailable: true,
      isFeatured: true,
      ingredients: ['Single Origin Espresso', '24k Gold Flakes', 'Floral Essence']
    },
    {
      _id: 'item_2',
      name: 'Smoked Vanilla Cold Brew Nitro',
      slug: 'smoked-vanilla-cold-brew-nitro',
      category: 'Cold Coffee',
      price: 360,
      description: '18-hour cold steeped Arabica bean extract charged with nitrogen and organic Madagascan smoked vanilla syrup.',
      image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=800',
      tags: ['Nitro Smooth', 'Refreshing'],
      rating: 4.9,
      isAvailable: true,
      isFeatured: true,
      ingredients: ['Arabica Cold Brew', 'Smoked Vanilla', 'Nitrogen Crema']
    },
    {
      _id: 'item_3',
      name: 'Ceremonial Uji Matcha Latte',
      slug: 'ceremonial-uji-matcha-latte',
      category: 'Matcha',
      price: 380,
      description: 'First-harvest Japanese ceremonial grade matcha whisked with oat milk and finished with lavendar infused blossom honey.',
      image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=800',
      tags: ['Japanese Import', 'Superfood'],
      rating: 4.88,
      isAvailable: true,
      isFeatured: true,
      ingredients: ['Kyoto Matcha', 'Oat Milk', 'Lavender Honey']
    },
    {
      _id: 'item_4',
      name: 'Surat Sunset Lychee Rose Mocktail',
      slug: 'surat-sunset-lychee-rose-mocktail',
      category: 'Mocktails',
      price: 340,
      description: 'Sparkling artisanal lychee elixir, Damask rose water, fresh kaffir lime, and dehydrated edible flower rim.',
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800',
      tags: ['Signature Drink', 'Instagram Worthy'],
      rating: 4.92,
      isAvailable: true,
      isFeatured: true,
      ingredients: ['Lychee Juice', 'Rose Hydrosol', 'Sparkling Soda', 'Lime']
    },
    {
      _id: 'item_5',
      name: 'Truffle Wild Mushroom Woodfired Pizza',
      slug: 'truffle-wild-mushroom-woodfired-pizza',
      category: 'Pizza',
      price: 680,
      description: '72-hour fermented Neapolitan dough topped with black truffle paste, porcini mushrooms, fresh fior di latte, and thyme.',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
      tags: ['Woodfired', 'Artisanal Crust', 'Bestseller'],
      rating: 4.96,
      isAvailable: true,
      isFeatured: true,
      ingredients: ['Truffle Oil', 'Wild Porcini', 'Mozzarella', 'Fresh Herbs']
    },
    {
      _id: 'item_6',
      name: 'Pesto Burrata Tagliatelle Pasta',
      slug: 'pesto-burrata-tagliatelle-pasta',
      category: 'Pasta',
      price: 620,
      description: 'Handmade eggless pasta tossed in pine nut basil pesto, crowned with a whole creamy Puglia burrata cheese ball.',
      image: 'https://images.unsplash.com/photo-1621996346565-e3def6164286?auto=format&fit=crop&q=80&w=800',
      tags: ['Handmade Pasta', 'Gourmet'],
      rating: 4.91,
      isAvailable: true,
      isFeatured: false,
      ingredients: ['Tagliatelle', 'Fresh Burrata', 'Genovese Pesto']
    },
    {
      _id: 'item_7',
      name: 'Trio Artisan Avocado Sourdough Toast',
      slug: 'trio-artisan-avocado-sourdough-toast',
      category: 'Breakfast',
      price: 450,
      description: 'Hass avocado mash on toasted country sourdough, topped with poached organic eggs, radish curls, microgreens, and dukkah.',
      image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=800',
      tags: ['Healthy', 'Morning Delight'],
      rating: 4.85,
      isAvailable: true,
      isFeatured: false,
      ingredients: ['Hass Avocado', 'Sourdough', 'Evoo', 'Microgreens']
    },
    {
      _id: 'item_8',
      name: 'Belgian Dark Chocolate Lava Sphere',
      slug: 'belgian-dark-chocolate-lava-sphere',
      category: 'Desserts',
      price: 490,
      description: '70% Valrhona dark chocolate dome melted table-side with hot espresso ganache, served with Tahitian vanilla bean gelato.',
      image: 'https://images.unsplash.com/photo-1579372786545-d24232daf58c?auto=format&fit=crop&q=80&w=800',
      tags: ['Table-side Magic', 'Decadent'],
      rating: 4.98,
      isAvailable: true,
      isFeatured: true,
      ingredients: ['Valrhona Chocolate', 'Espresso Ganache', 'Vanilla Gelato']
    }
  ],
  events: [
    {
      _id: 'evt_1',
      title: 'Grand Gujarati Dayro & Classical Fusion Night',
      type: 'Gujarati Dayro',
      date: '2026-08-15',
      time: '08:00 PM - 11:30 PM',
      artist: 'Kirtidan Gadhvi & Fusion Ensemble',
      description: 'An enchanting evening of soulful Gujarati Dayro music, folk storytelling, and contemporary acoustic ragas set in our ambient outdoor courtyard.',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800',
      price: 499,
      capacity: 120,
      bookedSeats: 84,
      isFeatured: true
    },
    {
      _id: 'evt_2',
      title: 'Acoustic Jazz & Coffee Tasting Session',
      type: 'Live Music',
      date: '2026-08-20',
      time: '07:30 PM - 10:00 PM',
      artist: 'Surat Jazz Quartet',
      description: 'Sip on exotic pour-overs curated by Master Roasters while enjoying live smooth saxophone and upright bass notes.',
      image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&q=80&w=800',
      price: 299,
      capacity: 60,
      bookedSeats: 45,
      isFeatured: true
    },
    {
      _id: 'evt_3',
      title: 'Unfiltered Comedy & Open Mic Night',
      type: 'Open Mic',
      date: '2026-08-25',
      time: '08:00 PM - 10:30 PM',
      artist: 'Host: Rahul Mehta',
      description: 'Surat’s finest upcoming comedians, poets, and acoustic songwriters take the stage. Laugh out loud over artisanal cold brews.',
      image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=800',
      price: 199,
      capacity: 80,
      bookedSeats: 62,
      isFeatured: false
    }
  ],
  blogs: [
    {
      _id: 'blog_1',
      title: 'The Art of Pour-Over Coffee: Elevating Surat’s Coffee Culture',
      slug: 'art-of-pour-over-coffee-surat',
      category: 'Coffee Craft',
      tags: ['Specialty Coffee', 'Surat Culture', 'Brew Guide'],
      summary: 'Discover how precise water temperature, bloom timing, and single-origin beans transform your morning brew into a sensory masterpiece.',
      content: 'Coffee is more than caffeine; it is a ritual of mindfulness and craftsmanship. At Trio Beans Surat, we source Arabica microlots from the mist-cloaked hills of Coorg and Yirgacheffe. Our pour-over bar utilizes V60 and Chemex methods engineered to extract delicate floral notes, fruit acidity, and velvet sweetness...',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800',
      author: {
        name: 'Aarav Shah',
        role: 'Chief Coffee Sommelier',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400'
      },
      readTime: '5 min read',
      isPublished: true
    },
    {
      _id: 'blog_2',
      title: 'Why Surat’s Next Generation of Entrepreneurs Work From Cafes',
      slug: 'surat-next-gen-entrepreneurs-work-from-cafes',
      category: 'Workspace & Lifestyle',
      tags: ['Co-Working', 'Remote Work', 'Productivity'],
      summary: 'High-speed 500 Mbps fiber, quiet ergonomic pods, and networking with fellow founders — why Trio Beans is Surat’s top work sanctuary.',
      content: 'The modern workspace is no longer confined to rigid office cubicles. In Surat, Gujarat, creative freelancers, tech founders, and remote executives are choosing hybrid café environments that inspire innovation. With dedicated charging docks at every table, sound-treated private booths, and barista-made fuel...',
      image: 'https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?auto=format&fit=crop&q=80&w=800',
      author: {
        name: 'Riya Patel',
        role: 'Community Director',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400'
      },
      readTime: '4 min read',
      isPublished: true
    }
  ],
  gallery: [
    { _id: 'gal_1', title: 'Luxury Espresso Bar', category: 'Coffee & Brews', mediaUrl: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80&w=800', mediaType: 'image', isFeatured: true },
    { _id: 'gal_2', title: 'Workstation Lounge', category: 'Workspace', mediaUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800', mediaType: 'image', isFeatured: true },
    { _id: 'gal_3', title: 'Outdoor Courtyard Night', category: 'Ambience', mediaUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800', mediaType: 'image', isFeatured: true },
    { _id: 'gal_4', title: 'Gujarati Dayro Night', category: 'Events & Dayro', mediaUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800', mediaType: 'image', isFeatured: true },
    { _id: 'gal_5', title: 'Gourmet Woodfired Pizza', category: 'Gourmet Food', mediaUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800', mediaType: 'image', isFeatured: true }
  ],
  testimonials: [
    {
      _id: 't_1',
      name: 'Harshvardhan Mehta',
      role: 'Tech Startup Founder',
      rating: 5,
      comment: 'Trio Beans is easily the best cafe in Surat. The WiFi is blazingly fast at 500 Mbps, the Smoked Cold Brew keeps me energized, and the ambient vibe is unparalleled.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
      source: 'Google Reviews'
    },
    {
      _id: 't_2',
      name: 'Ananya Desai',
      role: 'Interior Architect',
      rating: 5,
      comment: 'The architectural detail, glassmorphism elements, warm lighting, and Gujarati Dayro event nights make Trio Beans an absolute treasure in Surat.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
      source: 'TripAdvisor'
    }
  ],
  reservations: [
    {
      _id: 'res_101',
      name: 'Karan Shah',
      phone: '+91 99887 76655',
      email: 'karan@example.com',
      guests: 4,
      date: '2026-08-01',
      time: '07:30 PM',
      seatingArea: 'Main Lounge',
      message: 'Birthday celebration table required near warm spotlight.',
      status: 'Approved',
      createdAt: new Date()
    }
  ],
  orders: [
    {
      _id: 'ord_101',
      orderId: 'TB-982314',
      customerName: 'Priya Joshi',
      phone: '+91 98221 12233',
      tableNumber: 'T-04',
      orderType: 'Dine-In',
      items: [
        { menuItemId: 'item_1', name: 'Trio Gold Signature Espresso', price: 320, quantity: 2 },
        { menuItemId: 'item_5', name: 'Truffle Wild Mushroom Woodfired Pizza', price: 680, quantity: 1 }
      ],
      totalAmount: 1320,
      status: 'Preparing',
      paymentStatus: 'Paid',
      createdAt: new Date()
    }
  ],
  contacts: [],
  newsletter: [{ email: 'vip@triobeans.com' }],
  siteSettings: {
    brandName: 'TRIO BEANS',
    tagline: 'Brew • Work • Connect',
    heroTitle: 'Craft Coffee. Inspiring Workspace. Authentic Vibes.',
    heroSubtitle: 'Surat’s premier luxury coffee sanctuary where artisanal roast meets high-speed productivity and soul-stirring Gujarati culture.',
    phone: '+91 98765 43210',
    email: 'hello@triobeans.com',
    address: 'Unique Square, 209, Dabholi Link Rd, Katargam, Surat, Gujarat 395004',
    googleMapsUrl: 'https://share.google/YhtGgHhqRUmkcsWck',
    openingHours: 'Mon - Sun: 8:00 AM - 11:30 PM',
    wifiSpeed: '500 Mbps Dedicated Fiber',
    metaTitle: 'Trio Beans | Premium Coffee & Luxury Workspace in Surat',
    metaDescription: 'Experience artisanal coffee, artisan dining, quiet workstations, Gujarati Dayro nights, and live events at Trio Beans Surat.',
    instagramUrl: 'https://instagram.com/triobeans',
    facebookUrl: 'https://facebook.com/triobeans',
    whatsappNumber: '919876543210'
  }
};

export const seedInitialData = async () => {
  try {
    // Attempt DB clearing and seeding
    await User.deleteMany({});
    await MenuItem.deleteMany({});
    await Event.deleteMany({});
    await Blog.deleteMany({});
    await Gallery.deleteMany({});
    await Testimonial.deleteMany({});
    await SiteSetting.deleteMany({});

    // Seed Admin User
    await User.create({
      name: 'Trio Beans Admin',
      email: 'admin@triobeans.com',
      password: 'admin123', // Will be hashed by pre-save hook
      role: 'admin',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400'
    });

    await MenuItem.insertMany(inMemoryStore.menuItems);
    await Event.insertMany(inMemoryStore.events);
    await Blog.insertMany(inMemoryStore.blogs);
    await Gallery.insertMany(inMemoryStore.gallery);
    await Testimonial.insertMany(inMemoryStore.testimonials);
    await SiteSetting.create(inMemoryStore.siteSettings);

    console.log('[Seed] MongoDB Database successfully seeded with luxury Trio Beans dataset!');
    return { success: true, message: 'MongoDB Database successfully seeded!' };
  } catch (error) {
    console.warn(`[Seed Warning] MongoDB not accessible (${error.message}). Using memory fallback store.`);
    return { success: true, message: 'Using initial in-memory dataset for Trio Beans!' };
  }
};
