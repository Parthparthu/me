import { HeroSection } from '@/components/sections/HeroSection';
import { WorkReelSection } from '@/components/sections/WorkReelSection';
import { SelectedWork } from '@/components/sections/SelectedWork';
import { AboutSection } from '@/components/sections/AboutSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { JourneySection } from '@/components/sections/JourneySection';
import { AchievementsSection } from '@/components/sections/AchievementsSection';
import { NowAndGitHubSection } from '@/components/sections/NowAndGitHubSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WorkReelSection />
      <SelectedWork />
      <AboutSection />
      <SkillsSection />
      <JourneySection />
      <AchievementsSection />
      <NowAndGitHubSection />
      <ContactSection />
    </>
  );
}
