'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import {
  PaperPlaneTilt,
  EnvelopeSimple,
  CheckCircle,
  WarningCircle,
  CircleNotch,
  CaretRight,
  MapPin,
  Clock,
} from '@phosphor-icons/react';
import { Github, Linkedin, Instagram } from '@/components/icons/SocialIcons';
import { socials } from '@/data/socials';
import { DoubleBezel } from '@/components/ui/DoubleBezel';
import { ActionPill } from '@/components/ui/ActionPill';
import { getAssetPath } from '@/lib/utils';

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '',
  });
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name as keyof typeof fieldErrors]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = () => {
    const errors: { name?: string; email?: string; message?: string } = {};
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName) errors.name = 'Please enter your name.';
    else if (trimmedName.length < 2) errors.name = 'Name must be at least 2 characters.';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail) errors.email = 'Please enter your email address.';
    else if (!emailRegex.test(trimmedEmail)) errors.email = 'Please enter a valid email address.';

    if (!trimmedMessage) errors.message = 'Please enter your message.';
    else if (trimmedMessage.length < 10) errors.message = 'Message must be at least 10 characters.';

    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.honeypot) {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
      return;
    }

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus('error');
      setErrorMessage('Please correct the highlighted fields.');
      if (errors.name) document.getElementById('contact-name')?.focus();
      else if (errors.email) document.getElementById('contact-email')?.focus();
      else if (errors.message) document.getElementById('contact-message')?.focus();
      return;
    }

    setStatus('submitting');
    setErrorMessage('');
    setFieldErrors({});

    const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;
    const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    try {
      if (formspreeId) {
        const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
          method: 'POST',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            subject: formData.subject.trim() || undefined,
            message: formData.message.trim(),
          }),
        });
        if (!res.ok) throw new Error('Unable to deliver via Formspree.');
      } else if (web3FormsKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify({
            access_key: web3FormsKey,
            name: formData.name.trim(),
            email: formData.email.trim(),
            subject: formData.subject.trim() || 'Portfolio Inquiry',
            message: formData.message.trim(),
          }),
        });
        if (!res.ok) throw new Error('Unable to deliver via Web3Forms.');
      } else {
        const mailSubject = encodeURIComponent(
          formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`
        );
        const mailBody = encodeURIComponent(
          `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`
        );
        window.location.href = `mailto:pradyumna05@outlook.in?subject=${mailSubject}&body=${mailBody}`;
      }

      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
      setTimeout(() => setStatus('idle'), 7000);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to send message right now.';
      setStatus('error');
      setErrorMessage(`${msg} Please reach out directly at pradyumna05@outlook.in.`);
    }
  };

  const inputClass =
    'w-full rounded-[10px] bg-[var(--bg-grouped)] border border-[var(--separator-strong)] px-3.5 py-2.5 text-sm text-[var(--label-primary)] placeholder:text-[var(--label-tertiary)] min-h-[44px] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-subtle)] transition-colors';

  return (
    <section
      id="contact"
      aria-label="Contact Pradyumna"
      className="py-24 sm:py-32 px-4 sm:px-8 border-t border-[var(--separator)]"
    >
      <div className="max-w-[1400px] mx-auto w-full">
        {/* Header with Eyebrow #3 of 3 */}
        <div className="max-w-2xl space-y-3 mb-12">
          <span className="inline-block text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
            Contact
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-[-0.03em] text-[var(--label-primary)]">
            Get in Touch
          </h2>
          <p className="text-base text-[var(--label-secondary)] leading-relaxed">
            Open to software engineering internships, web projects, and technical collaborations across Delhi NCR and remote teams.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7">
            <DoubleBezel outerRadius="xl" innerClassName="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-honeypot">Leave blank</label>
                  <input
                    id="contact-honeypot"
                    name="honeypot"
                    type="text"
                    value={formData.honeypot}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono uppercase tracking-wider text-[var(--label-secondary)]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="e.g. Rohan Sharma…"
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      aria-invalid={Boolean(fieldErrors.name)}
                      className={inputClass}
                    />
                    {fieldErrors.name && (
                      <p className="text-xs text-[var(--destructive)]" role="alert">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-[var(--label-secondary)]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      spellCheck={false}
                      placeholder="e.g. rohan@company.com…"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      aria-invalid={Boolean(fieldErrors.email)}
                      className={inputClass}
                    />
                    {fieldErrors.email && (
                      <p className="text-xs text-[var(--destructive)]" role="alert">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-mono uppercase tracking-wider text-[var(--label-secondary)]"
                  >
                    Subject (Optional)
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="e.g. SWE Internship / Project Discussion…"
                    value={formData.subject}
                    onChange={handleChange}
                    autoComplete="off"
                    className={inputClass}
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-wider text-[var(--label-secondary)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Share context about your team, role, or project…"
                    value={formData.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.message)}
                    onKeyDown={(e) => {
                      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                        handleSubmit(e);
                      }
                    }}
                    className={inputClass}
                  />
                  {fieldErrors.message && (
                    <p className="text-xs text-[var(--destructive)]" role="alert">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                <AnimatePresence>
                  {status === 'error' && errorMessage && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      role="alert"
                      aria-live="polite"
                      className="p-3.5 rounded-[12px] bg-red-500/12 border border-red-500/30 text-sm text-[var(--label-primary)] flex items-center gap-2.5"
                    >
                      <WarningCircle size={18} className="text-[var(--destructive)] shrink-0" aria-hidden="true" />
                      <span>{errorMessage}</span>
                    </motion.div>
                  )}

                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      role="status"
                      aria-live="polite"
                      className="p-3.5 rounded-[12px] bg-[var(--success-subtle)] border border-[var(--success-border)] text-sm text-[var(--label-primary)] flex items-center gap-2.5"
                    >
                      <CheckCircle size={18} weight="fill" className="text-[var(--success)] shrink-0" aria-hidden="true" />
                      <span>Message ready. Thank you for reaching out.</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="pt-1">
                  <ActionPill
                    type="submit"
                    disabled={status === 'submitting'}
                    icon={
                      status === 'submitting' ? (
                        <CircleNotch size={15} className="animate-spin" />
                      ) : (
                        <PaperPlaneTilt size={15} weight="bold" />
                      )
                    }
                  >
                    Send Message
                  </ActionPill>
                </div>
              </form>
            </DoubleBezel>
          </div>

          {/* Right: Availability & Direct Channels */}
          <div className="lg:col-span-5 space-y-5">
            <DoubleBezel outerRadius="xl" innerClassName="p-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border border-[var(--accent-border)] bg-[var(--bg-grouped)] shrink-0">
                  <Image
                    src={getAssetPath('/images/pradyumna-avatar.png')}
                    alt="Pradyumna Singh avatar"
                    fill
                    sizes="56px"
                    className="object-cover object-top scale-105"
                  />
                </div>
                <div className="space-y-1 min-w-0">
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--success)]">
                    <span className="w-2 h-2 rounded-full bg-[var(--success)]" aria-hidden="true" />
                    <span>Available for Internships</span>
                  </div>
                  <p className="text-base font-display font-bold text-[var(--label-primary)] leading-snug">
                    Greater Noida, Noida, Delhi NCR &amp; Remote
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[var(--separator)] text-xs font-mono text-[var(--label-secondary)]">
                <div className="flex items-center gap-2">
                  <MapPin size={14} className="text-[var(--accent)]" aria-hidden="true" />
                  <span>India (NCR)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-[var(--accent)]" aria-hidden="true" />
                  <span className="tabular-nums">IST +05:30</span>
                </div>
              </div>
            </DoubleBezel>

            <DoubleBezel outerRadius="xl" innerClassName="divide-y divide-[var(--separator)] overflow-hidden">
              {socials.map((social) => {
                const Icon =
                  social.platform === 'GitHub'
                    ? Github
                    : social.platform === 'LinkedIn'
                    ? Linkedin
                    : social.platform === 'Instagram'
                    ? Instagram
                    : EnvelopeSimple;

                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target={social.platform === 'Email' ? undefined : '_blank'}
                    rel={social.platform === 'Email' ? undefined : 'noopener noreferrer'}
                    className="group flex items-center justify-between gap-4 p-4 sm:p-5 hover:bg-[var(--bg-hover)] transition-colors min-h-[56px]"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-10 h-10 rounded-full bg-[var(--bg-grouped)] border border-[var(--separator)] flex items-center justify-center text-[var(--accent)] shrink-0">
                        <Icon size={17} aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-display font-bold text-[var(--label-primary)] group-hover:text-[var(--accent)] transition-colors">
                          {social.platform}
                        </div>
                        <div className="text-xs font-mono text-[var(--label-tertiary)] truncate">
                          {social.label}
                        </div>
                      </div>
                    </div>
                    <CaretRight
                      size={16}
                      className="text-[var(--label-quaternary)] group-hover:text-[var(--label-primary)] group-hover:translate-x-0.5 transition-transform shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </DoubleBezel>
          </div>
        </div>
      </div>
    </section>
  );
}
