import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { MenuItem, Category } from '../models/MenuItem.js';
import { Reservation, Order } from '../models/ReservationAndOrder.js';
import { Event, Blog, Gallery, Testimonial, Contact, Newsletter, SiteSetting } from '../models/ContentModels.js';
import { seedInitialData, inMemoryStore } from '../utils/seedData.js';

// JWT Helper
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'trio_beans_luxury_super_secret_jwt_key_2026_surat', {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

// --- AUTH CONTROLLER ---
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }

    // Try MongoDB first
    try {
      const user = await User.findOne({ email }).select('+password');
      if (user && (await user.comparePassword(password))) {
        const token = generateToken(user._id);
        return res.json({
          success: true,
          token,
          user: { id: user._id, name: user.name, email: user.email, role: user.role, avatar: user.avatar }
        });
      }
    } catch (e) {
      console.log('[Auth] DB lookup error or missing DB connection, falling back to mock auth check');
    }

    // Fallback Mock Check for instant admin login
    if (email === 'admin@triobeans.com' && password === 'admin123') {
      const token = generateToken('mock_admin_id');
      return res.json({
        success: true,
        token,
        user: { id: 'mock_admin_id', name: 'Trio Beans Admin', email: 'admin@triobeans.com', role: 'admin', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400' }
      });
    }

    return res.status(401).json({ success: false, message: 'Invalid credentials. Try admin@triobeans.com / admin123' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getMe = async (req, res) => {
  if (req.user) {
    return res.json({ success: true, user: req.user });
  }
  return res.json({
    success: true,
    user: { id: 'mock_admin_id', name: 'Trio Beans Admin', email: 'admin@triobeans.com', role: 'admin' }
  });
};

// --- MENU CONTROLLER ---
export const getMenuItems = async (req, res) => {
  try {
    const items = await MenuItem.find().sort({ createdAt: -1 });
    if (items.length > 0) {
      return res.json({ success: true, count: items.length, data: items });
    }
  } catch (e) {
    // fallback
  }
  return res.json({ success: true, count: inMemoryStore.menuItems.length, data: inMemoryStore.menuItems });
};

export const createMenuItem = async (req, res) => {
  try {
    const newItem = await MenuItem.create(req.body);
    return res.status(201).json({ success: true, data: newItem });
  } catch (e) {
    const mockItem = { _id: 'item_' + Date.now(), ...req.body, rating: 4.9, isAvailable: true };
    inMemoryStore.menuItems.unshift(mockItem);
    return res.status(201).json({ success: true, data: mockItem });
  }
};

export const deleteMenuItem = async (req, res) => {
  const { id } = req.params;
  try {
    await MenuItem.findByIdAndDelete(id);
  } catch (e) {
    inMemoryStore.menuItems = inMemoryStore.menuItems.filter(item => item._id !== id);
  }
  return res.json({ success: true, message: 'Item deleted successfully' });
};

// --- RESERVATIONS CONTROLLER ---
export const createReservation = async (req, res) => {
  try {
    const { name, phone, email, guests, date, time, seatingArea, message } = req.body;
    if (!name || !phone || !date || !time) {
      return res.status(400).json({ success: false, message: 'Please provide all required reservation details.' });
    }

    let reservationObj;
    try {
      reservationObj = await Reservation.create({ name, phone, email, guests, date, time, seatingArea, message });
    } catch (e) {
      reservationObj = { _id: 'res_' + Date.now(), name, phone, email, guests, date, time, seatingArea, message, status: 'Pending', createdAt: new Date() };
      inMemoryStore.reservations.unshift(reservationObj);
    }

    return res.status(201).json({
      success: true,
      message: 'Reservation request received! Our host team in Surat will confirm shortly via SMS/WhatsApp.',
      data: reservationObj
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find().sort({ createdAt: -1 });
    if (reservations.length > 0) return res.json({ success: true, data: reservations });
  } catch (e) {}
  return res.json({ success: true, data: inMemoryStore.reservations });
};

export const updateReservationStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const updated = await Reservation.findByIdAndUpdate(id, { status }, { new: true });
    if (updated) return res.json({ success: true, data: updated });
  } catch (e) {}
  const target = inMemoryStore.reservations.find(r => r._id === id);
  if (target) target.status = status;
  return res.json({ success: true, message: `Reservation status updated to ${status}` });
};

// --- ORDERS CONTROLLER ---
export const createOrder = async (req, res) => {
  try {
    const { customerName, phone, items, totalAmount, orderType, tableNumber } = req.body;
    const orderId = 'TB-' + Math.floor(100000 + Math.random() * 900000);
    
    let orderObj;
    try {
      orderObj = await Order.create({ orderId, customerName, phone, items, totalAmount, orderType, tableNumber });
    } catch (e) {
      orderObj = { _id: 'ord_' + Date.now(), orderId, customerName, phone, items, totalAmount, orderType, tableNumber, status: 'Pending', createdAt: new Date() };
      inMemoryStore.orders.unshift(orderObj);
    }

    return res.status(201).json({
      success: true,
      message: `Order #${orderId} created successfully! Our baristas are preparing your roasts.`,
      data: orderObj
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    if (orders.length > 0) return res.json({ success: true, data: orders });
  } catch (e) {}
  return res.json({ success: true, data: inMemoryStore.orders });
};

export const updateOrderStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const updated = await Order.findByIdAndUpdate(id, { status }, { new: true });
    if (updated) return res.json({ success: true, data: updated });
  } catch (e) {}
  const target = inMemoryStore.orders.find(o => o._id === id);
  if (target) target.status = status;
  return res.json({ success: true, message: `Order status updated to ${status}` });
};

export const exportOrdersCSV = async (req, res) => {
  try {
    let ordersList = [];
    try {
      ordersList = await Order.find().sort({ createdAt: -1 });
    } catch (e) {
      ordersList = inMemoryStore.orders;
    }

    let csvContent = 'Order ID,Customer Name,Phone,Type,Total (INR),Status,Date\n';
    ordersList.forEach(o => {
      csvContent += `"${o.orderId}","${o.customerName}","${o.phone}","${o.orderType}","${o.totalAmount}","${o.status}","${new Date(o.createdAt || Date.now()).toISOString()}"\n`;
    });

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="trio_beans_orders.csv"');
    return res.status(200).send(csvContent);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// --- EVENTS CONTROLLER ---
export const getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 });
    if (events.length > 0) return res.json({ success: true, data: events });
  } catch (e) {}
  return res.json({ success: true, data: inMemoryStore.events });
};

export const createEvent = async (req, res) => {
  try {
    const newEvt = await Event.create(req.body);
    return res.status(201).json({ success: true, data: newEvt });
  } catch (e) {
    const mockEvt = { _id: 'evt_' + Date.now(), ...req.body, bookedSeats: 0 };
    inMemoryStore.events.unshift(mockEvt);
    return res.status(201).json({ success: true, data: mockEvt });
  }
};

// --- BLOGS CONTROLLER ---
export const getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    if (blogs.length > 0) return res.json({ success: true, data: blogs });
  } catch (e) {}
  return res.json({ success: true, data: inMemoryStore.blogs });
};

