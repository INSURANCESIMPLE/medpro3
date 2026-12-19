import { useLayoutEffect } from 'react';
import { SITE_DEFAULT_TITLE } from '../privacyPolicyContent';

interface DocumentSeoOptions {
  title: string;
  description: string;
  canonical?: string;
  jsonLd?: Record<string, unknown> | null;
}

function upsertMeta(name: string, content: string): { meta: HTMLMetaElement; created: boolean; previous: string | null } {
  let meta = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  const created = !meta;
  const previous = meta?.getAttribute('content') ?? null;
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('name', name);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
  return { meta, created, previous };
}

export function useDocumentSeo({ title, description, canonical, jsonLd }: DocumentSeoOptions): void {
  const jsonLdKey = jsonLd ? JSON.stringify(jsonLd) : '';

  useLayoutEffect(() => {
    document.title = title;
    const descriptionTag = upsertMeta('description', description);

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const createdCanonical = !canonicalLink;
    const previousCanonical = canonicalLink?.getAttribute('href') ?? null;
    if (canonical) {
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', canonical);
    }

    const jsonLdId = 'blog-jsonld';
    let jsonLdScript = document.getElementById(jsonLdId) as HTMLScriptElement | null;
    if (jsonLdKey) {
      if (!jsonLdScript) {
        jsonLdScript = document.createElement('script');
        jsonLdScript.id = jsonLdId;
        jsonLdScript.type = 'application/ld+json';
        document.head.appendChild(jsonLdScript);
      }
      jsonLdScript.textContent = jsonLdKey;
    } else if (jsonLdScript) {
      jsonLdScript.remove();
      jsonLdScript = null;
    }

    return () => {
      document.title = SITE_DEFAULT_TITLE;
      if (
        descriptionTag.created ||
        descriptionTag.previous == null ||
        descriptionTag.previous === description
      ) {
        descriptionTag.meta.remove();
      } else {
        descriptionTag.meta.setAttribute('content', descriptionTag.previous);
      }

      if (canonical) {
        if (createdCanonical) {
          canonicalLink?.remove();
        } else if (previousCanonical) {
          canonicalLink?.setAttribute('href', previousCanonical);
        }
      }

      document.getElementById(jsonLdId)?.remove();
    };
  }, [title, description, canonical, jsonLdKey]);
}
