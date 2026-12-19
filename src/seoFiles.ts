/**
 * Auto-generated sitemap.xml and robots.txt for The Medicare Professor.
 * Blog URLs come from BLOG_POSTS so each new weekly article is included
 * on the next deploy without editing a static sitemap file.
 */

import {
  BLOG_POSTS,
  BLOG_SITE_ORIGIN,
  blogPostPath,
} from './data/blogPosts';

export const SITEMAP_PATH = '/sitemap.xml';
export const ROBOTS_PATH = '/robots.txt';

export const SITEMAP_CONTENT_TYPE = 'application/xml; charset=utf-8';
export const ROBOTS_CONTENT_TYPE = 'text/plain; charset=utf-8';

interface SitemapEntry {
  path: string;
  lastmod?: string;
}

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function normalizeSeoPath(pathname: string): string {
  if (!pathname) return '/';
  const trimmed = pathname.length > 1 ? pathname.replace(/\/+$/, '') || '/' : pathname;
  return trimmed.toLowerCase();
}

export function isSitemapPath(pathname: string): boolean {
  return normalizeSeoPath(pathname) === SITEMAP_PATH;
}

export function isRobotsPath(pathname: string): boolean {
  return normalizeSeoPath(pathname) === ROBOTS_PATH;
}

function newestBlogDate(): string | undefined {
  const dates = BLOG_POSTS.map((post) => post.datePublished).filter(Boolean).sort();
  return dates.at(-1);
}

function canonicalLoc(path: string): string {
  if (path === '/') return `${BLOG_SITE_ORIGIN}/`;
  return `${BLOG_SITE_ORIGIN}${path}`;
}

/** Public indexable URLs, including every current and future /blog/:slug post. */
export function getSitemapEntries(): SitemapEntry[] {
  const siteLastmod = newestBlogDate();

  return [
    { path: '/', lastmod: siteLastmod },
    { path: '/blog', lastmod: siteLastmod },
    ...BLOG_POSTS.map((post) => ({
      path: blogPostPath(post.slug),
      lastmod: post.datePublished,
    })),
    { path: '/privacy' },
    { path: '/privacypolicy' },
    { path: '/terms-of-service' },
    { path: '/terms' },
  ];
}

export function generateSitemapXml(): string {
  const urls = getSitemapEntries()
    .map((entry) => {
      const lastmod = entry.lastmod
        ? `\n    <lastmod>${xmlEscape(entry.lastmod)}</lastmod>`
        : '';
      return `  <url>\n    <loc>${xmlEscape(canonicalLoc(entry.path))}</loc>${lastmod}\n  </url>`;
    })
    .join('\n');

  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    `${urls}\n` +
    `</urlset>\n`
  );
}

export function generateRobotsTxt(): string {
  return ['User-agent: *', 'Allow: /', '', `Sitemap: ${BLOG_SITE_ORIGIN}/sitemap.xml`, ''].join(
    '\n'
  );
}

function seoHeaders(contentType: string): HeadersInit {
  return {
    'Content-Type': contentType,
    'Cache-Control': 'public, max-age=3600',
    'X-Content-Type-Options': 'nosniff',
  };
}

export function sitemapResponse(method: string): Response {
  const body = generateSitemapXml();
  return new Response(method === 'HEAD' ? null : body, {
    status: 200,
    headers: seoHeaders(SITEMAP_CONTENT_TYPE),
  });
}

export function robotsResponse(method: string): Response {
  const body = generateRobotsTxt();
  return new Response(method === 'HEAD' ? null : body, {
    status: 200,
    headers: seoHeaders(ROBOTS_CONTENT_TYPE),
  });
}
