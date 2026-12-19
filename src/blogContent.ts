/**
 * Path helpers and worker-side HTML injection for /blog and /blog/:slug.
 * Mirrors the privacy-policy pattern so crawlers receive title, description,
 * canonical URL, and article markup before JavaScript runs.
 */

import { normalizePathname } from './privacyPolicyContent';
import {
  BLOG_INDEX_DESCRIPTION,
  BLOG_INDEX_SEO_TITLE,
  BLOG_POSTS,
  BLOG_SITE_ORIGIN,
  BLOG_TPMO_DISCLAIMER,
  blogIndexCanonicalUrl,
  blogPostCanonicalUrl,
  getBlogPostBySlug,
  type BlogBlock,
  type BlogPost,
} from './data/blogPosts';

export type BlogRoute =
  | { kind: 'index' }
  | { kind: 'post'; slug: string }
  | { kind: 'missing'; slug: string };

export function isBlogPath(pathname: string): boolean {
  const normalized = normalizePathname(pathname).toLowerCase();
  return normalized === '/blog' || normalized.startsWith('/blog/');
}

export function parseBlogPath(pathname: string): BlogRoute | null {
  const normalized = normalizePathname(pathname).toLowerCase();
  if (normalized === '/blog') return { kind: 'index' };
  if (!normalized.startsWith('/blog/')) return null;

  const slug = normalized.slice('/blog/'.length);
  if (!slug || slug.includes('/')) return { kind: 'missing', slug };
  if (getBlogPostBySlug(slug)) return { kind: 'post', slug };
  return { kind: 'missing', slug };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderInlineMarkdown(text: string): string {
  return escapeHtml(text).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

function renderBlockHtml(block: BlogBlock): string {
  switch (block.type) {
    case 'p':
      return `<p>${renderInlineMarkdown(block.text)}</p>`;
    case 'h2':
      return `<h2>${escapeHtml(block.text)}</h2>`;
    case 'ul':
      return `<ul>${block.items.map((item) => `<li>${renderInlineMarkdown(item)}</li>`).join('')}</ul>`;
    case 'table': {
      const header = `<tr>${block.headers.map((cell) => `<th>${escapeHtml(cell)}</th>`).join('')}</tr>`;
      const rows = block.rows
        .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
        .join('');
      return `<table><thead>${header}</thead><tbody>${rows}</tbody></table>`;
    }
    case 'checklist':
      return `<h2>${escapeHtml(block.heading)}</h2><ul>${block.items
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join('')}</ul>`;
    case 'cta':
      return `<h2>${escapeHtml(block.heading)}</h2><p>${renderInlineMarkdown(block.text)}</p>`;
    case 'related':
      return `<h2>${escapeHtml(block.heading)}</h2><ul>${block.links
        .map((link) => `<li>${escapeHtml(link.label)}</li>`)
        .join('')}</ul>`;
    default:
      return '';
  }
}

function renderPostFallback(post: BlogPost): string {
  const body = post.blocks.map(renderBlockHtml).join('');
  return `<article id="blog-post-fallback" style="max-width:48rem;margin:2rem auto;padding:1.5rem;font-family:ui-sans-serif,system-ui,sans-serif;line-height:1.65;color:#0f172a;"><p>${escapeHtml(post.dateLabel)} · ${escapeHtml(post.readTime)}</p><h1 style="font-size:1.875rem;line-height:1.25;margin:0 0 1rem;">${escapeHtml(post.title)}</h1>${body}<p>${escapeHtml(BLOG_TPMO_DISCLAIMER)}</p></article>`;
}

function renderIndexFallback(): string {
  const items = BLOG_POSTS.map(
    (post) =>
      `<li><a href="${escapeHtml(blogPostCanonicalUrl(post.slug))}">${escapeHtml(post.title)}</a> — ${escapeHtml(post.excerpt)}</li>`
  ).join('');
  return `<article id="blog-index-fallback" style="max-width:48rem;margin:2rem auto;padding:1.5rem;font-family:ui-sans-serif,system-ui,sans-serif;line-height:1.65;color:#0f172a;"><h1>Medicare Blog</h1><p>${escapeHtml(BLOG_INDEX_DESCRIPTION)}</p><ul>${items}</ul></article>`;
}

function articleJsonLd(post: BlogPost): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.datePublished,
    dateModified: post.datePublished,
    author: {
      '@type': 'Person',
      name: 'Jason York',
    },
    publisher: {
      '@type': 'Organization',
      name: 'The Medicare Professor',
      url: BLOG_SITE_ORIGIN,
    },
    mainEntityOfPage: blogPostCanonicalUrl(post.slug),
    url: blogPostCanonicalUrl(post.slug),
  };
}

function blogIndexJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'The Medicare Professor Blog',
    description: BLOG_INDEX_DESCRIPTION,
    url: blogIndexCanonicalUrl(),
    blogPost: BLOG_POSTS.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: blogPostCanonicalUrl(post.slug),
      datePublished: post.datePublished,
    })),
  };
}

export function getBlogDocumentMeta(pathname: string): {
  title: string;
  description: string;
  canonical: string;
  jsonLd: Record<string, unknown> | null;
  fallbackHtml: string;
} {
  const route = parseBlogPath(pathname);

  if (route?.kind === 'post') {
    const post = getBlogPostBySlug(route.slug)!;
    return {
      title: `${post.seoTitle} | The Medicare Professor`,
      description: post.description,
      canonical: blogPostCanonicalUrl(post.slug),
      jsonLd: articleJsonLd(post),
      fallbackHtml: renderPostFallback(post),
    };
  }

  if (route?.kind === 'missing') {
    return {
      title: 'Article not found | The Medicare Professor',
      description: BLOG_INDEX_DESCRIPTION,
      canonical: blogIndexCanonicalUrl(),
      jsonLd: null,
      fallbackHtml: `<article id="blog-missing-fallback"><h1>Article not found</h1><p><a href="${blogIndexCanonicalUrl()}">Return to the Medicare Blog</a></p></article>`,
    };
  }

  return {
    title: BLOG_INDEX_SEO_TITLE,
    description: BLOG_INDEX_DESCRIPTION,
    canonical: blogIndexCanonicalUrl(),
    jsonLd: blogIndexJsonLd(),
    fallbackHtml: renderIndexFallback(),
  };
}

export function injectBlogDocument(html: string, pathname: string): string {
  const meta = getBlogDocumentMeta(pathname);
  const titleTag = `<title>${escapeHtml(meta.title)}</title>`;
  const metaTag = `<meta name="description" content="${escapeHtml(meta.description)}" />`;
  const canonicalTag = `<link rel="canonical" href="${escapeHtml(meta.canonical)}" />`;
  const jsonLdTag = meta.jsonLd
    ? `<script type="application/ld+json">${JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c')}</script>`
    : '';

  let next = html;
  if (/<title>[\s\S]*?<\/title>/i.test(next)) {
    next = next.replace(
      /<title>[\s\S]*?<\/title>/i,
      `${titleTag}\n    ${metaTag}\n    ${canonicalTag}${jsonLdTag ? `\n    ${jsonLdTag}` : ''}`
    );
  } else {
    next = next.replace(
      /<\/head>/i,
      `    ${titleTag}\n    ${metaTag}\n    ${canonicalTag}${jsonLdTag ? `\n    ${jsonLdTag}` : ''}\n  </head>`
    );
  }

  if (!/name=["']description["']/i.test(next)) {
    next = next.replace(/<\/head>/i, `    ${metaTag}\n  </head>`);
  }
  if (!/rel=["']canonical["']/i.test(next)) {
    next = next.replace(/<\/head>/i, `    ${canonicalTag}\n  </head>`);
  }

  const fallback = `<noscript>${meta.fallbackHtml}</noscript>`;
  if (next.includes('<div id="root">')) {
    next = next.replace('<div id="root">', `${fallback}\n    <div id="root">`);
  } else {
    next = next.replace(/<body([^>]*)>/i, `<body$1>\n    ${fallback}`);
  }

  return next;
}
