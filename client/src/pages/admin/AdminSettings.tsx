import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { apiService } from '../../services/api';
import { SiteSettingsType } from '../../types';
import { Settings, Save, CheckCircle2 } from 'lucide-react';

export const AdminSettings: React.FC = () => {
  const [settings, setSettings] = useState<SiteSettingsType>({
    brandName: 'TRIO BEANS',
    tagline: 'Brew • Work • Connect',
    heroTitle: 'Craft Coffee. Inspiring Workspace. Authentic Vibes.',
    heroSubtitle: 'Surat’s premier luxury coffee sanctuary where artisanal roast meets high-speed productivity and soul-stirring Gujarati culture.',
    phone: '+91 98765 43210',
    email: 'hello@triobeans.com',
    address: 'VIP Road, Vesu, Surat, Gujarat 395007',
    openingHours: 'Mon - Sun: 8:00 AM - 11:30 PM',
    wifiSpeed: '500 Mbps Dedicated Fiber',
    metaTitle: 'Trio Beans | Premium Coffee & Luxury Workspace in Surat',
    metaDescription: 'Experience artisanal coffee, artisan dining, quiet workstations, Gujarati Dayro nights, and live events at Trio Beans Surat.',
    instagramUrl: 'https://instagram.com/triobeans',
    facebookUrl: 'https://facebook.com/triobeans',
    whatsappNumber: '919876543210'
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    apiService.getSettings().then((res) => {
      if (res.success && res.data) setSettings(res.data);
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiService.updateSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-4xl">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-gold-400">Dynamic Control</span>
          <h1 className="font-serif text-3xl font-bold text-gradient-gold">Site Settings & SEO Editor</h1>
        </div>

        {saved && (
          <div className="p-3 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs rounded-xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> All site settings and SEO tags saved successfully!
          </div>
        )}

        <form onSubmit={handleSubmit} className="glass-card p-8 rounded-3xl border border-white/10 space-y-6 text-cream">
          <div className="space-y-4 border-b border-white/10 pb-6">
            <h3 className="font-serif text-lg font-bold text-gold-400">Brand Identity</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-cream/70 mb-1">Brand Name</label>
                <input
                  type="text"
                  value={settings.brandName}
                  onChange={(e) => setSettings({ ...settings, brandName: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-coffee-950 border border-white/10 rounded-xl text-xs"
                />
              </div>
              <div>
                <label className="block text-xs text-cream/70 mb-1">Tagline</label>
                <input
                  type="text"
                  value={settings.tagline}
                  onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-coffee-950 border border-white/10 rounded-xl text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-cream/70 mb-1">Hero Section Title</label>
              <input
                type="text"
                value={settings.heroTitle}
                onChange={(e) => setSettings({ ...settings, heroTitle: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-coffee-950 border border-white/10 rounded-xl text-xs"
              />
            </div>

            <div>
              <label className="block text-xs text-cream/70 mb-1">Hero Section Subtitle</label>
              <textarea
                rows={2}
                value={settings.heroSubtitle}
                onChange={(e) => setSettings({ ...settings, heroSubtitle: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-coffee-950 border border-white/10 rounded-xl text-xs"
              />
            </div>
          </div>

          <div className="space-y-4 border-b border-white/10 pb-6">
            <h3 className="font-serif text-lg font-bold text-gold-400">Contact & Surat Location</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-cream/70 mb-1">Phone Number</label>
                <input
                  type="text"
                  value={settings.phone}
                  onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-coffee-950 border border-white/10 rounded-xl text-xs"
                />
              </div>
              <div>
                <label className="block text-xs text-cream/70 mb-1">Email</label>
                <input
                  type="email"
                  value={settings.email}
                  onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-coffee-950 border border-white/10 rounded-xl text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-cream/70 mb-1">Address in Surat</label>
              <input
                type="text"
                value={settings.address}
                onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-coffee-950 border border-white/10 rounded-xl text-xs"
              />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-serif text-lg font-bold text-gold-400">SEO Meta Tags</h3>
            <div>
              <label className="block text-xs text-cream/70 mb-1">Meta Title</label>
              <input
                type="text"
                value={settings.metaTitle}
                onChange={(e) => setSettings({ ...settings, metaTitle: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-coffee-950 border border-white/10 rounded-xl text-xs"
              />
            </div>
            <div>
              <label className="block text-xs text-cream/70 mb-1">Meta Description</label>
              <textarea
                rows={2}
                value={settings.metaDescription}
                onChange={(e) => setSettings({ ...settings, metaDescription: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-coffee-950 border border-white/10 rounded-xl text-xs"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-gold-500 text-coffee-950 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-gold-400 transition flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" /> Save All Site Settings
          </button>
        </form>
      </div>
    </AdminLayout>
  );
};
