import { ActionButton, Badge } from "./PathwayDesignFoundation";
import { PathwayContactForm } from "./PathwayContactForm";
import { PathwaySiteShell } from "./PathwaySiteShell";
import { PATHWAY_GET_INVOLVED_ROUTES } from "../pathwayRoutes";

type InvolvementOption = {
  id: string;
  title: string;
  description: string;
  buttonLabel: string;
  href: string;
};

const involvementOptions: InvolvementOption[] = [
  {
    id: "volunteer",
    title: "Volunteer",
    description:
      "Be part of someone’s journey by offering your time, guidance, or support.",
    buttonLabel: "Learn More",
    href: PATHWAY_GET_INVOLVED_ROUTES.volunteer,
  },
  {
    id: "partner",
    title: "Partner",
    description:
      "Work with us to expand access to resources, opportunities, and support systems.",
    buttonLabel: "Learn More",
    href: PATHWAY_GET_INVOLVED_ROUTES.partner,
  },
  {
    id: "donate",
    title: "Donate",
    description:
      "Help us reach more people and continue building pathways forward.",
    buttonLabel: "Support Pathway",
    href: PATHWAY_GET_INVOLVED_ROUTES.donate,
  },
];

const impactAreas = [
  "Housing",
  "Education",
  "Career Opportunities",
  "Stability",
];

const pageStyles = `
  .pathway-involved-page-intro {
    max-width: 62ch;
  }

  .pathway-involved-page-title,
  .pathway-involved-page-body,
  .pathway-involved-page-card-title,
  .pathway-involved-page-card-body,
  .pathway-involved-page-impact-title,
  .pathway-involved-page-impact-body,
  .pathway-involved-page-impact-item,
  .pathway-involved-page-closing-text {
    margin: 0;
  }

  .pathway-involved-page-grid {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .pathway-involved-page-card {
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

  .pathway-involved-page-card-copy {
    display: grid;
    gap: var(--space-3);
  }

  .pathway-involved-page-card-body {
    max-width: 32ch;
  }

  .pathway-involved-page-card-action {
    margin-top: auto;
  }

  .pathway-involved-page-impact {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: minmax(0, 1fr) minmax(0, 0.95fr);
    align-items: start;
  }

  .pathway-involved-page-impact-copy {
    max-width: 58ch;
  }

  .pathway-involved-page-impact-list {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .pathway-involved-page-impact-item {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 5rem;
    padding: 1rem;
    border-radius: calc(var(--radius-md) - 4px);
    border: 1px solid rgba(213, 218, 222, 0.44);
    background: rgba(255, 255, 255, 0.94);
    box-shadow: 0 14px 28px rgba(0, 58, 93, 0.06);
    color: var(--color-heading);
    font-family: var(--font-display);
    font-size: 1.1rem;
    font-weight: 700;
    line-height: 1.2;
    text-align: center;
  }

  .pathway-involved-page-closing {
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

  .pathway-involved-page-closing-text {
    color: var(--color-heading);
    font-family: var(--font-display);
    font-size: clamp(1.45rem, 2.8vw, 2rem);
    font-weight: 700;
    line-height: 1.2;
  }

  @media (max-width: 980px) {
    .pathway-involved-page-grid,
    .pathway-involved-page-impact,
    .pathway-involved-page-impact-list {
      grid-template-columns: 1fr;
    }

    .pathway-involved-page-card {
      min-height: auto;
    }
  }
`;

export function PathwayGetInvolvedPage() {
  return (
    <PathwaySiteShell>
      <style>{pageStyles}</style>

      <section className="section-space">
        <div className="section-panel hero-panel stack-lg">
          <div className="stack-md pathway-involved-page-intro">
            <Badge>Support the mission</Badge>
            <h1 className="heading-display pathway-involved-page-title">
              Get involved
            </h1>
            <p className="body-lg pathway-involved-page-body">
              There are many ways to support someone’s next step.
            </p>
          </div>
        </div>
      </section>

      <section
        className="section-space"
        aria-labelledby="pathway-involvement-options-title"
      >
        <div className="section-panel stack-lg">
          <div className="stack-sm max-readable">
            <h2 id="pathway-involvement-options-title" className="heading-lg">
              Ways to get involved
            </h2>
            <p className="body-md">
              However you choose to help, your support can make it easier for
              someone to move forward.
            </p>
          </div>

          <div className="pathway-involved-page-grid">
            {involvementOptions.map((option) => (
              <article
                key={option.title}
                id={option.id}
                className="pathway-involved-page-card"
              >
                <div className="pathway-involved-page-card-copy">
                  <h3 className="heading-md pathway-involved-page-card-title">
                    {option.title}
                  </h3>
                  <p className="body-md pathway-involved-page-card-body">
                    {option.description}
                  </p>
                </div>

                <div className="pathway-involved-page-card-action">
                  <ActionButton href={option.href} variant="secondary">
                    {option.buttonLabel}
                  </ActionButton>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space" aria-labelledby="pathway-impact-title">
        <div className="section-panel stack-lg">
          <div className="pathway-involved-page-impact">
            <div className="stack-sm pathway-involved-page-impact-copy">
              <h2 id="pathway-impact-title" className="heading-lg pathway-involved-page-impact-title">
                The impact of support
              </h2>
              <p className="body-md pathway-involved-page-impact-body">
                Support helps Pathway connect more people to housing,
                education, career opportunities, and the steady guidance that
                can lead to greater stability.
              </p>
            </div>

            <div
              className="pathway-involved-page-impact-list"
              aria-label="Areas supported by Pathway"
            >
              {impactAreas.map((item) => (
                <div key={item} className="pathway-involved-page-impact-item">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PathwayContactForm
        defaultTopic="Volunteering"
        eyebrow="Get in touch"
        heading="Volunteer, partner, or donate"
        intro="Tell us how you would like to help and we will follow up. Volunteers, community partners, and donors all reach us through this form."
      />

      <section className="section-space">
        <div className="pathway-involved-page-closing">
          <p className="pathway-involved-page-closing-text">
            Every step forward starts with support.
          </p>
        </div>
      </section>
    </PathwaySiteShell>
  );
}
