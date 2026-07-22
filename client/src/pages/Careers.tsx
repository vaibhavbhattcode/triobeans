import React, { useState } from 'react';
import { Briefcase, CheckCircle2, Coffee, Sparkles } from 'lucide-react';

export const CareersPage: React.FC = () => {
  const [appliedRole, setAppliedRole] = useState<string | null>(null);

  const openings = [
    { title: 'Senior Specialty Barista', type: 'Full-Time', exp: '2+ Years in Espresso Extractions & Latte Art' },
    { title: 'Head Culinary Chef', type: 'Full-Time', exp: 'Experience with Neapolitan Woodfired Pizza & Pastas' },
    { title: 'Hospitality & Guest Host', type: 'Full-Time / Part-Time', exp: 'Fluent in English & Gujarati, warm personality' },
    { title: 'Event & Sound Manager', type: 'Part-Time', exp: 'Managing Gujarati Dayro and live acoustic audio setups' }
  ];

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs uppercase font-bold tracking-widest text-gold-400">Join Our Family</span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-gradient-gold">
          Careers at Trio Beans
        </h1>
        <p className="text-sm text-cream/70 font-light">
          Are you passionate about specialty coffee, world-class hospitality, and vibrant Gujarati culture?
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {openings.map((op) => (
          <div key={op.title} className="glass-card p-8 rounded-2xl border border-white/10 space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start">
                <h3 className="font-serif text-xl font-bold text-cream">{op.title}</h3>
                <span className="px-2.5 py-1 bg-gold-500/20 text-gold-400 font-bold text-[10px] uppercase rounded">
                  {op.type}
                </span>
              </div>
              <p className="text-xs text-cream/70 mt-2">Requirements: {op.exp}</p>
            </div>

            {appliedRole === op.title ? (
              <div className="p-3 bg-gold-500/10 text-gold-400 text-xs font-bold rounded-xl flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> Application Submitted! We will call you.
              </div>
            ) : (
              <button
                onClick={() => setAppliedRole(op.title)}
                className="w-full py-2.5 bg-gold-500 text-coffee-950 font-bold text-xs rounded-xl hover:bg-gold-400 transition"
              >
                Apply For Position
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
