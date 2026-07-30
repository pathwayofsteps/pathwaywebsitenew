import { ActionButton, Badge } from "./PathwayDesignFoundation";
import { PATHWAY_GET_INVOLVED_ROUTES } from "../pathwayRoutes";

type InvolvementOption = {
  title: string;
  description: string;
  buttonLabel: string;
  href: string;
};

const involvementOptions: InvolvementOption[] = [
  {
    title: "Volunteer",
    description:
      "Be part of someone’s journey by offering your time and support.",
    buttonLabel: "Learn About Volunteering",
    href: PATHWAY_GET_INVOLVED_ROUTES.volunteer,
  },
  {
    title: "Partner",
    description:
      "Work with us to expand access to tools, resources, and opportunities.",
    buttonLabel: "Explore Partnership Options",
    href: PATHWAY_GET_INVOLVED_ROUTES.partner,
  },
  {
    title: "Donate",
    description:
      "Help us reach more people and continue building pathways forward.",
    buttonLabel: "Support Pathway",
    href: PATHWAY_GET_INVOLVED_ROUTES.donate,
  },
];

const sectionStyles = `
  .pathway-involved-grid {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .pathway-involved-card {
    display: grid;
    align-content: start;
    gap: var(--space-5);
    min-height: 15rem;
    padding: var(--space-6);
    border-radius: var(--radius-md);
    border: 1px solid rgba(213, 218, 222, 0.95);
    border-top: 4px solid var(--color-primary);
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.99) 0%,
      rgba(255, 255, 255, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
  }

  .pathway-involved-copy {
    display: grid;
    gap: var(--space-3);
  }

  .pathway-involved-title,
  .pathway-involved-description {
    margin: 0;
  }

  .pathway-involved-description {
    max-width: 32ch;
  }

  .pathway-involved-action {
    margin-top: auto;
  }

  .pathway-involved-card .btn {
    width: 100%;
  }

  @media (max-width: 960px) {
    .pathway-involved-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 640px) {
    .pathway-involved-grid {
      grid-template-columns: 1fr;
    }

    .pathway-involved-card {
      min-height: auto;
    }
  }
`;

export function PathwayGetInvolvedSection() {
  return (
    <section
      className="section-space"
      aria-labelledby="pathway-get-involved-title"
    >
      <style>{sectionStyles}</style>

      <div className="section-panel stack-lg">
        <div className="stack-sm max-readable">
          <Badge>Support the mission</Badge>
          <h2 id="pathway-get-involved-title" className="heading-lg">
            Get involved
          </h2>
          <p className="body-md">
            There are many ways to support someone’s next step.
          </p>
        </div>

        <div className="pathway-involved-grid">
          {involvementOptions.map((option) => (
            <article key={option.title} className="pathway-involved-card">
              <div className="pathway-involved-copy">
                <h3 className="heading-md pathway-involved-title">
                  {option.title}
                </h3>
                <p className="body-md pathway-involved-description">
                  {option.description}
                </p>
              </div>

              <div className="pathway-involved-action">
                <ActionButton href={option.href} variant="secondary">
                  {option.buttonLabel}
                </ActionButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
