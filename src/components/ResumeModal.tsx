import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const { brand, links, education, skills, projects } = portfolioData;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="glass-card-strong relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--glass-border)]">
          <div>
            <h2
              id="resume-modal-title"
              className="text-2xl font-bold tracking-tight text-[var(--text-primary)]"
            >
              {brand.fullName}
            </h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              {brand.roleTitle} · {brand.location}
            </p>
            <p className="mt-1 text-xs font-mono text-[var(--accent-cyan)]">
              {links.email} · github.com/{links.githubHandle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--glass-border)] text-[var(--text-primary)] hover:border-[var(--accent-cyan)] transition-colors cursor-pointer shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-6 text-sm">
          <section>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--accent-cyan)]">
              Career Objective
            </h3>
            <p className="mt-2 leading-relaxed text-[var(--text-muted)]">
              {brand.objective}
            </p>
          </section>

          <section>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--accent-cyan)]">
              Education
            </h3>
            <ul className="mt-2 space-y-3">
              {education.map((edu) => (
                <li key={edu.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-semibold text-[var(--text-primary)]">
                      {edu.degree}
                    </span>
                    <span className="text-xs font-mono text-[var(--text-muted)] tabular-nums">
                      {edu.years}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)]">
                    {edu.institution} · {edu.affiliation}
                    {edu.showScore && edu.scoreValue
                      ? ` · ${edu.scoreLabel}: ${edu.scoreValue}`
                      : ''}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--accent-cyan)]">
              Technical Skills
            </h3>
            <div className="mt-2 space-y-1.5 text-[var(--text-muted)]">
              {skills.map((group) => (
                <p key={group.id}>
                  <span className="font-semibold text-[var(--text-primary)]">
                    {group.category}:{' '}
                  </span>
                  <span className="font-mono text-xs">
                    {group.items.join(', ')}
                  </span>
                </p>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--accent-cyan)]">
              Key Projects
            </h3>
            <ul className="mt-2 space-y-2.5">
              {projects.map((proj) => (
                <li key={proj.id}>
                  <p className="font-semibold text-[var(--text-primary)]">
                    {proj.title}{' '}
                    <span className="font-normal text-xs text-[var(--text-muted)]">
                      — {proj.subtitle}
                    </span>
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {proj.description}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-7 pt-5 border-t border-[var(--glass-border)] flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 transition-colors cursor-pointer"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}
