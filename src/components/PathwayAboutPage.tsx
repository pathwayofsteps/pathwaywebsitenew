import { Badge, PathwayLink } from "./PathwayDesignFoundation";
import { PathwaySiteShell } from "./PathwaySiteShell";
import { PATHWAY_ROUTES } from "../pathwayRoutes";

const whatWeDoItems = [
  {
    label: "Connect people to trusted resources",
    detail: "Housing, mental health, education, and career tools in one place.",
    href: PATHWAY_ROUTES.resources,
  },
  {
    label: "Help guide decisions",
    detail: "An interview, an optional assessment, and orientation before you commit.",
    href: PATHWAY_ROUTES.howItWorks,
  },
  {
    label: "Support life transitions",
    detail: "First apartments, bills, jobs, and the move into adulthood.",
    href: PATHWAY_ROUTES.startHere,
  },
  {
    label: "Provide mentorship and ongoing support",
    detail: "Mentors and counselors who stay with you as your needs change.",
    href: `${PATHWAY_ROUTES.howItWorks}#ongoing-support`,
  },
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
    display: grid;
    gap: 0.3rem;
    padding: 1rem 2.4rem 1.05rem 1.1rem;
    position: relative;
    border: 1px solid var(--color-border);
    border-left: 4px solid var(--color-primary);
    background: #ffffff;
    box-shadow: none;
    color: var(--color-heading);
    font-size: 1.0625rem;
    font-weight: 700;
    line-height: 1.45;
    text-decoration: none;
  }

  .pathway-about-item::after {
    content: "→";
    position: absolute;
    top: 50%;
    right: 1rem;
    transform: translateY(-50%);
    color: var(--color-primary);
    font-size: 1.1rem;
  }

  .pathway-about-item:hover,
  .pathway-about-item:focus-visible {
    background: var(--color-primary);
    border-color: var(--color-primary);
    border-left-color: var(--color-accent);
    color: #ffffff;
  }

  .pathway-about-item:hover::after,
  .pathway-about-item:focus-visible::after {
    color: #ffffff;
  }

  .pathway-about-item-detail {
    margin: 0;
    color: var(--color-text-muted);
    font-size: 0.9375rem;
    font-weight: 400;
    line-height: 1.5;
  }

  .pathway-about-item:hover .pathway-about-item-detail,
  .pathway-about-item:focus-visible .pathway-about-item-detail {
    color: rgba(255, 255, 255, 0.85);
  }

  .pathway-about-approach {
    max-width: 60ch;
  }

  .pathway-about-closing {
    padding: clamp(1.5rem, 4vw, 2.25rem);
    border-radius: var(--radius-lg);
    border: 1px solid rgba(213, 218, 222, 0.5);
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.92) 0%,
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
              <div className="pathway-about-list">
                {whatWeDoItems.map((item) => (
                  <PathwayLink
                    key={item.label}
                    className="pathway-about-item"
                    href={item.href}
                  >
                    <span>{item.label}</span>
                    <span className="pathway-about-item-detail">
                      {item.detail}
                    </span>
                  </PathwayLink>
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
