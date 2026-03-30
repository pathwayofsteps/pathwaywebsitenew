import { ActionButton, Badge } from "./PathwayDesignFoundation";

type HousingResource = {
  title: string;
  description: string;
  href: string;
};

type HousingGroup = {
  title: string;
  resources: HousingResource[];
};

const housingGroups: HousingGroup[] = [
  {
    title: "Immediate Help",
    resources: [
      {
        title: "211",
        description:
          "Find local shelter, rental, food, and emergency support services.",
        href: "https://www.211.org/",
      },
      {
        title: "Salvation Army",
        description:
          "Access emergency shelter and basic support services.",
        href: "https://www.salvationarmyusa.org/",
      },
    ],
  },
  {
    title: "Housing Support",
    resources: [
      {
        title: "Homeless Shelter Directory",
        description:
          "Search shelters and housing support by city or state.",
        href: "https://www.homelessshelterdirectory.org/",
      },
      {
        title: "Catholic Charities USA",
        description:
          "Connect with local housing and emergency support programs.",
        href: "https://www.catholiccharitiesusa.org/",
      },
    ],
  },
  {
    title: "Long-Term Stability",
    resources: [
      {
        title: "HUD",
        description:
          "Explore federal housing programs and assistance options.",
        href: "https://www.hud.gov/",
      },
      {
        title: "Volunteers of America",
        description:
          "Find supportive housing and long-term assistance programs.",
        href: "https://www.voa.org/",
      },
    ],
  },
];

const sectionStyles = `
  .pathway-housing-groups {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .pathway-housing-group {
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

  .pathway-housing-group-title {
    margin: 0;
  }

  .pathway-housing-resource-list {
    display: grid;
    gap: 1rem;
  }

  .pathway-housing-resource-card {
    display: grid;
    gap: var(--space-4);
    padding: 1rem;
    border-radius: calc(var(--radius-md) - 6px);
    border: 1px solid rgba(170, 191, 213, 0.44);
    background: rgba(255, 255, 255, 0.94);
  }

  .pathway-housing-resource-copy {
    display: grid;
    gap: 0.45rem;
  }

  .pathway-housing-resource-title,
  .pathway-housing-resource-description {
    margin: 0;
  }

  .pathway-housing-resource-description {
    min-height: 3.4rem;
  }

  .pathway-housing-resource-action .btn {
    width: 100%;
  }

  @media (max-width: 980px) {
    .pathway-housing-groups {
      grid-template-columns: 1fr;
    }
  }
`;

export function PathwayHousingShelterSection() {
  return (
    <section
      id="housing-and-shelter"
      className="section-space"
      aria-labelledby="pathway-housing-shelter-title"
    >
      <style>{sectionStyles}</style>

      <div className="section-panel stack-lg">
        <div className="stack-sm max-readable">
          <Badge>Housing resources</Badge>
          <h2 id="pathway-housing-shelter-title" className="heading-lg">
            Housing &amp; Shelter
          </h2>
          <p className="body-md">
            Find housing support, shelter resources, rental assistance, and
            tools to help you move toward stability.
          </p>
        </div>

        <div className="pathway-housing-groups">
          {housingGroups.map((group) => (
            <section key={group.title} className="pathway-housing-group">
              <h3 className="heading-md pathway-housing-group-title">
                {group.title}
              </h3>

              <div className="pathway-housing-resource-list">
                {group.resources.map((resource) => (
                  <article
                    key={resource.title}
                    className="pathway-housing-resource-card"
                  >
                    <div className="pathway-housing-resource-copy">
                      <h4 className="heading-md pathway-housing-resource-title">
                        {resource.title}
                      </h4>
                      <p className="body-sm pathway-housing-resource-description">
                        {resource.description}
                      </p>
                    </div>

                    <div className="pathway-housing-resource-action">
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
          ))}
        </div>
      </div>
    </section>
  );
}
