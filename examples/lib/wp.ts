// Reference implementation from "Migrating WordPress to Next.js on Vercel":
// https://www.ultraredesign.com/blog/wordpress-to-nextjs-guide
//
// Set WP_API_URL to your existing WordPress site's REST API root,
// e.g. https://your-site.com/wp-json — no plugin required, this endpoint
// ships with WordPress core by default.

const WP_API_URL = process.env.WP_API_URL;

export interface WPPost {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  date: string;
}

export async function getAllPosts(): Promise<WPPost[]> {
  const res = await fetch(`${WP_API_URL}/wp/v2/posts?per_page=100`, {
    next: { revalidate: 3600 }, // ISR: rebuild at most once per hour
  });
  if (!res.ok) throw new Error(`WP API error: ${res.status}`);
  return res.json();
}

export async function getPostBySlug(slug: string): Promise<WPPost | null> {
  const res = await fetch(`${WP_API_URL}/wp/v2/posts?slug=${slug}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`WP API error: ${res.status}`);
  const posts: WPPost[] = await res.json();
  return posts[0] ?? null;
}
