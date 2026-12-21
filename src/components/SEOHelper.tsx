import { useEffect } from 'react';

const CANONICAL_ORIGIN = 'https://www.ndscftvdigital.com.br';

function resolveCanonicalUrl(canonical?: string): string {
  if (canonical) {
    return canonical
      .replace(/^https?:\/\/(www\.)?nds-cftv-digital\.com\.br/i, CANONICAL_ORIGIN)
      .replace(/^https?:\/\/ndscftvdigital\.com\.br/i, CANONICAL_ORIGIN);
  }
  const rawPath = typeof window !== 'undefined' ? window.location.pathname : '/';
  const normalizedPath =
    rawPath === '/' ? '/' : rawPath.replace(/\/+$/, '');
  return `${CANONICAL_ORIGIN}${normalizedPath}`;
}

interface SEOHelperProps {
  title: string;
  description: string;
  canonical?: string;
  schema?: Record<string, any> | Record<string, any>[];
}

export function SEOHelper({ title, description, canonical, schema }: SEOHelperProps) {
  useEffect(() => {
    // Salvar o anterior
    const prevTitle = document.title;
    document.title = title;

    // Atualizar meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    let prevDesc = '';
    if (metaDesc) {
      prevDesc = metaDesc.getAttribute('content') || '';
      metaDesc.setAttribute('content', description);
    } else {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      metaDesc.setAttribute('content', description);
      document.head.appendChild(metaDesc);
    }

    // Sempre atualizar link canonical e og:url com www + URL da página atual
    const resolvedCanonical = resolveCanonicalUrl(canonical);
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    let prevCanonical = '';
    let createdCanonical = false;
    if (canonicalLink) {
      prevCanonical = canonicalLink.getAttribute('href') || '';
      canonicalLink.setAttribute('href', resolvedCanonical);
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', resolvedCanonical);
      document.head.appendChild(canonicalLink);
      createdCanonical = true;
    }

    let ogUrl = document.querySelector('meta[property="og:url"]');
    let prevOgUrl = '';
    let createdOgUrl = false;
    if (ogUrl) {
      prevOgUrl = ogUrl.getAttribute('content') || '';
      ogUrl.setAttribute('content', resolvedCanonical);
    } else {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      ogUrl.setAttribute('content', resolvedCanonical);
      document.head.appendChild(ogUrl);
      createdOgUrl = true;
    }

    // Atualizar structured schema
    let scriptTag = document.getElementById('nds-structured-schema') as HTMLScriptElement;
    if (schema) {
      if (scriptTag) {
        scriptTag.textContent = JSON.stringify(schema);
      } else {
        scriptTag = document.createElement('script');
        scriptTag.id = 'nds-structured-schema';
        scriptTag.type = 'application/ld+json';
        scriptTag.textContent = JSON.stringify(schema);
        document.head.appendChild(scriptTag);
      }
    }

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) {
        metaDesc.setAttribute('content', prevDesc);
      }
      if (canonicalLink) {
        if (createdCanonical) {
          canonicalLink.remove();
        } else if (prevCanonical) {
          canonicalLink.setAttribute('href', prevCanonical);
        }
      }
      if (ogUrl) {
        if (createdOgUrl) {
          ogUrl.remove();
        } else if (prevOgUrl) {
          ogUrl.setAttribute('content', prevOgUrl);
        }
      }
      const existingScript = document.getElementById('nds-structured-schema');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, [title, description, canonical, schema]);

  return null;
}
