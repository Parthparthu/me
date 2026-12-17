import Link from 'next/link';
import { EnvelopeSimple } from '@phosphor-icons/react/dist/ssr';
import { Github, Linkedin, Instagram } from '@/components/icons/SocialIcons';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--separator)] bg-[var(--bg-grouped)]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-14 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-2 max-w-md">
            <div className="inline-flex items-center gap-2 font-display font-bold text-lg tracking-tight text-[var(--label-primary)]" translate="no">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-vivid)]" aria-hidden="true" />
              <span>Pradyumna</span>
            </div>
            <p className="text-sm text-[var(--label-secondary)] leading-relaxed">
              B.Tech CSE (AI/ML) student at GL Bajaj ITM. Building offline-first PWAs, financial data tools, and interactive web systems.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <Link href="/projects" className="text-[var(--label-secondary)] hover:text-[var(--label-primary)] transition-colors py-2 min-h-[44px] inline-flex items-center">
              Projects
            </Link>
            <Link href="/resume" className="text-[var(--label-secondary)] hover:text-[var(--label-primary)] transition-colors py-2 min-h-[44px] inline-flex items-center">
              Resume
            </Link>
            <Link href="/demos" className="text-[var(--label-secondary)] hover:text-[var(--label-primary)] transition-colors py-2 min-h-[44px] inline-flex items-center">
              Demos
            </Link>
            <Link href="/privacy" className="text-[var(--label-secondary)] hover:text-[var(--label-primary)] transition-colors py-2 min-h-[44px] inline-flex items-center">
              Privacy
            </Link>
            <Link href="/terms" className="text-[var(--label-secondary)] hover:text-[var(--label-primary)] transition-colors py-2 min-h-[44px] inline-flex items-center">
              Terms
            </Link>
          </nav>
        </div>

        <div className="pt-6 border-t border-[var(--separator)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs font-mono text-[var(--label-tertiary)]">
            &copy; {year} Pradyumna. Built with Next.js and TypeScript.
          </p>

          <nav aria-label="Social links" className="flex items-center gap-1">
            {[
              { href: 'https://github.com/Parthparthu', Icon: Github, label: 'GitHub' },
              { href: 'https://www.linkedin.com/in/pradyumna05', Icon: Linkedin, label: 'LinkedIn' },
              { href: 'https://www.instagram.com/pradyumna_in_/', Icon: Instagram, label: 'Instagram' },
              { href: 'mailto:pradyumna05@outlook.in', Icon: EnvelopeSimple, label: 'Email' },
            ].map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                aria-label={label}
                className="w-11 h-11 rounded-full inline-flex items-center justify-center text-[var(--label-tertiary)] hover:text-[var(--label-primary)] hover:bg-[var(--bg-hover)] transition-colors"
              >
                <Icon size={17} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
