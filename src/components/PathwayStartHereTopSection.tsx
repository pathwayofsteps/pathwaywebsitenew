import { Badge } from "./PathwayDesignFoundation";

const supportAreas = [
  "Housing",
  "Mental Health",
  "Education",
  "Career Pathways",
  "Life Transitions",
];

const sectionStyles = `
  .pathway-start-here-layout {
    display: grid;
    gap: clamp(1.5rem, 4vw, 3rem);
    grid-template-columns: minmax(0, 1.15fr) minmax(18rem, 0.85fr);
    align-items: center;
  }

  .pathway-start-here-copy {
    max-width: 60ch;
  }

  .pathway-start-here-title {
    margin: 0;
  }

  .pathway-start-here-body {
    margin: 0;
    max-width: 58ch;
  }

  .pathway-start-here-side {
    display: grid;
    gap: var(--space-5);
  }

  .pathway-start-here-supports {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
  }

  .pathway-start-here-support {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 2.3rem;
    padding: 0.45rem 0.9rem;
    border-radius: var(--radius-pill);
    border: 1px solid rgba(170, 191, 213, 0.5);
    background: rgba(235, 242, 250, 0.84);
    color: var(--color-primary-hover);
    font-size: 0.92rem;
    font-weight: 700;
    line-height: 1.2;
  }

  .pathway-start-here-note {
    padding: 1.1rem 1.2rem;
    border-radius: var(--radius-md);
    border: 1px solid rgba(170, 191, 213, 0.48);
    background: rgba(220, 234, 251, 0.42);
  }

  .pathway-start-here-note-text {
    margin: 0;
    color: var(--color-heading);
    font-size: 1.05rem;
    font-weight: 700;
    line-height: 1.5;
  }

  @media (max-width: 820px) {
    .pathway-start-here-layout {
      grid-template-columns: 1fr;
    }
  }
`;

export function PathwayStartHereTopSection() {
  return (
    <section
      className="section-space"
      aria-labelledby="pathway-start-here-heading"
    >
      <style>{sectionStyles}</style>

      <div className="section-panel hero-panel">
        <div className="pathway-start-here-layout">
          <div className="stack-md pathway-start-here-copy">
            <Badge>Start here</Badge>
            <h1
              id="pathway-start-here-heading"
              className="heading-display pathway-start-here-title"
            >
              We’ll help you find your next step.
            </h1>
            <p className="body-lg pathway-start-here-body">
              Pathway connects people to support for housing, mental health,
              education, career pathways, and life transitions. You do not need
              to have everything figured out before you begin.
            </p>
          </div>

          <div className="pathway-start-here-side">
            <div className="pathway-start-here-supports" aria-label="Support areas">
              {supportAreas.map((area) => (
                <span key={area} className="pathway-start-here-support">
                  {area}
                </span>
              ))}
            </div>

            <div className="pathway-start-here-note">
              <p className="pathway-start-here-note-text">
                You do not need to have everything figured out to begin.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
