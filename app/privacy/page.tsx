import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from '@phosphor-icons/react/dist/ssr';
import { DoubleBezel } from '@/components/ui/DoubleBezel';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: "Privacy policy for Pradyumna's personal developer portfolio.",
};

export default function PrivacyPage() {
  return (
    <div className="pt-28 pb-24 px-4 sm:px-8 max-w-4xl mx-auto w-full space-y-8">
      <div className="space-y-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[var(--label-secondary)] hover:text-[var(--label-primary)] transition-colors min-h-[44px]"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-[var(--label-primary)] tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-xs font-mono text-[var(--label-tertiary)]">
          Last Updated: December 2026
        </p>
      </div>

      <DoubleBezel outerRadius="xl" innerClassName="p-6 sm:p-8 space-y-6 text-sm sm:text-base text-[var(--label-secondary)] leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-display font-bold text-[var(--label-primary)]">Overview</h2>
          <p>
            This website is a personal portfolio operated by Pradyumna. It does not use user accounts, tracking cookies, or third-party ad analytics.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="text-lg font-display font-bold text-[var(--label-primary)]">Contact Form Information</h2>
          <p>
            Information submitted via the contact form (name, email, optional subject, and message) is used solely to reply to your inquiry. Depending on deployment configuration, submissions are delivered through Web3Forms, Formspree, or your default email client.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="text-lg font-display font-bold text-[var(--label-primary)]">Self-Hosted Fonts &amp; Static Hosting</h2>
          <p>
            Fonts are bundled locally at build time via Next.js. Static hosting logs are governed by the hosting provider (GitHub Pages).
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="text-lg font-display font-bold text-[var(--label-primary)]">Contact</h2>
          <p className="font-mono text-sm text-[var(--accent)]">pradyumna05@outlook.in</p>
        </section>
      </DoubleBezel>
    </div>
  );
}
