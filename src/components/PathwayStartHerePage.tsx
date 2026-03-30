import { PathwayQuickLinksSection } from "./PathwayQuickLinksSection";
import { PathwaySiteShell } from "./PathwaySiteShell";
import { PathwayStartHereReassuranceSection } from "./PathwayStartHereReassuranceSection";
import { PathwayStartHereTopSection } from "./PathwayStartHereTopSection";
import { PathwayUrgentSupportBanner } from "./PathwayUrgentSupportBanner";

export function PathwayStartHerePage() {
  return (
    <PathwaySiteShell>
      <PathwayUrgentSupportBanner />
      <PathwayStartHereTopSection />
      <PathwayQuickLinksSection />
      <PathwayStartHereReassuranceSection />
    </PathwaySiteShell>
  );
}
