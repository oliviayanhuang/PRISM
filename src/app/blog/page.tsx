import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getBlog } from '@/lib/siteContent';

export function generateMetadata(): Metadata {
  const { title, description } = getBlog();
  return { title, description };
}

export default function BlogPage() {
  const { title, description, posts } = getBlog();
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-serif font-bold text-primary mb-4">{title}</h1>
      <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8">{description}</p>
      <div className="space-y-6">
        {posts.filter((post) => post.listed).map((post) => (
          <article key={post.slug} className="bg-white dark:bg-neutral-900 p-6 rounded-xl border border-neutral-200 dark:border-neutral-800">
            {post.thumbnail && (
              <Image src={post.thumbnail} alt={post.thumbnail_alt || post.title} width={post.thumbnail_width || 1200} height={post.thumbnail_height || 675} className="block w-full h-auto object-contain object-center mb-6 rounded-lg" />
            )}
            {post.category && <p className="text-sm text-accent mb-3">{post.category}</p>}
            <h2 className="text-2xl font-serif font-semibold text-primary mb-4">
              <Link href={`/blog/${post.slug}/`} className="hover:text-accent">{post.title}</Link>
            </h2>
            <p className="text-base text-neutral-600 dark:text-neutral-400 leading-relaxed mb-5">{post.description}</p>
            <Link href={`/blog/${post.slug}/`} className="text-sm font-semibold text-accent hover:underline">Read article →</Link>
          </article>
        ))}
      </div>
    </div>
  );
}
