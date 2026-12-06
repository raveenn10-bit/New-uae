import type { MetadataRoute } from 'next';
import { companyConfig } from '@/config/company';

// Search engines and AI answer engines (AEO/GEO) are explicitly welcome.
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'PerplexityBot',
  'Google-Extended',
  'Applebot-Extended',
  'Bingbot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/'] },
      { userAgent: AI_CRAWLERS, allow: '/' },
    ],
    sitemap: `${companyConfig.siteUrl}/sitemap.xml`,
    host: companyConfig.siteUrl,
  };
}
