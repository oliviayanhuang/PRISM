import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'smol-toml';

const out = path.resolve('out');
const readContent = (filename) => parse(fs.readFileSync(`content/${filename}`, 'utf8'));
const { navigation } = readContent('config.toml');
const { projects } = readContent('projects.toml');
const { posts } = readContent('blog.toml');
const routes = ['/', '/404/', ...navigation.map(({ href }) => href),
  ...projects.map(({ slug }) => `/projects/${slug}/`),
  ...posts.map(({ slug }) => `/blog/${slug}/`)];
const pages = [...new Set(routes)].map((route) => path.join(out, route, 'index.html'));
pages.push(path.join(out, '404.html'));
const errors = [];
const assets = new Set();

for (const page of pages) {
  if (!fs.existsSync(page)) {
    errors.push(`Missing page: ${path.relative(out, page)}`);
    continue;
  }
  const html = fs.readFileSync(page, 'utf8');
  for (const [, url] of html.matchAll(/\b(?:href|src)="(\/(?!\/)[^"]*)"/g)) {
    const pathname = decodeURIComponent(url.split(/[?#]/, 1)[0]);
    if (pathname.startsWith('/_next/') || path.extname(pathname)) assets.add(pathname);
    const filename = path.join(out, pathname);
    if (!fs.existsSync(filename) || (fs.statSync(filename).isDirectory() && !fs.existsSync(path.join(filename, 'index.html')))) {
      errors.push(`${path.relative(out, page)}: missing ${pathname}`);
    }
  }
}

if (errors.length) {
  console.error([...new Set(errors)].join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Verified ${pages.length} HTML files and ${assets.size} referenced assets.`);
}
