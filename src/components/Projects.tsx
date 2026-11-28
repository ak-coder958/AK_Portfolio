import { useEffect, useState } from 'react';
import { Eye, FolderGit2, Layers, X } from 'lucide-react';
import type { ProjectCategory, ProjectItem } from '../data/portfolioData';
import { portfolioData } from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioLogic';
import { TiltGlassCard } from './TiltGlassCard';

interface ProjectsProps {
  reducedMotion: boolean;
  selectedSkill: string | null;
  onClearSkill: () => void;
}

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Full-Stack',
  'Frontend / 3D',
];

function resolveAssetUrl(assetPath: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = assetPath.replace(/^\.?\//, '');
  return `${normalizedBase}${cleanPath}`;
}

export function Projects({
  reducedMotion,
  selectedSkill,
  onClearSkill,
}: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>(
    'All',
  );
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(
    null,
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects = filterProjects(
    portfolioData.projects,
    activeCategory,
    selectedSkill,
  );

  useEffect(() => {
    if (!previewProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPreviewProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewProject]);

  return (
    <section id="projects" className="relative z-10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div>
            <p className="text-xs font-mono tracking-wider text-[var(--accent-cyan)]">
              02. Selected Work
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] text-balance">
              Featured Engineering Projects
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {selectedSkill && (
              <button
                type="button"
                onClick={onClearSkill}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-cyan)]/40 bg-[var(--accent-primary)]/15 px-3 py-1.5 text-xs font-mono text-[var(--accent-cyan)] hover:bg-[var(--accent-primary)]/25 transition-colors cursor-pointer"
              >
                <span>Skill: {selectedSkill}</span>
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}

            <div
              role="tablist"
              aria-label="Project categories"
              className="inline-flex items-center gap-1 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-1"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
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
        </div>

        {visibleProjects.length === 0 ? (
          <div className="glass-card rounded-3xl p-10 text-center">
            <p className="text-base font-medium text-[var(--text-primary)]">
              No projects match both "{activeCategory}" and "{selectedSkill}".
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                onClearSkill();
              }}
              className="mt-4 inline-flex items-center rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors cursor-pointer"
            >
              Reset Project Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => {
              const imageFailed = Boolean(failedImages[project.id]);
              return (
                <TiltGlassCard
                  key={project.id}
                  reducedMotion={reducedMotion}
                  className="flex flex-col"
                >
                  <div className="flex h-full flex-col">
                    {/* Preview Image */}
                    <div className="relative aspect-video w-full overflow-hidden border-b border-[var(--glass-border)] bg-[var(--bg-secondary)]">
                      {imageFailed ? (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-blue-950/80 via-slate-900 to-amber-950/60 p-6 text-center">
                          <Layers
                            className="h-8 w-8 text-[var(--accent-cyan)]"
                            aria-hidden="true"
                          />
                          <span className="mt-2 text-sm font-semibold text-white">
                            {project.title}
                          </span>
                        </div>
                      ) : (
                        <img
                          src={resolveAssetUrl(project.image)}
                          alt={`${project.title} preview`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [project.id]: true,
                            }))
                          }
                          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                      )}
                    </div>

                    {/* Card Content */}
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-xs font-mono text-[var(--accent-cyan)]">
                        <span>{project.category}</span>
                        <span
                          aria-hidden="true"
                          className="mx-1.5 text-[var(--text-muted)]"
                        >
                          ·
                        </span>
                        <span className="text-[var(--text-muted)]">
                          {project.subtitle}
                        </span>
                      </p>

                      <h3 className="mt-2 text-xl font-bold tracking-tight text-[var(--text-primary)]">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] flex-1">
                        {project.description}
                      </p>

                      <p className="mt-5 text-xs font-mono text-[var(--text-primary)]/85">
                        {project.stack.join(' · ')}
                      </p>

                      <div className="mt-6 pt-4 border-t border-[var(--glass-border)] flex items-center justify-between gap-3">
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg-strong)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-cyan)] transition-colors whitespace-nowrap shrink-0"
                        >
                          <FolderGit2
                            className="h-4 w-4 text-[var(--accent-cyan)]"
                            aria-hidden="true"
                          />
                          <span>GitHub Repo</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => setPreviewProject(project)}
                          className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Eye className="h-4 w-4" aria-hidden="true" />
                          <span>Live Preview</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </TiltGlassCard>
              );
            })}
          </div>
        )}
      </div>

      {/* Project Detail / Live Preview Modal */}
      {previewProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setPreviewProject(null)}
        >
          <div
            className="glass-card-strong relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-[var(--accent-cyan)]">
                  {previewProject.category} · {previewProject.subtitle}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text-primary)]"
                >
                  {previewProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setPreviewProject(null)}
                aria-label="Close project preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--glass-border)] text-[var(--text-primary)] hover:border-[var(--accent-cyan)] transition-colors cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {!failedImages[previewProject.id] && (
              <div className="mt-5 aspect-video overflow-hidden rounded-2xl border border-[var(--glass-border)]">
                <img
                  src={resolveAssetUrl(previewProject.image)}
                  alt={`${previewProject.title} architecture preview`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[var(--text-muted)]">
              {previewProject.architectureSummary}
            </p>

            <div className="mt-6">
              <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                Key Implementation Highlights
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm text-[var(--text-muted)] list-disc pl-5">
                {previewProject.highlights.map((highlight, idx) => (
                  <li key={idx}>{highlight}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-[var(--glass-border)] flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs font-mono text-[var(--accent-amber)]">
                {previewProject.stack.join(' · ')}
              </p>

              <div className="flex items-center gap-3">
                <a
                  href={previewProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-700 transition-colors"
                >
                  <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                  <span>Open Repository</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
