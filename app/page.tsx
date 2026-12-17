import { HeroSection } from '@/components/sections/HeroSection';
import { SelectedWork } from '@/components/sections/SelectedWork';
import { AboutSection } from '@/components/sections/AboutSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { JourneySection } from '@/components/sections/JourneySection';
import { AchievementsSection } from '@/components/sections/AchievementsSection';
import { CurrentlyBuilding } from '@/components/sections/CurrentlyBuilding';
import { GitHubSection } from '@/components/sections/GitHubSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { CurvedDivider } from '@/components/ui/CurvedDivider';
import { SectionCrossfade, SectionSpine, ParallaxDebugOverlay } from '@/components/parallax';

export default function HomePage() {
  return (
    <>
      {/* Dynamic atmospheric background transitions across sections */}
      <SectionCrossfade />

      {/* Vertical continuous accent thread tracking scroll progress */}
      <SectionSpine />

      {/* Hero focal viewport */}
      <HeroSection />
      <CurvedDivider variant="wave" />

      {/* Sheet 1: Flagship Project Showcase (sticky-stacking enabled via overflow-x: clip) */}
      <div className="relative z-10 rounded-t-[28px] md:rounded-t-[44px] bg-[var(--bg-primary)]/92 border-t border-[var(--separator)] overflow-x-clip">
        <SelectedWork />
      </div>

      {/* Sheet 2: Narrative Bio, Capabilities & Technical Stack */}
      <div className="relative z-10 rounded-t-[28px] md:rounded-t-[44px] bg-[var(--bg-grouped)]/92 border-t border-[var(--separator)] overflow-x-clip">
        <AboutSection />
        <SkillsSection />
      </div>

      {/* Sheet 3: Engineering Timeline, Recognition & Active Builds */}
      <div className="relative z-10 rounded-t-[28px] md:rounded-t-[44px] bg-[var(--bg-primary)]/92 border-t border-[var(--separator)] overflow-x-clip">
        <JourneySection />
        <AchievementsSection />
        <CurrentlyBuilding />
      </div>

      {/* Sheet 4: Open Source Activity & Contact */}
      <div className="relative z-10 rounded-t-[28px] md:rounded-t-[44px] bg-[var(--bg-grouped)]/92 border-t border-[var(--separator)] overflow-x-clip">
        <GitHubSection />
        <CurvedDivider variant="arc" />
        <ContactSection />
      </div>

      {/* Dev-only Parallax inspection HUD (?parallax-debug=true) */}
      <ParallaxDebugOverlay />
    </>
  );
}
