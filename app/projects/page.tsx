import { Metadata } from 'next';
import ProjectsPageClient from './ProjectsPageClient';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Complete catalog of Pradyumna software engineering projects, case studies, PWAs, and financial tools.',
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen pt-28 pb-24 px-4 sm:px-8">
      <ProjectsPageClient />
    </div>
  );
}
