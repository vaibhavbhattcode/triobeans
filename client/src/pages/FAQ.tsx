import React, { useState } from 'react';
import { ChevronDown, Search, HelpCircle } from 'lucide-react';

export const FAQPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What are the operating hours of Trio Beans Surat?',
      a: 'We are open 7 days a week from 8:00 AM until 11:30 PM.'
    },
    {
      q: 'What is the WiFi speed provided in the cafe?',
      a: 'We offer a dedicated 500 Mbps high-speed optical fiber connection with dual-band Wi-Fi 6 coverage and power docks at every table.'
    },
    {
      q: 'How can I book passes for Gujarati Dayro or Live Music nights?',
      a: 'You can reserve passes directly through our Events page or by tapping "Book Table" on the website navbar.'
    },
    {
      q: 'Do you offer pure vegetarian / vegan / gluten-free menu options?',
      a: 'Yes! Our culinary menu clearly tags all Vegetarian, Vegan, Gluten-Free, and Chef Special gourmet options.'
    },
    {
      q: 'Can I host private birthday parties or corporate meetups at Trio Beans?',
      a: 'Absolutely. We have a dedicated outdoor courtyard, private booths, projector equipment, and custom catering menus for private events.'
    }
  ];

  const filteredFaqs = faqs.filter(
    (f) => f.q.toLowerCase().includes(query.toLowerCase()) || f.a.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs uppercase font-bold tracking-widest text-gold-400">Help & Questions</span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-gradient-gold">
          Frequently Asked Questions
        </h1>
        <p className="text-sm text-cream/70 font-light">
          Everything you need to know about our cafe lounge, workspace, reservations, and events in Surat.
        </p>
      </div>

      <div className="relative max-w-md mx-auto">
        <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-cream/40" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search questions (WiFi, Dayro, Hours...)"
          className="w-full pl-11 pr-4 py-3 bg-coffee-900 border border-white/10 rounded-2xl text-sm focus:border-gold-500 focus:outline-none"
        />
      </div>

      <div className="space-y-4">
        {filteredFaqs.map((faq, idx) => (
          <div key={idx} className="glass-card rounded-2xl border border-white/10 overflow-hidden">
            <button
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              className="w-full p-6 text-left font-serif text-lg font-bold text-cream flex items-center justify-between gap-4"
            >
              <span>{faq.q}</span>
              <ChevronDown className={`w-5 h-5 text-gold-400 transition-transform ${openIdx === idx ? 'rotate-180' : ''}`} />
            </button>
            {openIdx === idx && (
              <div className="px-6 pb-6 text-xs text-cream/75 leading-relaxed border-t border-white/5 pt-3">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
