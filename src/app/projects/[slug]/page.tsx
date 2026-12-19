import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProjects } from '@/lib/siteContent';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getProjects().projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { projects, description } = getProjects();
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return { title: project.title, description };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjects().projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <article>
        <Link href="/projects/" className="inline-block text-sm text-accent mb-6">← All projects</Link>
        <p className="text-sm text-accent font-medium mb-3">{project.date}</p>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-primary mb-4 leading-tight">{project.title}</h1>
        <p className="text-base text-neutral-600 dark:text-neutral-500 mb-6"><em>{project.detail_subtitle}</em></p>
        <Image src={project.image} alt={project.image_alt} width={1536} height={864} className="w-full aspect-video object-cover rounded-xl" />
        <p className="text-xs text-neutral-500 mt-2 mb-8">{project.caption}</p>
        <h2 className="text-xl font-semibold text-primary mb-4">{project.heading}</h2>
        <ul className="list-disc pl-6 space-y-4 text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
          {project.points.map((point) => <li key={point}>{point}</li>)}
        </ul>
      </article>
    </div>
  );
}
