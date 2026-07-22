import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CursorGlow } from './components/effects/CursorGlow';
import { CartDrawer } from './components/ui/CartDrawer';
import { ReservationModal } from './components/ui/ReservationModal';
import { SEOHead } from './components/seo/SEOHead';

// Customer Pages
import { Home } from './pages/Home';
import { About } from './pages/About';
import { MenuPage } from './pages/Menu';
import { EventsPage } from './pages/Events';
import { GalleryPage } from './pages/Gallery';
import { WorkFromCafePage } from './pages/WorkFromCafe';
import { PrivateEventsPage } from './pages/PrivateEvents';
import { MembershipPage } from './pages/Membership';
import { BlogPage } from './pages/Blog';
import { BlogDetailPage } from './pages/BlogDetail';
import { CareersPage } from './pages/Careers';
import { FAQPage } from './pages/FAQ';
import { ContactPage } from './pages/Contact';
import { PrivacyPage, TermsPage, NotFoundPage } from './pages/LegalAndNotFound';

// Admin Pages
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminReservations } from './pages/admin/AdminReservations';
import { AdminOrders } from './pages/admin/AdminOrders';
import { AdminMenu } from './pages/admin/AdminMenu';
import { AdminEvents } from './pages/admin/AdminEvents';
import { AdminSettings } from './pages/admin/AdminSettings';

const ProtectedAdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-coffee-950 flex flex-col items-center justify-center text-gold-400 space-y-4">
        <div className="w-10 h-10 border-4 border-gold-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xs uppercase font-bold tracking-widest text-cream/70">Authenticating Trio Beans CMS...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }
  return <>{children}</>;
};

export const AppContent: React.FC = () => {
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col justify-between bg-coffee-950 text-cream relative">
      <SEOHead />
      <CursorGlow />
      {!isAdminRoute && <Navbar onOpenReservation={() => setIsReservationOpen(true)} />}
      <CartDrawer />
      <ReservationModal isOpen={isReservationOpen} onClose={() => setIsReservationOpen(false)} />

      <div className="flex-1">
        <Routes>
          {/* Customer Routes */}
          <Route path="/" element={<Home onOpenReservation={() => setIsReservationOpen(true)} />} />
          <Route path="/about" element={<About />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/events" element={<EventsPage onOpenReservation={() => setIsReservationOpen(true)} />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/reservations" element={<Home onOpenReservation={() => setIsReservationOpen(true)} />} />
          <Route path="/work-from-cafe" element={<WorkFromCafePage onOpenReservation={() => setIsReservationOpen(true)} />} />
          <Route path="/private-events" element={<PrivateEventsPage onOpenReservation={() => setIsReservationOpen(true)} />} />
          <Route path="/membership" element={<MembershipPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogDetailPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedAdminRoute>
                <AdminDashboard />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/reservations"
            element={
              <ProtectedAdminRoute>
                <AdminReservations />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/orders"
            element={
              <ProtectedAdminRoute>
                <AdminOrders />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/menu"
            element={
              <ProtectedAdminRoute>
                <AdminMenu />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/events"
            element={
              <ProtectedAdminRoute>
                <AdminEvents />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/settings"
            element={
              <ProtectedAdminRoute>
                <AdminSettings />
              </ProtectedAdminRoute>
            }
          />

          {/* 404 Route */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>

      {!isAdminRoute && <Footer />}
    </div>
  );
};

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <Router>
            <AppContent />
          </Router>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
