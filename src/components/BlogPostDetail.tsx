import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Clock, Calendar } from 'lucide-react';
import type { BlogPost } from '../data/portfolioData';
import { portfolioData } from '../data/portfolioData';

interface BlogPostDetailProps {
  post: BlogPost;
  onBack: () => void;
  onSelectPost: (slug: string) => void;
}

export function BlogPostDetail({
  post,
  onBack,
  onSelectPost,
}: BlogPostDetailProps) {
  const posts = portfolioData.blogPosts;
  const currentIndex = posts.findIndex((item) => item.slug === post.slug);
  const prevPost = currentIndex > 0 ? posts[currentIndex - 1] : null;
  const nextPost =
    currentIndex >= 0 && currentIndex < posts.length - 1
      ? posts[currentIndex + 1]
      : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [post.slug]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onBack();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onBack]);

  return (
    <main className="relative z-10 py-12 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-cyan)] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Blog</span>
          </button>
        </div>

        <article className="glass-card-strong rounded-3xl p-7 sm:p-10">
          <header className="pb-6 border-b border-[var(--glass-border)]">
            <p className="text-xs font-mono text-[var(--accent-cyan)]">
              {post.category}
            </p>

            <h1 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] text-balance leading-tight">
              {post.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm font-mono text-[var(--text-muted)] tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[var(--accent-cyan)]" aria-hidden="true" />
                <time dateTime={post.publishedAt}>{post.publishedAt}</time>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[var(--accent-amber)]" aria-hidden="true" />
                <span>{post.readingTime}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>By {portfolioData.brand.fullName}</span>
            </div>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[var(--text-muted)]">
              {post.excerpt}
            </p>
          </header>

          <div className="mt-8 space-y-8">
            {post.sections.map((section, idx) => (
              <section key={idx} className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {section.heading}
                </h2>

                {section.paragraphs.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-base leading-relaxed text-[var(--text-muted)]"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.codeSnippet && (
                  <div className="mt-4 overflow-x-auto rounded-2xl border border-[var(--glass-border)] bg-slate-950/90 p-4 sm:p-5 text-slate-100">
                    <p className="mb-2 text-xs font-mono text-sky-400">
                      {section.codeSnippet.language}
                    </p>
                    <pre className="text-xs sm:text-sm font-mono leading-relaxed">
                      <code>{section.codeSnippet.code}</code>
                    </pre>
                  </div>
                )}
              </section>
            ))}
          </div>

          <footer className="mt-10 pt-6 border-t border-[var(--glass-border)]">
            <p className="text-xs font-mono text-[var(--text-muted)]">
              Topics: {post.tags.join(' · ')}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {prevPost ? (
                <button
                  type="button"
                  onClick={() => onSelectPost(prevPost.slug)}
                  className="flex flex-col items-start rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-4 text-left hover:border-[var(--accent-cyan)] transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-muted)]">
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Previous Article
                  </span>
                  <span className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
                    {prevPost.title}
                  </span>
                </button>
              ) : (
                <div />
              )}

              {nextPost && (
                <button
                  type="button"
                  onClick={() => onSelectPost(nextPost.slug)}
                  className="flex flex-col items-end rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-4 text-right hover:border-[var(--accent-cyan)] transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-muted)]">
                    Next Article
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
                    {nextPost.title}
                  </span>
                </button>
              )}
            </div>
          </footer>
        </article>
      </div>
    </main>
  );
}
