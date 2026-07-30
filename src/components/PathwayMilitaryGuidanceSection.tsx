import { ActionButton, Badge } from "./PathwayDesignFoundation";

type MilitaryResource = {
  title: string;
  description: string;
  href: string;
};

type MilitaryGroup = {
  title: string;
  featured?: boolean;
  resources: MilitaryResource[];
};

const militaryGroups: MilitaryGroup[] = [
  {
    title: "Start Here",
    featured: true,
    resources: [
      {
        title: "Joining the Military",
        description:
          "Official government guide to requirements, branches, and how enlisting works.",
        href: "https://www.usa.gov/military-requirements",
      },
      {
        title: "ASVAB",
        description:
          "Learn about the entrance exam and career placement process.",
        href: "https://www.officialasvab.com/",
      },
    ],
  },
  {
    title: "Explore Branches",
    resources: [
      {
        title: "Army",
        description:
          "Explore career paths, training, and service opportunities.",
        href: "https://www.goarmy.com/",
      },
      {
        title: "Navy",
        description:
          "Learn about technical and maritime careers.",
        href: "https://www.navy.com/",
      },
      {
        title: "Air Force",
        description:
          "Explore careers in aviation and technology.",
        href: "https://www.airforce.com/",
      },
      {
        title: "Marine Corps",
        description:
          "Learn about service, discipline, and leadership opportunities.",
        href: "https://www.marines.com/",
      },
      {
        title: "Coast Guard",
        description:
          "Explore maritime safety and security roles.",
        href: "https://www.gocoastguard.com/",
      },
      {
        title: "Space Force",
        description:
          "Learn about careers in space and advanced technology.",
        href: "https://www.spaceforce.com/",
      },
    ],
  },
  {
    title: "Additional Paths",
    resources: [
      {
        title: "National Guard",
        description:
          "Serve part-time while maintaining a civilian career.",
        href: "https://www.nationalguard.com/",
      },
      {
        title: "Navy Reserve",
        description:
          "Explore part-time service options.",
        href: "https://www.navy.com/joining/ways-to-join/reserve",
      },
      {
        title: "ROTC Programs",
        description:
          "Train to become an officer while in college.",
        href: "https://www.military.com/rotc",
      },
    ],
  },
];

const sectionStyles = `
  .pathway-military-groups {
    display: grid;
    gap: var(--space-5);
  }

  .pathway-military-group {
    display: grid;
    gap: var(--space-5);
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

  .pathway-military-group-featured {
    border-color: rgba(154, 165, 173, 0.58);
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.98) 0%,
      rgba(255, 255, 255, 0.99) 100%
    );
    box-shadow: 0 22px 42px rgba(0, 113, 188, 0.1);
  }

  .pathway-military-group-head {
    display: grid;
    gap: var(--space-3);
  }

  .pathway-military-group-title,
  .pathway-military-group-note,
  .pathway-military-resource-title,
  .pathway-military-resource-description {
    margin: 0;
  }

  .pathway-military-group-note {
    color: var(--color-primary-hover);
    font-size: 0.95rem;
    font-weight: 700;
    line-height: 1.5;
  }

  .pathway-military-featured-list {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .pathway-military-grid {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.95fr);
  }

  .pathway-military-resource-list {
    display: grid;
    gap: 1rem;
  }

  .pathway-military-branch-grid {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .pathway-military-resource-card {
    display: grid;
    gap: var(--space-4);
    padding: 1rem;
    border-radius: calc(var(--radius-md) - 6px);
    border: 1px solid rgba(213, 218, 222, 0.44);
    background: rgba(255, 255, 255, 0.94);
  }

  .pathway-military-resource-copy {
    display: grid;
    gap: 0.45rem;
  }

  .pathway-military-resource-description {
    min-height: 3.2rem;
  }

  .pathway-military-resource-action .btn {
    width: 100%;
  }

  @media (max-width: 980px) {
    .pathway-military-featured-list,
    .pathway-military-grid,
    .pathway-military-branch-grid {
      grid-template-columns: 1fr;
    }
  }
`;

export function PathwayMilitaryGuidanceSection() {
  const [startHereGroup, branchesGroup, additionalPathsGroup] = militaryGroups;

  return (
    <section
      id="military-guidance"
      className="section-space"
      aria-labelledby="pathway-military-guidance-title"
    >
      <style>{sectionStyles}</style>

      <div className="section-panel stack-lg">
        <div className="stack-sm max-readable">
          <Badge>Military resources</Badge>
          <h2 id="pathway-military-guidance-title" className="heading-lg">
            Military Guidance
          </h2>
          <p className="body-md">
            Explore military pathways, career options, and education benefits.
          </p>
        </div>

        <div className="pathway-military-groups">
          <section className="pathway-military-group pathway-military-group-featured">
            <div className="pathway-military-group-head">
              <h3 className="heading-md pathway-military-group-title">
                {startHereGroup.title}
              </h3>
              <p className="pathway-military-group-note">
                Start here for a neutral overview before comparing options.
              </p>
            </div>

            <div className="pathway-military-featured-list">
              {startHereGroup.resources.map((resource) => (
                <article
                  key={resource.title}
                  className="pathway-military-resource-card"
                >
                  <div className="pathway-military-resource-copy">
                    <h4 className="heading-md pathway-military-resource-title">
                      {resource.title}
                    </h4>
                    <p className="body-sm pathway-military-resource-description">
                      {resource.description}
                    </p>
                  </div>

                  <div className="pathway-military-resource-action">
                    <ActionButton
                      href={resource.href}
                      rel="noreferrer"
                      target="_blank"
                    >
                      Open resource
                    </ActionButton>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <div className="pathway-military-grid">
            <section className="pathway-military-group">
              <div className="pathway-military-group-head">
                <h3 className="heading-md pathway-military-group-title">
                  {branchesGroup.title}
                </h3>
              </div>

              <div className="pathway-military-branch-grid">
                {branchesGroup.resources.map((resource) => (
                  <article
                    key={resource.title}
                    className="pathway-military-resource-card"
                  >
                    <div className="pathway-military-resource-copy">
                      <h4 className="heading-md pathway-military-resource-title">
                        {resource.title}
                      </h4>
                      <p className="body-sm pathway-military-resource-description">
                        {resource.description}
                      </p>
                    </div>

                    <div className="pathway-military-resource-action">
                      <ActionButton
                        href={resource.href}
                        rel="noreferrer"
                        target="_blank"
                        variant="secondary"
                      >
                        View details
                      </ActionButton>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="pathway-military-group">
              <div className="pathway-military-group-head">
                <h3 className="heading-md pathway-military-group-title">
                  {additionalPathsGroup.title}
                </h3>
              </div>

              <div className="pathway-military-resource-list">
                {additionalPathsGroup.resources.map((resource) => (
                  <article
                    key={resource.title}
                    className="pathway-military-resource-card"
                  >
                    <div className="pathway-military-resource-copy">
                      <h4 className="heading-md pathway-military-resource-title">
                        {resource.title}
                      </h4>
                      <p className="body-sm pathway-military-resource-description">
                        {resource.description}
                      </p>
                    </div>

                    <div className="pathway-military-resource-action">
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
      </div>
    </section>
  );
}
