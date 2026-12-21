import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getProjects } from '@/lib/siteContent';

export function generateMetadata(): Metadata {
  const { title, description } = getProjects();
  return { title, description };
}

export default function ProjectsPage() {
  const { title, description, categories, projects } = getProjects();
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-serif font-bold text-primary mb-4">{title}</h1>
        <p className="text-lg text-neutral-600 dark:text-neutral-500 max-w-2xl">{description}</p>
      </div>
      <nav aria-label="Project categories" className="flex flex-wrap gap-3 mb-10">
        {categories.map((category) => (
          <a key={category.id} href={`#${category.id}`} className="inline-flex items-center rounded-full border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-800 px-4 py-2 text-sm font-medium text-primary hover:text-accent transition-colors">{category.title}</a>
        ))}
      </nav>
      {categories.map((category) => (
        <section key={category.id} id={category.id} className="mb-12 scroll-mt-24">
          <h2 className="text-2xl font-serif font-bold text-primary mb-4">{category.title}</h2>
          {category.description && <p className="text-base text-neutral-600 dark:text-neutral-500 leading-relaxed mb-6">{category.description}</p>}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {projects.filter((project) => project.category === category.id).map((project) => (
              <Link key={project.slug} href={`/projects/${project.slug}/`} className="block group">
                <Image
                  src={project.image}
                  alt={project.image_alt}
                  width={project.image_width || 1536}
                  height={project.image_height || 864}
                  className={`w-full aspect-video ${project.image_fit === 'contain' && !project.card_image_position ? 'object-contain' : 'object-cover'}`}
                  style={{ backgroundColor: project.image_background, objectPosition: project.card_image_position }}
                />
                <div className="mt-5">
                  <p className="text-sm text-accent font-medium mb-2">{project.date}</p>
                  <h2 className="text-2xl font-semibold text-accent mb-4 leading-tight">{project.title}</h2>
                  <p className="text-sm text-neutral-600 dark:text-neutral-500 mb-4"><em>{project.subtitle}</em></p>
                  {project.description && <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">{project.description}</p>}
                  {project.tags && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag) => <span key={tag} className="text-xs text-neutral-500 bg-neutral-50 dark:bg-neutral-800/50 px-2 py-1 rounded border border-neutral-100 dark:border-neutral-800">{tag}</span>)}
                    </div>
                  )}
                  <span className="text-sm font-semibold text-accent">View project →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
