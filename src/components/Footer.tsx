import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface FooterProps {
  onBackToTop: () => void;
}

export function Footer({ onBackToTop }: FooterProps) {
  const { brand, links } = portfolioData;

  return (
    <footer className="relative z-10 border-t border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="text-sm text-[var(--text-muted)]">
          © 2026 {brand.fullName}
          <span aria-hidden="true" className="mx-2">
            ·
          </span>
          <span>{brand.location}</span>
        </p>

        <div className="flex items-center gap-3">
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--glass-border)] text-[var(--text-muted)] hover:border-[var(--accent-cyan)] hover:text-[var(--text-primary)] transition-colors"
          >
            <Github className="h-4 w-4" />
          </a>

          <a
            href={links.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--glass-border)] text-[var(--text-muted)] hover:border-[var(--accent-cyan)] hover:text-[var(--text-primary)] transition-colors"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          <a
            href={`mailto:${links.email}`}
            aria-label="Email"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--glass-border)] text-[var(--text-muted)] hover:border-[var(--accent-amber)] hover:text-[var(--text-primary)] transition-colors"
          >
            <Mail className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={onBackToTop}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg-strong)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-cyan)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
