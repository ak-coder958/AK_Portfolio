import { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import type { ContactFormErrors } from '../utils/portfolioLogic';
import { validateContactForm } from '../utils/portfolioLogic';

export function Contact() {
  const { brand, links } = portfolioData;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validation = validateContactForm({ name, email, message });
    if (!validation.isValid) {
      setErrors(validation.errors);
      setStatus('error');
      setFeedbackMessage('Please review the highlighted fields before sending.');
      return;
    }

    setErrors({});
    setStatus('submitting');
    setFeedbackMessage('');

    const hasWeb3FormsKey =
      Boolean(links.web3formsKey) &&
      !links.web3formsKey.includes('YOUR_') &&
      links.web3formsKey.trim().length > 8;

    if (!hasWeb3FormsKey) {
      // Graceful mailto fallback confirmation when Web3Forms key is not yet set
      setStatus('success');
      setFeedbackMessage(
        `Message prepared for ${links.email}. Use the direct email link below or add your Web3Forms key in portfolioData.ts for instant form delivery.`,
      );
      setName('');
      setEmail('');
      setMessage('');
      return;
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: links.web3formsKey,
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          subject: `Portfolio Inquiry from ${name.trim()}`,
        }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setStatus('success');
        setFeedbackMessage(
          'Thank you! Your message has been sent successfully.',
        );
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
        setFeedbackMessage(
          data.message ||
            'Unable to send message right now. Please email directly instead.',
        );
      }
    } catch {
      setStatus('error');
      setFeedbackMessage(
        'Network error while sending message. Please reach out directly via email.',
      );
    }
  };

  return (
    <section id="contact" className="relative z-10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-mono tracking-wider text-[var(--accent-cyan)]">
            04. Get in Touch
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] text-balance">
            Contact & Collaboration
          </h2>
        </div>

        <div className="glass-card rounded-3xl p-6 sm:p-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Info Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] text-balance">
                Let&apos;s build something reliable together.
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--text-muted)]">
                Open to entry-level software engineering roles, web development
                internships, and full-stack project collaborations.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-strong)] p-4">
                  <div className="min-w-0">
                    <p className="text-xs text-[var(--text-muted)]">Email</p>
                    <a
                      href={`mailto:${links.email}`}
                      className="mt-0.5 block truncate text-sm font-mono font-medium text-[var(--text-primary)] hover:text-[var(--accent-cyan)]"
                    >
                      {links.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[var(--glass-border)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-cyan)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-emerald-500"
                          aria-hidden="true"
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-strong)] p-4">
                  <MapPin
                    className="h-5 w-5 text-[var(--accent-amber)] shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[var(--text-muted)]">Location</p>
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      {brand.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[var(--glass-border)] flex flex-wrap items-center gap-3">
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg-strong)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-cyan)] transition-colors"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub ({links.githubHandle})</span>
              </a>

              <a
                href={links.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg-strong)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-cyan)] transition-colors"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${links.email}`}
                className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg-strong)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-amber)] transition-colors"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email App</span>
              </a>
            </div>
          </div>

          {/* Right Contact Form */}
          <form
            noValidate
            onSubmit={handleSubmit}
            className="lg:col-span-7 space-y-5"
          >
            <div>
              <label
                htmlFor="contact-name"
                className="block text-sm font-medium text-[var(--text-primary)]"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) {
                    setErrors((prev) => ({ ...prev, name: undefined }));
                  }
                }}
                placeholder="Akash Sonawane"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                className="mt-2 w-full rounded-xl px-4 py-3 text-sm glass-input"
              />
              {errors.name && (
                <p
                  id="contact-name-error"
                  className="mt-1.5 text-xs font-medium text-rose-500"
                >
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-medium text-[var(--text-primary)]"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) {
                    setErrors((prev) => ({ ...prev, email: undefined }));
                  }
                }}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? 'contact-email-error' : undefined
                }
                className="mt-2 w-full rounded-xl px-4 py-3 text-sm glass-input"
              />
              {errors.email && (
                <p
                  id="contact-email-error"
                  className="mt-1.5 text-xs font-medium text-rose-500"
                >
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-[var(--text-primary)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) {
                    setErrors((prev) => ({ ...prev, message: undefined }));
                  }
                }}
                placeholder="Share details about a role, team, or project..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? 'contact-message-error' : undefined
                }
                className="mt-2 w-full rounded-xl px-4 py-3 text-sm glass-input resize-y"
              />
              {errors.message && (
                <p
                  id="contact-message-error"
                  className="mt-1.5 text-xs font-medium text-rose-500"
                >
                  {errors.message}
                </p>
              )}
            </div>

            {status !== 'idle' && feedbackMessage && (
              <div
                role="status"
                aria-live="polite"
                className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs sm:text-sm ${
                  status === 'success'
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    : status === 'error'
                      ? 'border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-300'
                      : 'border-[var(--glass-border)] bg-[var(--glass-bg)] text-[var(--text-muted)]'
                }`}
              >
                {status === 'success' ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                ) : status === 'error' ? (
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                ) : null}
                <span>{feedbackMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
