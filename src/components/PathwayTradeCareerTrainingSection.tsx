import { ActionButton, Badge } from "./PathwayDesignFoundation";

type TrainingResource = {
  title: string;
  description: string;
  href: string;
};

type TrainingGroup = {
  title: string;
  featured?: boolean;
  resources: TrainingResource[];
};

const trainingGroups: TrainingGroup[] = [
  {
    title: "Start Here",
    resources: [
      {
        title: "CareerOneStop",
        description:
          "Find training programs, certifications, and career tools.",
        href: "https://www.careeronestop.org/",
      },
      {
        title: "My Next Move",
        description:
          "Explore careers and the training needed to get started.",
        href: "https://www.mynextmove.org/",
      },
    ],
  },
  {
    title: "Earn While You Learn",
    featured: true,
    resources: [
      {
        title: "Apprenticeship.gov",
        description:
          "Find paid apprenticeships and gain real-world experience.",
        href: "https://www.apprenticeship.gov/",
      },
    ],
  },
  {
    title: "Trade Schools",
    resources: [
      {
        title: "Trade-Schools.net",
        description:
          "Search trade programs by career and location.",
        href: "https://www.trade-schools.net/",
      },
      {
        title: "Universal Technical Institute",
        description:
          "Explore technical training programs for skilled careers.",
        href: "https://www.uti.edu/",
      },
      {
        title: "Lincoln Tech",
        description:
          "Find career-focused training in the skilled trades.",
        href: "https://www.lincolntech.edu/",
      },
      {
        title: "UEI College",
        description:
          "Explore short-term programs designed for job entry.",
        href: "https://www.uei.edu/",
      },
    ],
  },
];

const sectionStyles = `
  .pathway-training-layout {
    display: grid;
    gap: var(--space-5);
  }

  .pathway-training-top {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  }

  .pathway-training-group {
    display: grid;
    align-content: start;
    gap: var(--space-5);
    padding: var(--space-6);
    border-radius: var(--radius-md);
    border: 1px solid rgba(215, 227, 239, 0.95);
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.99) 0%,
      rgba(240, 246, 252, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
  }

  .pathway-training-group-featured {
    border-color: rgba(117, 156, 198, 0.58);
    background: linear-gradient(
      180deg,
      rgba(236, 244, 252, 0.99) 0%,
      rgba(255, 255, 255, 0.99) 100%
    );
    box-shadow: 0 22px 42px rgba(31, 102, 191, 0.1);
  }

  .pathway-training-group-head {
    display: grid;
    gap: var(--space-3);
  }

  .pathway-training-group-title,
  .pathway-training-resource-title,
  .pathway-training-resource-description,
  .pathway-training-featured-note {
    margin: 0;
  }

  .pathway-training-featured-note {
    color: var(--color-primary-hover);
    font-size: 0.95rem;
    font-weight: 700;
    line-height: 1.5;
  }

  .pathway-training-resource-list {
    display: grid;
    gap: 1rem;
  }

  .pathway-training-resource-card {
    display: grid;
    gap: var(--space-4);
    padding: 1rem;
    border-radius: calc(var(--radius-md) - 6px);
    border: 1px solid rgba(170, 191, 213, 0.44);
    background: rgba(255, 255, 255, 0.94);
  }

  .pathway-training-resource-copy {
    display: grid;
    gap: 0.45rem;
  }

  .pathway-training-resource-description {
    min-height: 3.2rem;
  }

  .pathway-training-resource-action .btn {
    width: 100%;
  }

  @media (max-width: 980px) {
    .pathway-training-top {
      grid-template-columns: 1fr;
    }
  }
`;

export function PathwayTradeCareerTrainingSection() {
  const [startHereGroup, featuredGroup, tradeSchoolsGroup] = trainingGroups;

  return (
    <section
      id="trade-career-training"
      className="section-space"
      aria-labelledby="pathway-trade-career-training-title"
    >
      <style>{sectionStyles}</style>

      <div className="section-panel stack-lg">
        <div className="stack-sm max-readable">
          <Badge>Career training resources</Badge>
          <h2
            id="pathway-trade-career-training-title"
            className="heading-lg"
          >
            Trade School &amp; Career Training
          </h2>
          <p className="body-md">
            Explore hands-on training programs, apprenticeships, and
            career-focused education.
          </p>
        </div>

        <div className="pathway-training-layout">
          <div className="pathway-training-top">
            <section className="pathway-training-group">
              <div className="pathway-training-group-head">
                <h3 className="heading-md pathway-training-group-title">
                  {startHereGroup.title}
                </h3>
              </div>

              <div className="pathway-training-resource-list">
                {startHereGroup.resources.map((resource) => (
                  <article
                    key={resource.title}
                    className="pathway-training-resource-card"
                  >
                    <div className="pathway-training-resource-copy">
                      <h4 className="heading-md pathway-training-resource-title">
                        {resource.title}
                      </h4>
                      <p className="body-sm pathway-training-resource-description">
                        {resource.description}
                      </p>
                    </div>

                    <div className="pathway-training-resource-action">
                      <ActionButton
                        href={resource.href}
                        rel="noreferrer"
                        target="_blank"
                        variant="secondary"
                      >
                        Open resource
                      </ActionButton>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="pathway-training-group pathway-training-group-featured">
              <div className="pathway-training-group-head">
                <h3 className="heading-md pathway-training-group-title">
                  {featuredGroup.title}
                </h3>
                <p className="pathway-training-featured-note">
                  A strong option if you want hands-on training with a paycheck.
                </p>
              </div>

              <div className="pathway-training-resource-list">
                {featuredGroup.resources.map((resource) => (
                  <article
                    key={resource.title}
                    className="pathway-training-resource-card"
                  >
                    <div className="pathway-training-resource-copy">
                      <h4 className="heading-md pathway-training-resource-title">
                        {resource.title}
                      </h4>
                      <p className="body-sm pathway-training-resource-description">
                        {resource.description}
                      </p>
                    </div>

                    <div className="pathway-training-resource-action">
                      <ActionButton
                        href={resource.href}
                        rel="noreferrer"
                        target="_blank"
                      >
                        Explore apprenticeships
                      </ActionButton>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <section className="pathway-training-group">
            <div className="pathway-training-group-head">
              <h3 className="heading-md pathway-training-group-title">
                {tradeSchoolsGroup.title}
              </h3>
            </div>

            <div className="pathway-training-resource-list">
              {tradeSchoolsGroup.resources.map((resource) => (
                <article
                  key={resource.title}
                  className="pathway-training-resource-card"
                >
                  <div className="pathway-training-resource-copy">
                    <h4 className="heading-md pathway-training-resource-title">
                      {resource.title}
                    </h4>
                    <p className="body-sm pathway-training-resource-description">
                      {resource.description}
                    </p>
                  </div>

                  <div className="pathway-training-resource-action">
                    <ActionButton
                      href={resource.href}
                      rel="noreferrer"
                      target="_blank"
                      variant="secondary"
                    >
                      Open resource
                    </ActionButton>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
