import { MetadataRoute } from 'next';
import { products } from './data/products';
import { columns } from './data/columns';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://atapworks.co.jp';
  const now = new Date();

  const productPages: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${baseUrl}/store/${product.id}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/works/talks`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/legal`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/column`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.8,
    },
    ...columns.map((c) => ({
      url: `${baseUrl}/column/${c.slug}`,
      lastModified: new Date(c.updated ?? c.published),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...productPages,
  ];
}
