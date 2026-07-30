import { ActionButton, Badge } from "./PathwayDesignFoundation";
import { PathwaySiteShell } from "./PathwaySiteShell";
import { PATHWAY_RESOURCE_ROUTES, PATHWAY_ROUTES } from "../pathwayRoutes";

type PathwayOption = {
  title: string;
  description: string;
  buttonLabel: string;
  href: string;
};

const pathwayOptions: PathwayOption[] = [
  {
    title: "College Pathway",
    description:
      "Explore college options, scholarships, and education opportunities.",
    buttonLabel: "Explore",
    href: PATHWAY_RESOURCE_ROUTES.college,
  },
  {
    title: "Trade School Pathway",
    description:
      "Discover hands-on training programs and career-focused education.",
    buttonLabel: "Explore",
    href: PATHWAY_RESOURCE_ROUTES.trade,
  },
  {
    title: "Military Pathway",
    description:
      "Learn about structured career paths, education benefits, and service opportunities.",
    buttonLabel: "Learn More",
    href: PATHWAY_RESOURCE_ROUTES.military,
  },
  {
    title: "Life Transition Support",
    description:
      "Get help navigating housing, employment, and your next steps.",
    buttonLabel: "Learn More",
    href: PATHWAY_ROUTES.startHere,
  },
];

const pageStyles = `
  .pathway-programs-intro {
    max-width: 66ch;
  }

  .pathway-programs-title,
  .pathway-programs-body,
  .pathway-programs-card-title,
  .pathway-programs-card-body,
  .pathway-programs-closing-text {
    margin: 0;
  }

  .pathway-programs-grid {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .pathway-programs-card {
    display: grid;
    align-content: start;
    gap: var(--space-5);
    min-height: 15.5rem;
    padding: var(--space-6);
    border-radius: var(--radius-md);
    border: 1px solid rgba(213, 218, 222, 0.95);
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.99) 0%,
      rgba(255, 255, 255, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
  }

  .pathway-programs-card-copy {
    display: grid;
    gap: var(--space-3);
  }

  .pathway-programs-card-body {
    max-width: 32ch;
  }

  .pathway-programs-card-action {
    margin-top: auto;
  }

  .pathway-programs-closing {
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

  .pathway-programs-closing-text {
    max-width: 38ch;
    color: var(--color-heading);
    font-family: var(--font-display);
    font-size: clamp(1.45rem, 2.8vw, 2rem);
    font-weight: 700;
    line-height: 1.2;
  }

  @media (max-width: 820px) {
    .pathway-programs-grid {
      grid-template-columns: 1fr;
    }

    .pathway-programs-card {
      min-height: auto;
    }
  }
`;

export function PathwayProgramsPathwaysPage() {
  return (
    <PathwaySiteShell>
      <style>{pageStyles}</style>

      <section className="section-space">
        <div className="section-panel hero-panel stack-lg">
          <div className="stack-md pathway-programs-intro">
            <Badge>Pathway directions</Badge>
            <h1 className="heading-display pathway-programs-title">
              Programs &amp; Pathways
            </h1>
            <p className="body-lg pathway-programs-body">
              Pathway helps you explore different directions, whether that
              means education, career training, military service, or building
              stability in everyday life.
            </p>
          </div>
        </div>
      </section>

      <section
        className="section-space"
        aria-labelledby="pathway-program-options-title"
      >
        <div className="section-panel stack-lg">
          <div className="stack-sm max-readable">
            <h2 id="pathway-program-options-title" className="heading-lg">
              Main pathways
            </h2>
            <p className="body-md">
              Different people need different kinds of support. These pathways
              are here to help you explore what fits your goals and situation.
            </p>
          </div>

          <div className="pathway-programs-grid">
            {pathwayOptions.map((option) => (
              <article key={option.title} className="pathway-programs-card">
                <div className="pathway-programs-card-copy">
                  <h3 className="heading-md pathway-programs-card-title">
                    {option.title}
                  </h3>
                  <p className="body-md pathway-programs-card-body">
                    {option.description}
                  </p>
                </div>

                <div className="pathway-programs-card-action">
                  <ActionButton href={option.href} variant="secondary">
                    {option.buttonLabel}
                  </ActionButton>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="pathway-programs-closing">
          <p className="pathway-programs-closing-text">
            There is no single right path. We help you find the one that works
            for you.
          </p>
        </div>
      </section>
    </PathwaySiteShell>
  );
}
