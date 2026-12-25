import { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/blog';

// Re-render hourly so scheduled posts appear on their date without a redeploy.
export const revalidate = 3600;

const BASE_URL = 'https://compli.in';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  const blogEntries = posts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updated ?? post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/dpdp-compliance`,
      lastModified: new Date('2026-12-23'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/cert-in-compliance`,
      lastModified: new Date('2026-12-23'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...blogEntries,
    { url: `${BASE_URL}/privacy`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${BASE_URL}/terms`, changeFrequency: 'yearly', priority: 0.2 },
  ];
}
