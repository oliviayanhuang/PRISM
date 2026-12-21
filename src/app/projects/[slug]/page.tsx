import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import { getProjects } from '@/lib/siteContent';
import { getMarkdownContent } from '@/lib/content';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getProjects().projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { projects, description } = getProjects();
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return { title: project.title, description: project.description || description };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjects().projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const detail = project.source ? getMarkdownContent(project.source) : null;
  if (project.source && !detail?.trim()) throw new Error(`Missing project content: ${project.source}`);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <article>
        <Link href="/projects/" className="inline-block text-sm text-accent mb-6">← All projects</Link>
        <p className="text-sm text-accent font-medium mb-3">{project.date}</p>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-primary mb-4 leading-tight">{project.title}</h1>
        <p className="text-base text-neutral-600 dark:text-neutral-500 mb-6"><em>{project.detail_subtitle}</em></p>
        {project.tags && (
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => <span key={tag} className="text-xs text-neutral-500 bg-neutral-50 dark:bg-neutral-800/50 px-2 py-1 rounded border border-neutral-100 dark:border-neutral-800">{tag}</span>)}
          </div>
        )}
        <Image
          src={project.image}
          alt={project.image_alt}
          width={project.image_width || 1536}
          height={project.image_height || 864}
          className={`w-full aspect-video rounded-xl ${project.image_fit === 'contain' ? 'object-contain' : 'object-cover'}`}
          style={{ backgroundColor: project.image_background }}
        />
        <p className="text-xs text-neutral-500 mt-2 mb-8">{project.caption}</p>
        {detail ? (
          <div className="text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
            <ReactMarkdown components={{
              h2: ({ children }) => <h2 className="text-xl font-semibold text-primary mt-8 mb-4">{children}</h2>,
              p: ({ children }) => <p className="mb-4 last:mb-0">{children}</p>,
              ul: ({ children }) => <ul className="list-disc pl-6 space-y-2 mb-4">{children}</ul>,
              strong: ({ children }) => <strong className="font-semibold text-primary">{children}</strong>,
              a: ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer" className="text-accent font-semibold hover:underline underline-offset-4">{children}</a>,
            }}>{detail}</ReactMarkdown>
          </div>
        ) : (
          <>
            <h2 className="text-xl font-semibold text-primary mb-4">{project.heading}</h2>
            <ul className="list-disc pl-6 space-y-4 text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {project.points?.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </>
        )}
      </article>
    </div>
  );
}
