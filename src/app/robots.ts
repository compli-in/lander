import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  // Branch and preview deploys (such as the concept subdomain) ask crawlers to stay away.
  if (process.env.VERCEL_ENV !== 'production') {
    return { rules: { userAgent: '*', disallow: '/' } };
  }
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://compli.in/sitemap.xml',
  };
}