export const getBlogBySlug = async (req, res) => {
  const { slug } = req.params;
  try {
    const blog = await Blog.findOne({ slug });
    if (blog) return res.json({ success: true, data: blog });
  } catch (e) {}
  const found = inMemoryStore.blogs.find(b => b.slug === slug);
  if (found) return res.json({ success: true, data: found });
  return res.status(404).json({ success: false, message: 'Article not found' });
};

// --- GALLERY CONTROLLER ---
export const getGallery = async (req, res) => {
  try {
    const items = await Gallery.find().sort({ createdAt: -1 });
    if (items.length > 0) return res.json({ success: true, data: items });
  } catch (e) {}
  return res.json({ success: true, data: inMemoryStore.gallery });
};

// --- TESTIMONIALS & CONTACT & NEWSLETTER ---
export const getTestimonials = async (req, res) => {
  try {
    const items = await Testimonial.find().sort({ createdAt: -1 });
    if (items.length > 0) return res.json({ success: true, data: items });
  } catch (e) {}
  return res.json({ success: true, data: inMemoryStore.testimonials });
};

export const submitContact = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    let newContact;
    try {
      newContact = await Contact.create({ name, email, phone, subject, message });
    } catch (e) {
      newContact = { _id: 'cnt_' + Date.now(), name, email, phone, subject, message, createdAt: new Date() };
      inMemoryStore.contacts.unshift(newContact);
    }
    return res.status(201).json({ success: true, message: 'Thank you for contacting Trio Beans Surat! We will get back to you shortly.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const subscribeNewsletter = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ success: false, message: 'Email address is required.' });
    try {
      await Newsletter.create({ email });
    } catch (e) {
      inMemoryStore.newsletter.push({ email, createdAt: new Date() });
    }
    return res.json({ success: true, message: 'Welcome to the Trio Beans Insider Circle!' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// --- SETTINGS CONTROLLER ---
export const getSettings = async (req, res) => {
  try {
    const setting = await SiteSetting.findOne();
    if (setting) return res.json({ success: true, data: setting });
  } catch (e) {}
  return res.json({ success: true, data: inMemoryStore.siteSettings });
};

export const updateSettings = async (req, res) => {
  try {
    const updated = await SiteSetting.findOneAndUpdate({}, req.body, { new: true, upsert: true });
    return res.json({ success: true, message: 'Site settings saved successfully', data: updated });
  } catch (e) {
    inMemoryStore.siteSettings = { ...inMemoryStore.siteSettings, ...req.body };
    return res.json({ success: true, message: 'Site settings updated (Memory mode)', data: inMemoryStore.siteSettings });
  }
};

// --- SEED TRIGGER ---
export const triggerSeed = async (req, res) => {
  const result = await seedInitialData();
  return res.json(result);
};
