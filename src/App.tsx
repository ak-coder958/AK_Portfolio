import { useCallback, useEffect, useState } from 'react';
import { portfolioData } from './data/portfolioData';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useTheme } from './hooks/useTheme';
import { getBlogPostBySlug } from './utils/portfolioLogic';
import { GlassScene } from './components/Canvas3D/GlassScene';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSkills } from './components/AboutSkills';
import { Projects } from './components/Projects';
import { Blog } from './components/Blog';
import { BlogPostDetail } from './components/BlogPostDetail';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

function parseBlogSlugFromHash(): string | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash;
  if (hash.startsWith('#blog/')) {
    return decodeURIComponent(hash.slice('#blog/'.length)) || null;
  }
  return null;
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const reducedMotion = useReducedMotion();

  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [activeBlogSlug, setActiveBlogSlug] = useState<string | null>(() =>
    parseBlogSlugFromHash(),
  );
  const [resumeOpen, setResumeOpen] = useState(false);

  const activeBlogPost = getBlogPostBySlug(
    portfolioData.blogPosts,
    activeBlogSlug,
  );

  // Sync browser hash changes (Back/Forward buttons)
  useEffect(() => {
    const onHashChange = () => {
      setActiveBlogSlug(parseBlogSlugFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Scroll-spy IntersectionObserver when on main portfolio view
  useEffect(() => {
    if (activeBlogPost) {
      setActiveSection('blog');
      return;
    }

    const sectionIds = ['hero', 'about', 'skills', 'projects', 'blog', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: [0.05, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeBlogPost]);

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      if (activeBlogSlug) {
        setActiveBlogSlug(null);
        window.history.pushState(null, '', `#${sectionId}`);
        window.setTimeout(() => {
          document
            .getElementById(sectionId)
            ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
        }, 40);
      } else {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
      setActiveSection(sectionId);
    },
    [activeBlogSlug, reducedMotion],
  );

  const handleOpenBlogPost = useCallback((slug: string) => {
    setActiveBlogSlug(slug);
    window.history.pushState(null, '', `#blog/${encodeURIComponent(slug)}`);
  }, []);

  const handleCloseBlogPost = useCallback(() => {
    setActiveBlogSlug(null);
    window.history.pushState(null, '', '#blog');
    window.setTimeout(() => {
      document.getElementById('blog')?.scrollIntoView({ behavior: 'auto' });
    }, 30);
  }, []);

  const handleBackToTop = useCallback(() => {
    if (activeBlogSlug) {
      setActiveBlogSlug(null);
      window.history.pushState(null, '', '#hero');
    }
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, [activeBlogSlug, reducedMotion]);

  return (
    <div className="relative min-h-screen flex flex-col">
      <GlassScene theme={theme} reducedMotion={reducedMotion} />

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        activeSection={activeSection}
        onOpenResume={() => setResumeOpen(true)}
        onNavigateSection={handleNavigateSection}
      />

      {activeBlogPost ? (
        <BlogPostDetail
          post={activeBlogPost}
          onBack={handleCloseBlogPost}
          onSelectPost={handleOpenBlogPost}
        />
      ) : (
        <main className="flex-1">
          <Hero onNavigateSection={handleNavigateSection} />
          <AboutSkills
            selectedSkill={selectedSkill}
            onSelectSkill={setSelectedSkill}
            onNavigateProjects={() => handleNavigateSection('projects')}
          />
          <Projects
            reducedMotion={reducedMotion}
            selectedSkill={selectedSkill}
            onClearSkill={() => setSelectedSkill(null)}
          />
          <Blog onSelectPost={handleOpenBlogPost} />
          <Contact />
        </main>
      )}

      <Footer onBackToTop={handleBackToTop} />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
