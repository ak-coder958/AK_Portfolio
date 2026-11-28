import type {
  BlogPost,
  ProjectCategory,
  ProjectItem,
  ThemeMode,
} from '../data/portfolioData';

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: ContactFormErrors;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(
  values: ContactFormValues,
): ContactValidationResult {
  const errors: ContactFormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (!trimmedName) {
    errors.name = 'Please enter your name.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!trimmedMessage) {
    errors.message = 'Please enter a short message.';
  } else if (trimmedMessage.length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function filterProjects(
  projects: ProjectItem[],
  category: 'All' | ProjectCategory,
  selectedSkill: string | null,
): ProjectItem[] {
  return projects.filter((project) => {
    const matchesCategory =
      category === 'All' || project.category === category;
    if (!matchesCategory) return false;
    if (!selectedSkill) return true;
    const target = selectedSkill.toLowerCase();
    return project.stack.some((tech) => {
      const normalized = tech.toLowerCase();
      return normalized === target || normalized.includes(target);
    });
  });
}

export function filterBlogPosts(
  posts: BlogPost[],
  category: 'All' | BlogPost['category'],
): BlogPost[] {
  if (category === 'All') return posts;
  return posts.filter((post) => post.category === category);
}

export function getBlogPostBySlug(
  posts: BlogPost[],
  slug: string | null,
): BlogPost | null {
  if (!slug) return null;
  return posts.find((post) => post.slug === slug) ?? null;
}

export function resolveInitialTheme(
  storedTheme: string | null,
  _systemPrefersDark: boolean,
): ThemeMode {
  if (storedTheme === 'light' || storedTheme === 'dark') {
    return storedTheme;
  }
  return 'dark';
}

export function computeScrollProgress(
  scrollY: number,
  viewportHeight: number,
): number {
  if (viewportHeight <= 0) return 0;
  const raw = scrollY / (viewportHeight * 2.2);
  return Math.max(0, Math.min(1, raw));
}
