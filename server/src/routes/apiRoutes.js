import express from 'express';
import {
  loginUser,
  getMe,
  getMenuItems,
  createMenuItem,
  deleteMenuItem,
  createReservation,
  getReservations,
  updateReservationStatus,
  createOrder,
  getOrders,
  updateOrderStatus,
  exportOrdersCSV,
  getEvents,
  createEvent,
  getBlogs,
  getBlogBySlug,
  getGallery,
  getTestimonials,
  submitContact,
  subscribeNewsletter,
  getSettings,
  updateSettings,
  triggerSeed
} from '../controllers/apiControllers.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

// Auth Routes
router.post('/auth/login', loginUser);
router.get('/auth/me', protect, getMe);

// Menu Routes
router.get('/menu', getMenuItems);
router.post('/menu', protect, adminOnly, createMenuItem);
router.delete('/menu/:id', protect, adminOnly, deleteMenuItem);

// Reservations Routes
router.post('/reservations', createReservation);
router.get('/reservations', protect, adminOnly, getReservations);
router.put('/reservations/:id', protect, adminOnly, updateReservationStatus);

// Orders Routes
router.post('/orders', createOrder);
router.get('/orders', protect, adminOnly, getOrders);
router.put('/orders/:id', protect, adminOnly, updateOrderStatus);
router.get('/orders/export/csv', protect, adminOnly, exportOrdersCSV);

// Content Routes
router.get('/events', getEvents);
router.post('/events', protect, adminOnly, createEvent);

router.get('/blogs', getBlogs);
router.get('/blogs/:slug', getBlogBySlug);

router.get('/gallery', getGallery);
router.get('/testimonials', getTestimonials);

router.post('/contact', submitContact);
router.post('/newsletter', subscribeNewsletter);

// Site Settings & SEO
router.get('/settings', getSettings);
router.put('/settings', protect, adminOnly, updateSettings);

// Seed API
router.post('/seed', triggerSeed);

export default router;
