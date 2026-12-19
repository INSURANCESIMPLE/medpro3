import React from 'react';
import { ArrowRight, BookOpen, Calendar, Clock } from 'lucide-react';
import { useDocumentSeo } from '../hooks/useDocumentSeo';
import {
  BLOG_INDEX_DESCRIPTION,
  BLOG_INDEX_SEO_TITLE,
  BLOG_POSTS,
  blogIndexCanonicalUrl,
  blogPostPath,
} from '../data/blogPosts';
import { getBlogDocumentMeta } from '../blogContent';

interface BlogIndexPageProps {
  onOpenPost: (slug: string) => void;
}

export const BlogIndexPage: React.FC<BlogIndexPageProps> = ({ onOpenPost }) => {
  const meta = getBlogDocumentMeta('/blog');
  useDocumentSeo({
    title: BLOG_INDEX_SEO_TITLE,
    description: BLOG_INDEX_DESCRIPTION,
    canonical: blogIndexCanonicalUrl(),
    jsonLd: meta.jsonLd,
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <section className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white rounded-3xl p-5 sm:p-10 shadow-2xl border border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-1.5 bg-amber-400 text-slate-950 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider shadow-sm">
            <BookOpen className="w-4 h-4" /> Medicare Blog
          </span>
          <h1 className="text-2xl sm:text-5xl font-black tracking-tight leading-tight">
            Plain-English Medicare guides for Palm Beach County
          </h1>
          <p className="text-slate-300 text-sm sm:text-lg font-medium leading-relaxed max-w-2xl">
            Yearly plan checkups, enrollment windows, costs, and side-by-side comparisons from The Medicare Professor.
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.slug}
            className="bg-white rounded-3xl border border-slate-200 shadow-xl p-5 sm:p-8 hover:border-blue-200 transition-colors"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-blue-600" />
                {post.dateLabel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-600" />
                {post.readTime}
              </span>
            </div>
            <h2 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-slate-900 leading-tight">
              <a
                href={blogPostPath(post.slug)}
                onClick={(event) => {
                  event.preventDefault();
                  onOpenPost(post.slug);
                }}
                className="hover:text-blue-700 transition-colors"
              >
                {post.title}
              </a>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
              {post.excerpt}
            </p>
            <a
              href={blogPostPath(post.slug)}
              onClick={(event) => {
                event.preventDefault();
                onOpenPost(post.slug);
              }}
              className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm rounded-xl shadow-xs transition-colors"
            >
              Read the article
              <ArrowRight className="w-4 h-4" />
            </a>
          </article>
        ))}
      </section>
    </div>
  );
};
