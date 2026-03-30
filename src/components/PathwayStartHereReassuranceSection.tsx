import { ActionButton } from "./PathwayDesignFoundation";
import { PATHWAY_ROUTES } from "../pathwayRoutes";

type PathwayStartHereReassuranceSectionProps = {
  exploreResourcesHref?: string;
};

const sectionStyles = `
  .pathway-reassurance-panel {
    padding: clamp(1.5rem, 4vw, 2.5rem);
    border-radius: var(--radius-lg);
    border: 1px solid rgba(170, 191, 213, 0.5);
    background: linear-gradient(
      180deg,
      rgba(239, 246, 253, 0.92) 0%,
      rgba(255, 255, 255, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
  }

  .pathway-reassurance-copy {
    max-width: 56ch;
  }

  .pathway-reassurance-title,
  .pathway-reassurance-body {
    margin: 0;
  }

  .pathway-reassurance-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.9rem;
  }
`;

export function PathwayStartHereReassuranceSection({
  exploreResourcesHref = PATHWAY_ROUTES.resources,
}: PathwayStartHereReassuranceSectionProps) {
  return (
    <section
      className="section-space"
      aria-labelledby="pathway-reassurance-heading"
    >
      <style>{sectionStyles}</style>

      <div className="pathway-reassurance-panel stack-lg">
        <div className="stack-sm pathway-reassurance-copy">
          <h2
            id="pathway-reassurance-heading"
            className="heading-lg pathway-reassurance-title"
          >
            You do not have to have everything figured out.
          </h2>
          <p className="body-md pathway-reassurance-body">
            You do not need a full plan to begin. One step is enough. Pathway
            is here to help you find clarity, understand your options, and move
            forward with support.
          </p>
        </div>

        <div className="pathway-reassurance-actions">
          <ActionButton href={exploreResourcesHref} variant="secondary">
            Explore resources
          </ActionButton>
        </div>
      </div>
    </section>
  );
}
