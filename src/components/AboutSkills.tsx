import { GraduationCap, Code2, UserCheck } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface AboutSkillsProps {
  selectedSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
  onNavigateProjects: () => void;
}

export function AboutSkills({
  selectedSkill,
  onSelectSkill,
  onNavigateProjects,
}: AboutSkillsProps) {
  const { brand, education, skills, config } = portfolioData;

  const handleSkillClick = (skillName: string) => {
    const next = selectedSkill === skillName ? null : skillName;
    onSelectSkill(next);
  };

  return (
    <section id="about" className="relative z-10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-mono tracking-wider text-[var(--accent-cyan)]">
            01. Background & Capabilities
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] text-balance">
            Engineering Fundamentals & Academic Track
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* About Narrative Card */}
          <article className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 text-[var(--text-primary)]">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-primary)]/15 text-[var(--accent-cyan)]">
                  <UserCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-semibold tracking-tight">
                  About Me
                </h3>
              </div>

              <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-[var(--text-muted)]">
                {brand.aboutParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[var(--glass-border)] grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs text-[var(--text-muted)]">Focus Area</p>
                <p className="mt-1 font-semibold text-[var(--text-primary)]">
                  Full-Stack Web Dev
                </p>
              </div>
              <div>
                <p className="text-xs text-[var(--text-muted)]">B.Sc. Score</p>
                <p className="mt-1 font-semibold font-mono tabular-nums text-[var(--accent-amber)]">
                  8.08 CGPA
                </p>
              </div>
            </div>
          </article>

          {/* Education Timeline Card */}
          <article className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-3 text-[var(--text-primary)]">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-amber)]/15 text-[var(--accent-amber)]">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-semibold tracking-tight">
                Education Timeline
              </h3>
            </div>

            <ol className="mt-6 space-y-6 divide-y divide-[var(--glass-border)]">
              {education.map((item, index) => {
                const shouldShowScore =
                  item.showScore || config.showSchoolPercentages;
                return (
                  <li
                    key={item.id}
                    className={index > 0 ? 'pt-6' : undefined}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-base sm:text-lg font-semibold text-[var(--text-primary)]">
                        {item.degree}
                      </h4>
                      <span className="text-xs font-mono tabular-nums text-[var(--accent-cyan)]">
                        {item.years}
                      </span>
                    </div>

                    <p className="mt-1.5 text-sm font-medium text-[var(--text-primary)]/90">
                      {item.institution}
                    </p>

                    <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-[var(--text-muted)]">
                      <span>{item.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.affiliation}</span>
                      {shouldShowScore && item.scoreValue && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums font-semibold text-[var(--accent-amber)]">
                            {item.scoreLabel}: {item.scoreValue}
                          </span>
                        </>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </article>

          {/* Technical Skills Card */}
          <article
            id="skills"
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-12 scroll-mt-24"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-[var(--text-primary)]">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-primary)]/15 text-[var(--accent-cyan)]">
                  <Code2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">
                    Technical Skills
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                    Select any technology to filter matching projects below
                  </p>
                </div>
              </div>

              {selectedSkill && (
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onNavigateProjects}
                    className="text-xs font-medium text-[var(--accent-cyan)] hover:underline cursor-pointer"
                  >
                    Jump to filtered projects ({selectedSkill})
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectSkill(null)}
                    className="rounded-lg border border-[var(--glass-border)] px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                  >
                    Clear filter
                  </button>
                </div>
              )}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {skills.map((group) => (
                <div
                  key={group.id}
                  className="pt-4 border-t border-[var(--glass-border)]"
                >
                  <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                    {group.category}
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((skillName) => {
                      const isSelected = selectedSkill === skillName;
                      return (
                        <button
                          key={skillName}
                          type="button"
                          onClick={() => handleSkillClick(skillName)}
                          aria-pressed={isSelected}
                          className={`rounded-lg px-3 py-1.5 text-xs font-mono transition-colors cursor-pointer whitespace-nowrap ${
                            isSelected
                              ? 'bg-[var(--accent-primary)] text-white border border-transparent'
                              : 'border border-[var(--glass-border)] bg-[var(--glass-bg-strong)] text-[var(--text-primary)] hover:border-[var(--accent-cyan)]'
                          }`}
                        >
                          {skillName}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
