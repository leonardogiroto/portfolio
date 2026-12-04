import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/site';

export default function robots(): MetadataRoute.Robots {
  return {
    // Open to every crawler, search engines and AI assistants alike.
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
