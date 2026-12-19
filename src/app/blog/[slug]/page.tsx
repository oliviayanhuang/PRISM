import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import { getBlog } from '@/lib/siteContent';
import { getMarkdownContent } from '@/lib/content';
import TextPage from '@/components/pages/TextPage';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getBlog().posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlog().posts.find((item) => item.slug === slug);
  if (!post) notFound();
  return { title: post.title, description: post.description };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlog().posts.find((item) => item.slug === slug);
  if (!post) notFound();
  const content = getMarkdownContent(post.source);
  if (!content.trim()) throw new Error(`Missing blog content: ${post.source}`);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/blog/" className="inline-flex items-center gap-2 mb-8 text-sm font-semibold text-accent hover:underline underline-offset-4">
        <span aria-hidden="true">←</span>Back to Blog
      </Link>
      {post.layout !== 'text' ? (
        <article>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-primary leading-tight mb-6">{post.title}</h1>
          {post.author && <p className="text-sm text-accent mb-8">{post.author}</p>}
          <div className="hanfu-body text-base sm:text-lg leading-relaxed">
            <ReactMarkdown components={{
              p: ({ node, children }) => {
                const image = node?.children.length === 1 ? node.children[0] : undefined;
                if (image?.type === 'element' && image.tagName === 'img') {
                  const figure = post.figures?.find((item) => item.image === image.properties.src);
                  if (figure) return (
                    <figure className={figure.layout === 'split' ? 'hanfu-moma-figure' : undefined}>
                      {/* Original local images are served at their existing public URLs. */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={figure.image} alt={figure.alt} loading="lazy" className={figure.layout === 'split' ? 'hanfu-moma-image rounded-xl' : 'w-full h-auto rounded-xl'} />
                      <figcaption className="text-sm text-neutral-500 dark:text-neutral-400">
                        {figure.caption}{figure.source_url && <>{' '}<a href={figure.source_url} target="_blank" rel="noopener noreferrer">{figure.source_label}</a></>}
                      </figcaption>
                    </figure>
                  );
                }
                return <p className="mb-6">{children}</p>;
              },
              h2: ({ children }) => <h2 className="text-2xl font-serif font-bold text-primary mt-8 mb-4">{children}</h2>,
              a: ({ href, children }) => <a href={href} className="text-accent hover:underline">{children}</a>,
            }}>{content}</ReactMarkdown>
          </div>
        </article>
      ) : (
        <TextPage config={{ type: 'text', title: post.title, description: post.description, source: post.source }} content={content} />
      )}
    </div>
  );
}
