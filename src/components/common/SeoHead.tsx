import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../../config/site';

interface SeoHeadProps {
  title: string;
  description: string;
  /** Keep private pages (e.g. the local admin) out of search indexes. */
  noindex?: boolean;
}

export function SeoHead({ title, description, noindex = false }: SeoHeadProps) {
  const { pathname } = useLocation();
  const url = `${SITE_CONFIG.siteUrl}${pathname === '/' ? '/' : pathname.replace(/\/$/, '')}`;

  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', value);
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', url);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);

    const robots = document.querySelector('meta[name="robots"]');
    const previousRobots = robots?.getAttribute('content') ?? 'index, follow';
    if (robots) {
      robots.setAttribute('content', noindex ? 'noindex, nofollow' : 'index, follow');
    }

    return () => {
      if (robots) {
        robots.setAttribute('content', previousRobots);
      }
    };
  }, [title, description, noindex, url]);

  return null;
}
