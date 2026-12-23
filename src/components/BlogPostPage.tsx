import React from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Phone,
  Globe,
} from 'lucide-react';
import { useDocumentSeo } from '../hooks/useDocumentSeo';
import { getBlogDocumentMeta } from '../blogContent';
import {
  BLOG_PHONE_DISPLAY,
  BLOG_PHONE_TEL,
  BLOG_TPMO_DISCLAIMER,
  BLOG_WEBSITE_DISPLAY,
  BLOG_WEBSITE_URL,
  blogPostCanonicalUrl,
  getBlogPostBySlug,
  type BlogBlock,
  type BlogRelatedTab,
} from '../data/blogPosts';
import { renderBlogInline } from './BlogMarkdown';

interface BlogPostPageProps {
  slug: string;
  onBackToBlog: () => void;
  onNavigateTab: (tab: BlogRelatedTab) => void;
  onOpenResourceDownload: (resourceTitle: string) => void;
}

const BlogBlockView: React.FC<{
  block: BlogBlock;
  onNavigateTab: (tab: BlogRelatedTab) => void;
  onOpenResourceDownload: (resourceTitle: string) => void;
}> = ({ block, onNavigateTab, onOpenResourceDownload }) => {
  switch (block.type) {
    case 'p':
      return <p>{renderBlogInline(block.text)}</p>;
    case 'h2':
      return (
        <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 pt-2">
          {block.text}
        </h2>
      );
    case 'ul':
      return (
        <ul className="space-y-2 pl-1">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
              <span>{renderBlogInline(item)}</span>
            </li>
          ))}
        </ul>
      );
    case 'table':
      return (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-slate-50/80">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-100 text-slate-900">
                {block.headers.map((header) => (
                  <th key={header} className="p-3 font-extrabold">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80 text-slate-700">
              {block.rows.map((row) => (
                <tr key={row[0]} className="bg-white/70">
                  {row.map((cell) => (
                    <td key={cell} className="p-3 font-medium align-top">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'checklist':
      return (
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 sm:p-6 space-y-3">
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
            {block.heading}
          </h2>
          <ul className="space-y-2.5">
            {block.items.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-slate-800 font-medium">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      );
    case 'related':
      return (
        <section className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-3">
          <h2 className="text-lg font-black text-slate-900">{block.heading}</h2>
          <ul className="space-y-2">
            {block.links.map((link) => (
              <li key={link.label}>
                {'resourceTitle' in link ? (
                  <button
                    type="button"
                    onClick={() => onOpenResourceDownload(link.resourceTitle)}
                    className="text-blue-700 font-bold hover:underline cursor-pointer"
                  >
                    {link.label}
                  </button>
                ) : 'href' in link ? (
                  <a
                    href={link.href}
                    {...(link.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    className="text-blue-700 font-bold hover:underline"
                  >
                    {link.label}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigateTab(link.tab)}
                    className="text-blue-700 font-bold hover:underline cursor-pointer"
                  >
                    {link.label}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </section>
      );
    case 'cta':
      return (
        <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white p-6 sm:p-8 shadow-xl border border-slate-800 space-y-4">
          <h2 className="text-2xl font-black tracking-tight">{block.heading}</h2>
          <p className="text-slate-200 leading-relaxed font-medium">
            {block.text.replace(/\*\*/g, '')}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <a
              href={BLOG_WEBSITE_URL}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm rounded-xl"
            >
              <Globe className="w-4 h-4" />
              {BLOG_WEBSITE_DISPLAY}
            </a>
            <a
              href={`tel:${BLOG_PHONE_TEL}`}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-blue-700 hover:bg-blue-600 text-white font-black text-sm rounded-xl"
            >
              <Phone className="w-4 h-4 text-amber-300" />
              {BLOG_PHONE_DISPLAY}
            </a>
          </div>
        </section>
      );
    default:
      return null;
  }
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({
  slug,
  onBackToBlog,
  onNavigateTab,
  onOpenResourceDownload,
}) => {
  const post = getBlogPostBySlug(slug);
  const meta = getBlogDocumentMeta(`/blog/${slug}`);

  useDocumentSeo({
    title: meta.title,
    description: meta.description,
    canonical: post ? blogPostCanonicalUrl(post.slug) : meta.canonical,
    jsonLd: meta.jsonLd,
  });

  if (!post) {
    return (
      <article className="max-w-3xl mx-auto bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-xl space-y-4">
        <h1 className="text-3xl font-black tracking-tight text-slate-900">Article not found</h1>
        <p className="text-slate-600 font-medium">
          That Medicare article is not available. Return to the blog for the latest guides.
        </p>
        <a
          href="/blog"
          onClick={(event) => {
            event.preventDefault();
            onBackToBlog();
          }}
          className="inline-flex items-center gap-2 text-blue-700 font-bold hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to the Medicare Blog
        </a>
      </article>
    );
  }

  return (
    <article className="max-w-3xl mx-auto space-y-6 animate-in fade-in duration-300">
      <a
        href="/blog"
        onClick={(event) => {
          event.preventDefault();
          onBackToBlog();
        }}
        className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:underline"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to the Medicare Blog
      </a>

      <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-xl">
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

        <h1 className="mt-4 text-3xl sm:text-4xl font-black tracking-tight text-slate-900 leading-tight">
          {post.title}
        </h1>
        <p className="sr-only">{post.imageAlt}</p>

        <div className="mt-6 space-y-5 text-sm sm:text-base leading-relaxed text-slate-700">
          {post.blocks.map((block, index) => (
            <BlogBlockView
              key={`${block.type}-${index}`}
              block={block}
              onNavigateTab={onNavigateTab}
              onOpenResourceDownload={onOpenResourceDownload}
            />
          ))}

          <p className="text-sm text-slate-500 border-t border-slate-200 pt-5 italic">
            {BLOG_TPMO_DISCLAIMER}
          </p>
        </div>
      </div>
    </article>
  );
};
