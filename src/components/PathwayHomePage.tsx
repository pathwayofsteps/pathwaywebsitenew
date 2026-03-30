import { PathwayGetInvolvedSection } from "./PathwayGetInvolvedSection";
import { PathwayHeroSection } from "./PathwayHeroSection";
import { PathwayHowItWorksSection } from "./PathwayHowItWorksSection";
import { PathwayMissionSection } from "./PathwayMissionSection";
import { PathwayQuickLinksSection } from "./PathwayQuickLinksSection";
import { PathwaySiteShell } from "./PathwaySiteShell";

export function PathwayHomePage() {
  return (
    <PathwaySiteShell>
      <PathwayHeroSection />
      <PathwayQuickLinksSection />
      <PathwayHowItWorksSection />
      <PathwayMissionSection />
      <PathwayGetInvolvedSection />
    </PathwaySiteShell>
  );
}
