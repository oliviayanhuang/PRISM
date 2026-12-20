'use client';

import { motion } from 'framer-motion';
import { TrophyIcon } from '@heroicons/react/24/outline';
import ReactMarkdown from 'react-markdown';

export interface ConferencePresentation {
  citation: string;
  award?: string;
}

export default function ConferencePresentations({
  title = 'Conference Presentations',
  presentations,
}: {
  title?: string;
  presentations: ConferencePresentation[];
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <h2 className="text-2xl font-serif font-bold text-primary mb-4">{title}</h2>
      <ul className="space-y-4 text-sm text-neutral-600 dark:text-neutral-500 leading-relaxed">
        {presentations.map(({ citation, award }) => (
          <li key={citation}>
            <ReactMarkdown components={{
              strong: ({ children }) => <strong className="font-semibold text-primary">{children}</strong>,
              em: ({ children }) => <em>{children}</em>,
            }}>{citation}</ReactMarkdown>
            {award && (
              <span className="inline-flex items-center gap-1.5 mt-1.5 px-2.5 py-0.5 rounded-full border border-accent/35 bg-accent/10 text-xs font-medium text-primary">
                <TrophyIcon aria-hidden="true" className="size-3.5 shrink-0 text-accent-dark dark:text-accent" />
                {award}
              </span>
            )}
          </li>
        ))}
      </ul>
    </motion.section>
  );
}
