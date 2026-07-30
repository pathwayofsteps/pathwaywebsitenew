import { PathwayContactForm } from "./PathwayContactForm";
import { PathwayFeatureRowSection } from "./PathwayFeatureRowSection";
import { PathwayGetInvolvedSection } from "./PathwayGetInvolvedSection";
import { PathwayHeroSection } from "./PathwayHeroSection";
import { PathwayHowItWorksSection } from "./PathwayHowItWorksSection";
import { PathwayLocatorSection } from "./PathwayLocatorSection";
import { PathwayMissionSection } from "./PathwayMissionSection";
import { PathwayQuickLinksSection } from "./PathwayQuickLinksSection";
import { PathwaySiteShell } from "./PathwaySiteShell";

export function PathwayHomePage() {
  return (
    <PathwaySiteShell>
      <PathwayHeroSection />
      <PathwayLocatorSection />
      <PathwayFeatureRowSection />
      <PathwayQuickLinksSection />
      <PathwayHowItWorksSection />
      <PathwayMissionSection />
      <PathwayGetInvolvedSection />
      <PathwayContactForm />
    </PathwaySiteShell>
  );
}
