import { getTomlContent } from './content';

export interface Project {
  slug: string;
  category: string;
  title: string;
  date: string;
  subtitle: string;
  detail_subtitle: string;
  image: string;
  image_alt: string;
  image_width?: number;
  image_height?: number;
  image_fit?: 'contain';
  image_background?: string;
  card_image_position?: string;
  caption: string;
  description?: string;
  tags?: string[];
  source?: string;
  heading?: string;
  points?: string[];
}

interface ProjectsContent {
  title: string;
  description: string;
  categories: { id: string; title: string; description?: string }[];
  projects: Project[];
}

export interface ArticleFigure {
  image: string;
  alt: string;
  caption: string;
  source_url?: string;
  source_label?: string;
  layout?: 'split';
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category?: string;
  author?: string;
  thumbnail?: string;
  thumbnail_alt?: string;
  thumbnail_width?: number;
  thumbnail_height?: number;
  source: string;
  listed: boolean;
  layout?: 'text';
  figures?: ArticleFigure[];
}

interface BlogContent {
  title: string;
  description: string;
  posts: BlogPost[];
}

export function getProjects(): ProjectsContent {
  const content = getTomlContent<ProjectsContent>('projects.toml');
  if (!content) throw new Error('Unable to load content/projects.toml');
  return content;
}

export function getBlog(): BlogContent {
  const content = getTomlContent<BlogContent>('blog.toml');
  if (!content) throw new Error('Unable to load content/blog.toml');
  return content;
}
