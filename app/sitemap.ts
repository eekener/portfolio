import { getAllPosts } from '@/lib/blog';
import type { MetadataRoute } from 'next';

const BASE_URL = 'https://ekener.dev';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
  }));

  const latestPostDate = posts.reduce(
    (latest, post) => (new Date(post.date) > latest ? new Date(post.date) : latest),
    new Date(0),
  );

  return [
    { url: BASE_URL },
    { url: `${BASE_URL}/blog`, lastModified: latestPostDate },
    ...postEntries,
  ];
}
