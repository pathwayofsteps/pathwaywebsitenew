import { ActionButton } from "./PathwayDesignFoundation";
import { PATHWAY_ROUTES } from "../pathwayRoutes";

const sectionStyles = `
  .pathway-feature-block {
    display: grid;
    gap: 1.25rem;
    justify-items: center;
    max-width: 62ch;
    margin-inline: auto;
    text-align: center;
    padding-block: clamp(0.5rem, 2vw, 1.5rem);
  }

  .pathway-feature-rule {
    width: 3.5rem;
    height: 4px;
    background: var(--color-accent);
  }

  .pathway-feature-lede {
    margin: 0;
    color: var(--color-text);
    font-family: var(--font-display);
    font-size: 1.15rem;
    font-weight: 700;
    line-height: 1.45;
  }
`;

export function PathwayFeatureRowSection() {
  return (
    <section className="section-space" aria-labelledby="pathway-feature-title">
      <style>{sectionStyles}</style>

      <div className="section-panel">
        <div className="pathway-feature-block">
          <span aria-hidden="true" className="pathway-feature-rule" />

          <h2 id="pathway-feature-title" className="heading-lg">
            People Need Pathways. Pathways Need You.
          </h2>

          <p className="pathway-feature-lede">
            Everyone deserves a clear next step.
          </p>

          <p className="body-md">
            When people can reach housing guidance, education access, and
            career direction at the moment they need it, they move forward.
            Pathway keeps those options in one place — plainly written, free to
            use, and open to anyone. Together we can make the next step feel
            possible instead of overwhelming.
          </p>

          <ActionButton href={PATHWAY_ROUTES.about}>Learn More</ActionButton>
        </div>
      </div>
    </section>
  );
}
