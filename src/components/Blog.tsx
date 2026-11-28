import { useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import type { BlogPost } from '../data/portfolioData';
import { portfolioData } from '../data/portfolioData';
import { filterBlogPosts } from '../utils/portfolioLogic';

interface BlogProps {
  onSelectPost: (slug: string) => void;
}

const BLOG_CATEGORIES: Array<'All' | BlogPost['category']> = [
  'All',
  'Backend',
  'Architecture',
  'WebGL & UI',
];

export function Blog({ onSelectPost }: BlogProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | BlogPost['category']
  >('All');

  const visiblePosts = filterBlogPosts(
    portfolioData.blogPosts,
    selectedCategory,
  );

  return (
    <section id="blog" className="relative z-10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div>
            <p className="text-xs font-mono tracking-wider text-[var(--accent-cyan)]">
              03. Engineering Notes
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] text-balance">
              Articles & Technical Writing
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Blog categories"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-1 self-start sm:self-auto"
          >
            {BLOG_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[var(--accent-primary)] text-white'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visiblePosts.map((post) => (
            <article
              key={post.id}
              className="glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
            >
              <div>
                {/* Clean unboxed date and reading-time metadata */}
                <p className="text-[11px] font-mono text-[var(--text-muted)] tabular-nums whitespace-nowrap overflow-hidden text-ellipsis">
                  <span className="text-[var(--accent-cyan)]">
                    {post.category}
                  </span>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span>{post.readingTime}</span>
                </p>

                <h3 className="mt-3 text-xl font-bold tracking-tight text-[var(--text-primary)] text-balance leading-snug">
                  {post.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--glass-border)] flex items-center justify-between gap-4">
                <span className="text-xs font-mono text-[var(--text-muted)] truncate">
                  {post.tags.join(' · ')}
                </span>

                <button
                  type="button"
                  onClick={() => onSelectPost(post.slug)}
                  aria-label={`Read article: ${post.title}`}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-[var(--glass-bg-strong)] border border-[var(--glass-border)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
