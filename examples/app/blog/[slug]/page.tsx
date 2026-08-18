// Reference implementation from "Migrating WordPress to Next.js on Vercel":
// https://www.ultraredesign.com/blog/wordpress-to-nextjs-guide

import { notFound } from "next/navigation";
import { getPostBySlug, getAllPosts } from "../../../lib/wp";

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title.rendered,
    description: post.excerpt.rendered.replace(/<[^>]+>/g, "").slice(0, 160),
  };
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  // WordPress's REST API returns title/content as pre-rendered HTML strings,
  // so rendering them requires dangerouslySetInnerHTML. This is standard for
  // a migration where you control the WP install and its authors — if your
  // site accepts untrusted user-submitted content, sanitize with a library
  // like DOMPurify before rendering.
  return (
    <article>
      <h1 dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
      <div dangerouslySetInnerHTML={{ __html: post.content.rendered }} />
    </article>
  );
}
