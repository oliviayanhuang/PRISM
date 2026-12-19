'use client';

import { useEffect, useRef } from 'react';

export interface NewsItem {
  date: string;
  content: string;
  url?: string;
}

export default function News({ items, title = 'News' }: { items: NewsItem[]; title?: string }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = box.current;
    if (!list || items.length <= 5) return;

    const resize = () => {
      const first = list.children[0] as HTMLElement;
      const fifth = list.children[4] as HTMLElement;
      const height = fifth.offsetTop + fifth.offsetHeight - first.offsetTop + 20;
      list.style.setProperty('--news-five-height', `${height}px`);
    };

    const observer = new ResizeObserver(resize);
    Array.from(list.children).forEach((child) => observer.observe(child));
    resize();
    return () => observer.disconnect();
  }, [items]);

  return (
    <section>
      <h2 className="text-2xl font-serif font-bold text-primary mb-4">{title}</h2>
      <div
        ref={box}
        id="home-news-updates"
        className="space-y-3 rounded-xl border border-neutral-200 dark:border-neutral-800 p-4"
        style={items.length > 5 ? { height: 'var(--news-five-height, 320px)', overflowY: 'auto', overscrollBehavior: 'contain' } : undefined}
        role="region"
        aria-label="News updates"
        tabIndex={items.length > 5 ? 0 : undefined}
      >
        {items.map((item, index) => (
          <div key={`${item.date}-${index}`} className="flex items-start space-x-3">
            <span className="text-xs text-neutral-500 mt-1 w-16 flex-shrink-0">{item.date}</span>
            <p className="text-sm text-neutral-700 dark:text-neutral-400 leading-relaxed">
              {item.url ? (
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:text-accent hover:underline">{item.content}</a>
              ) : item.content}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
