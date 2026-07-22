import React from 'react';

export const PrivacyPage: React.FC = () => (
  <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-cream/80 text-xs leading-relaxed">
    <h1 className="font-serif text-3xl font-bold text-gradient-gold">Privacy Policy</h1>
    <p>At Trio Beans Surat, accessible from triobeans.com, one of our main priorities is the privacy of our visitors and patrons. This Privacy Policy document contains types of information that is collected and recorded by Trio Beans and how we use it.</p>
    <h2 className="font-serif text-lg font-bold text-cream">Information We Collect</h2>
    <p>We collect information you provide directly to us when making table reservations, placing orders, subscribing to newsletters, or contacting our management team.</p>
  </div>
);

export const TermsPage: React.FC = () => (
  <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-cream/80 text-xs leading-relaxed">
    <h1 className="font-serif text-3xl font-bold text-gradient-gold">Terms of Service</h1>
    <p>Welcome to Trio Beans. By accessing or using our cafe services, table booking platform, and high-speed Wi-Fi network in Surat, Gujarat, you agree to comply with these terms.</p>
  </div>
);

export const NotFoundPage: React.FC = () => (
  <div className="pt-32 pb-20 text-center space-y-4">
    <div className="font-serif text-8xl font-bold text-gold-500">404</div>
    <h1 className="font-serif text-3xl font-bold text-cream">Page Not Found</h1>
    <p className="text-xs text-cream/60 max-w-sm mx-auto">
      Looks like this roast has gone cold! The page you are looking for does not exist or has been moved.
    </p>
    <a href="/" className="inline-block px-6 py-3 bg-gold-500 text-coffee-950 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-gold-400 transition">
      Return To Trio Beans Home
    </a>
  </div>
);
