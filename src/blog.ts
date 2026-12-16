import { getCollection } from 'astro:content';

/** Newest first. Drafts are left out of the built site and shown by `npm run dev`. */
export async function publishedPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
