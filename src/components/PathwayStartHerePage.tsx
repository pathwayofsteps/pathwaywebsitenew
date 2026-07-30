import { PathwayContactForm } from "./PathwayContactForm";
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
      <PathwayContactForm
        eyebrow="Start the conversation"
        heading="Tell us where you are"
        intro="This is the first step — the interview comes later. Write as much or as little as you want, and a mentor will get back to you to set up a conversation."
      />
      <PathwayStartHereReassuranceSection />
    </PathwaySiteShell>
  );
}
