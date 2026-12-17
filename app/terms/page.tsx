import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from '@phosphor-icons/react/dist/ssr';
import { DoubleBezel } from '@/components/ui/DoubleBezel';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: "Terms and conditions for Pradyumna's personal developer portfolio.",
};

export default function TermsPage() {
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
          Terms and Conditions
        </h1>
        <p className="text-xs font-mono text-[var(--label-tertiary)]">
          Last Updated: December 2026
        </p>
      </div>

      <DoubleBezel outerRadius="xl" innerClassName="p-6 sm:p-8 space-y-6 text-sm sm:text-base text-[var(--label-secondary)] leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-display font-bold text-[var(--label-primary)]">1. Permitted Use</h2>
          <p>
            This website showcases Pradyumna&apos;s software projects, engineering case studies, and credentials for informational and internship/professional inquiry purposes.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="text-lg font-display font-bold text-[var(--label-primary)]">2. Intellectual Property</h2>
          <p>
            Original case study text and design assets belong to Pradyumna. Linked open-source repositories on GitHub remain subject to their respective licenses.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="text-lg font-display font-bold text-[var(--label-primary)]">3. Disclaimer</h2>
          <p>
            External links and live project demonstrations are provided on an &ldquo;as is&rdquo; basis without warranty of continuous availability.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="text-lg font-display font-bold text-[var(--label-primary)]">4. Contact</h2>
          <p className="font-mono text-sm text-[var(--accent)]">pradyumna05@outlook.in</p>
        </section>
      </DoubleBezel>
    </div>
  );
}
