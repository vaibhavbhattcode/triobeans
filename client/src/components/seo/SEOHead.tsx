import React, { useEffect } from 'react';
import { apiService } from '../../services/api';

interface SEOHeadProps {
  title?: string;
  description?: string;
}

export const SEOHead: React.FC<SEOHeadProps> = ({ title, description }) => {
  useEffect(() => {
    apiService.getSettings().then((res) => {
      const siteSettings = res.data;
      const metaTitle = title
        ? `${title} | TRIO BEANS Surat`
        : siteSettings?.metaTitle || 'TRIO BEANS — Brew • Work • Connect | Luxury Cafe in Surat';
      const metaDesc =
        description ||
        siteSettings?.metaDescription ||
        'Surat’s premier luxury coffee sanctuary. Artisanal roasts, 500 Mbps high-speed workspace, gourmet dining, Gujarati Dayro nights, live music, and private events.';

      document.title = metaTitle;

      // Update meta description
      let metaDescTag = document.querySelector('meta[name="description"]');
      if (metaDescTag) {
        metaDescTag.setAttribute('content', metaDesc);
      }

      // Add Restaurant Schema.org JSON-LD dynamically
      const schemaScriptId = 'trio-beans-schema';
      let schemaScript = document.getElementById(schemaScriptId) as HTMLScriptElement;
      if (!schemaScript) {
        schemaScript = document.createElement('script');
        schemaScript.id = schemaScriptId;
        schemaScript.type = 'application/ld+json';
        document.head.appendChild(schemaScript);
      }

      const restaurantSchema = {
        '@context': 'https://schema.org',
        '@type': 'Restaurant',
        name: siteSettings?.brandName || 'TRIO BEANS',
        image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=1200',
        '@id': 'https://triobeans.com',
        url: 'https://triobeans.com',
        telephone: siteSettings?.phone || '+91 98765 43210',
        priceRange: '₹₹',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Unique Square, 209, Dabholi Link Rd, Katargam',
          addressLocality: 'Surat',
          addressRegion: 'Gujarat',
          postalCode: '395004',
          addressCountry: 'IN'
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 21.143,
          longitude: 72.7712
        },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '08:00',
          closes: '23:30'
        },
        servesCuisine: ['Coffee', 'Artisanal Italian', 'Matcha', 'Gujarati Fusion', 'Desserts']
      };

      schemaScript.text = JSON.stringify(restaurantSchema);
    });
  }, [title, description]);

  return null;
};
