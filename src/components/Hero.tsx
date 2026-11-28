import { ArrowDownRight, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface HeroProps {
  onNavigateSection: (sectionId: string) => void;
}

export function Hero({ onNavigateSection }: HeroProps) {
  const { brand, links } = portfolioData;

  return (
    <section
      id="hero"
      className="relative z-10 flex min-h-[calc(100svh-4rem)] items-center py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="glass-card rounded-3xl p-7 sm:p-10">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[var(--accent-cyan)]">
              <span>{brand.location}</span>
              <span aria-hidden="true" className="mx-2 text-[var(--text-muted)]">
                ·
              </span>
              <span className="text-[var(--text-muted)]">
                {brand.availability}
              </span>
            </p>

            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-primary)] text-balance leading-[1.08]">
              {brand.fullName}
            </h1>

            <p className="mt-3 text-base sm:text-lg font-medium text-[var(--accent-amber)]">
              {brand.roleTitle}
            </p>

            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[var(--text-muted)]">
              {brand.objective}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('projects');
                }}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('contact');
                }}
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg-strong)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-cyan)] transition-colors whitespace-nowrap shrink-0"
              >
                Contact Me
              </a>
            </div>

            <div className="mt-8 flex items-center gap-3 pt-6 border-t border-[var(--glass-border)]">
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg-strong)] text-[var(--text-primary)] hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)] transition-colors"
              >
                <Github className="h-5 w-5" />
              </a>

              <a
                href={links.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg-strong)] text-[var(--text-primary)] hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)] transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>

              <a
                href={`mailto:${links.email}`}
                aria-label="Send email to Akash K. Sonawane"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg-strong)] text-[var(--text-primary)] hover:border-[var(--accent-amber)] hover:text-[var(--accent-amber)] transition-colors"
              >
                <Mail className="h-5 w-5" />
              </a>

              <span className="ml-2 text-xs font-mono text-[var(--text-muted)]">
                @{links.githubHandle}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
