import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apiService } from '../services/api';
import { BlogType } from '../types';
import { Calendar, Clock, ArrowLeft, Share2 } from 'lucide-react';

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [blog, setBlog] = useState<BlogType | null>(null);

  useEffect(() => {
    if (slug) {
      apiService.getBlogBySlug(slug).then((res) => {
        if (res.success) setBlog(res.data);
      });
    }
  }, [slug]);

  if (!blog) {
    return (
      <div className="pt-32 pb-20 text-center text-cream/60">
        <p className="font-serif text-lg">Loading article...</p>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <Link to="/blog" className="inline-flex items-center gap-2 text-xs uppercase font-bold text-gold-400 hover:text-gold-300">
        <ArrowLeft className="w-4 h-4" /> Back To All Articles
      </Link>

      <div className="space-y-4">
        <span className="text-xs uppercase font-bold tracking-widest text-gold-400">{blog.category}</span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold leading-tight">{blog.title}</h1>

        <div className="flex items-center gap-4 text-xs text-cream/60 border-b border-white/10 pb-6">
          <div className="flex items-center gap-2">
            {blog.author.avatar && <img src={blog.author.avatar} alt={blog.author.name} className="w-8 h-8 rounded-full" />}
            <div>
              <span className="font-bold text-cream block">{blog.author.name}</span>
              <span className="text-[10px]">{blog.author.role}</span>
            </div>
          </div>
          <span>•</span>
          <span>{blog.readTime}</span>
        </div>
      </div>

      <img src={blog.image} alt={blog.title} className="w-full h-[400px] object-cover rounded-3xl border border-white/10" />

      <div className="prose prose-invert max-w-none text-cream/80 text-sm leading-relaxed space-y-4">
        <p className="text-base font-medium text-cream leading-relaxed">{blog.summary}</p>
        <div className="p-6 bg-coffee-900/60 rounded-2xl border border-gold-500/20 text-cream/90 italic">
          "{blog.content}"
        </div>
        <p>
          At Trio Beans Surat, our roasters experiment with exact brew ratios—maintaining 1:15 coffee to water ratios at 93°C water temperature. Every cup tells a story of ethical sourcing and passionate extraction.
        </p>
      </div>
    </div>
  );
};
