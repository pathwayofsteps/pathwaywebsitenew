import { Badge } from "./PathwayDesignFoundation";
import { PathwaySiteShell } from "./PathwaySiteShell";

const whatWeDoItems = [
  "Connect people to trusted resources",
  "Help guide decisions",
  "Support life transitions",
  "Provide mentorship and ongoing support",
];

const pageStyles = `
  .pathway-about-intro {
    max-width: 64ch;
  }

  .pathway-about-title,
  .pathway-about-body,
  .pathway-about-section-title,
  .pathway-about-section-body,
  .pathway-about-item,
  .pathway-about-closing-text {
    margin: 0;
  }

  .pathway-about-split {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: minmax(0, 1fr) minmax(0, 0.95fr);
    align-items: start;
  }

  .pathway-about-copy {
    max-width: 58ch;
  }

  .pathway-about-list {
    display: grid;
    gap: 1rem;
  }

  .pathway-about-item {
    padding: 1rem 1.1rem;
    border-radius: calc(var(--radius-md) - 4px);
    border: 1px solid rgba(170, 191, 213, 0.44);
    background: rgba(255, 255, 255, 0.94);
    box-shadow: 0 14px 28px rgba(16, 45, 74, 0.06);
    color: var(--color-heading);
    font-size: 1rem;
    font-weight: 700;
    line-height: 1.5;
  }

  .pathway-about-approach {
    max-width: 60ch;
  }

  .pathway-about-closing {
    padding: clamp(1.5rem, 4vw, 2.25rem);
    border-radius: var(--radius-lg);
    border: 1px solid rgba(170, 191, 213, 0.5);
    background: linear-gradient(
      180deg,
      rgba(239, 246, 253, 0.92) 0%,
      rgba(255, 255, 255, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
  }

  .pathway-about-closing-text {
    color: var(--color-heading);
    font-family: var(--font-display);
    font-size: clamp(1.45rem, 2.8vw, 2rem);
    font-weight: 700;
    line-height: 1.2;
  }

  @media (max-width: 900px) {
    .pathway-about-split {
      grid-template-columns: 1fr;
    }
  }
`;

export function PathwayAboutPage() {
  return (
    <PathwaySiteShell>
      <style>{pageStyles}</style>

      <section className="section-space">
        <div className="section-panel hero-panel stack-lg">
          <div className="stack-md pathway-about-intro">
            <Badge>About Pathway</Badge>
            <h1 className="heading-display pathway-about-title">
              About Pathway
            </h1>
            <p className="body-lg pathway-about-body">
              Pathway helps people find direction, access resources, and take
              their next step forward.
            </p>
          </div>
        </div>
      </section>

      <section className="section-space" aria-labelledby="pathway-why-exists-title">
        <div className="section-panel stack-lg">
          <div className="pathway-about-split">
            <div className="stack-sm pathway-about-copy">
              <h2 id="pathway-why-exists-title" className="heading-lg pathway-about-section-title">
                Why Pathway exists
              </h2>
              <p className="body-md pathway-about-section-body">
                Many people feel lost or unsure about what to do next. It can
                be hard to know where to start when life feels uncertain.
              </p>
              <p className="body-md pathway-about-section-body">
                Pathway was created to bring clarity, support, and practical
                direction so people can move toward stability, opportunity, and
                independence.
              </p>
            </div>

            <div className="stack-sm">
              <h2 className="heading-lg pathway-about-section-title">
                What we do
              </h2>
              <div className="pathway-about-list" aria-label="What Pathway does">
                {whatWeDoItems.map((item) => (
                  <div key={item} className="pathway-about-item">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space" aria-labelledby="pathway-approach-title">
        <div className="section-panel stack-md">
          <div className="pathway-about-approach stack-sm">
            <h2 id="pathway-approach-title" className="heading-lg pathway-about-section-title">
              Our approach
            </h2>
            <p className="body-md pathway-about-section-body">
              Pathway does not give one answer for everyone. We help people
              explore their options, understand what is available, and find the
              direction that works best for them.
            </p>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="pathway-about-closing">
          <p className="pathway-about-closing-text">
            We help people move forward.
          </p>
        </div>
      </section>
    </PathwaySiteShell>
  );
}
