import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeScrollProgress,
  filterBlogPosts,
  filterProjects,
  getBlogPostBySlug,
  resolveInitialTheme,
  validateContactForm,
} from './portfolioLogic';
import { portfolioData } from '../data/portfolioData';

test('validateContactForm rejects empty fields with specific messages', () => {
  const result = validateContactForm({ name: '  ', email: '', message: '' });
  assert.equal(result.isValid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.message);
});

test('validateContactForm rejects invalid email and short message', () => {
  const result = validateContactForm({
    name: 'Akash',
    email: 'invalid-email',
    message: 'Hi',
  });
  assert.equal(result.isValid, false);
  assert.equal(result.errors.name, undefined);
  assert.match(result.errors.email ?? '', /valid email/i);
  assert.match(result.errors.message ?? '', /at least 10/i);
});

test('validateContactForm passes valid input', () => {
  const result = validateContactForm({
    name: 'Akash Sonawane',
    email: 'sonawaneakash958@gmail.com',
    message: 'Interested in discussing a software engineering opportunity.',
  });
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('filterProjects filters by category and skill cleanly', () => {
  const fullStack = filterProjects(portfolioData.projects, 'Full-Stack', null);
  assert.equal(fullStack.length, 2);

  const threeJs = filterProjects(portfolioData.projects, 'All', 'Three.js');
  assert.equal(threeJs.length, 1);
  assert.equal(threeJs[0].id, 'glass-portfolio');

  const mysqlProjects = filterProjects(portfolioData.projects, 'All', 'MySQL');
  assert.equal(mysqlProjects.length, 2);
});

test('filterBlogPosts and getBlogPostBySlug return expected articles', () => {
  const allPosts = filterBlogPosts(portfolioData.blogPosts, 'All');
  assert.equal(allPosts.length, 3);

  const backendPosts = filterBlogPosts(portfolioData.blogPosts, 'Backend');
  assert.equal(backendPosts.length, 1);
  assert.equal(backendPosts[0].id, 'relational-booking-travelease');

  const found = getBlogPostBySlug(
    portfolioData.blogPosts,
    'chromatic-glass-dispersion-in-react-three-fiber',
  );
  assert.ok(found);
  assert.equal(found?.category, 'WebGL & UI');

  assert.equal(getBlogPostBySlug(portfolioData.blogPosts, 'missing-slug'), null);
});

test('resolveInitialTheme defaults to dark and respects stored preference', () => {
  assert.equal(resolveInitialTheme(null, false), 'dark');
  assert.equal(resolveInitialTheme('light', true), 'light');
  assert.equal(resolveInitialTheme('dark', false), 'dark');
});

test('computeScrollProgress clamps safely between 0 and 1', () => {
  assert.equal(computeScrollProgress(-50, 900), 0);
  assert.equal(computeScrollProgress(0, 900), 0);
  assert.equal(computeScrollProgress(5000, 900), 1);
  assert.equal(computeScrollProgress(500, 0), 0);
});
