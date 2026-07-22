import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { apiService } from '../services/api';
import { BlogType } from '../types';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

export const BlogPage: React.FC = () => {
  const [blogs, setBlogs] = useState<BlogType[]>([]);

  useEffect(() => {
    apiService.getBlogs().then((res) => {
      if (res.success) setBlogs(res.data);
    });
  }, []);

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs uppercase font-bold tracking-widest text-gold-400">Journal & Coffee Culture</span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-gradient-gold">
          The Trio Beans Journal
        </h1>
        <p className="text-sm text-cream/70 font-light">
          Deep dives into Arabica origins, pour-over chemistry, Surat startup culture, and culinary pairings.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {blogs.map((blog) => (
          <div key={blog._id} className="glass-card rounded-2xl overflow-hidden border border-white/10 flex flex-col justify-between">
            <img src={blog.image} alt={blog.title} className="w-full h-64 object-cover" />
            <div className="p-8 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-xs text-gold-400 font-semibold">
                  <span>{blog.category}</span> • <span>{blog.readTime}</span>
                </div>
                <h2 className="font-serif text-2xl font-bold text-cream hover:text-gold-300 transition">
                  <Link to={`/blog/${blog.slug}`}>{blog.title}</Link>
                </h2>
                <p className="text-xs text-cream/70 leading-relaxed">{blog.summary}</p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {blog.author.avatar && (
                    <img src={blog.author.avatar} alt={blog.author.name} className="w-8 h-8 rounded-full object-cover" />
                  )}
                  <div>
                    <div className="text-xs font-bold">{blog.author.name}</div>
                    <div className="text-[10px] text-cream/50">{blog.author.role}</div>
                  </div>
                </div>

                <Link
                  to={`/blog/${blog.slug}`}
                  className="text-xs font-bold uppercase tracking-wider text-gold-400 hover:text-gold-300 flex items-center gap-1"
                >
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
