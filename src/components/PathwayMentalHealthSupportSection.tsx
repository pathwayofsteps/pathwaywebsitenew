import { ActionButton, Badge } from "./PathwayDesignFoundation";

type SupportResource = {
  title: string;
  description: string;
  href: string;
};

type SupportGroup = {
  title: string;
  featured?: boolean;
  resources: SupportResource[];
};

const supportGroups: SupportGroup[] = [
  {
    title: "Immediate Support",
    featured: true,
    resources: [
      {
        title: "988 Lifeline",
        description:
          "Call or text 988 for immediate, confidential support.",
        href: "https://988lifeline.org/",
      },
      {
        title: "Crisis Text Line",
        description:
          "Text HOME to 741741 to connect with a trained counselor.",
        href: "https://www.crisistextline.org/",
      },
    ],
  },
  {
    title: "Talk to Someone",
    resources: [
      {
        title: "NAMI",
        description:
          "Access support, education, and community resources.",
        href: "https://www.nami.org/",
      },
      {
        title: "SAMHSA",
        description:
          "Find treatment services and mental health programs.",
        href: "https://www.samhsa.gov/",
      },
      {
        title: "Mental Health America",
        description:
          "Explore tools and mental health screenings.",
        href: "https://www.mhanational.org/",
      },
    ],
  },
  {
    title: "Additional Support",
    resources: [
      {
        title: "The Trevor Project",
        description:
          "24/7 crisis support for LGBTQ+ youth.",
        href: "https://www.thetrevorproject.org/",
      },
      {
        title: "Veterans Crisis Line",
        description:
          "Support for veterans, service members, and families.",
        href: "https://www.veteranscrisisline.net/",
      },
    ],
  },
];

const sectionStyles = `
  .pathway-mental-groups {
    display: grid;
    gap: var(--space-5);
  }

  .pathway-mental-group {
    display: grid;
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

  .pathway-mental-group-featured {
    border-color: rgba(117, 156, 198, 0.58);
    background: linear-gradient(
      180deg,
      rgba(237, 245, 253, 0.98) 0%,
      rgba(255, 255, 255, 0.99) 100%
    );
    box-shadow: 0 22px 42px rgba(31, 102, 191, 0.1);
  }

  .pathway-mental-group-head {
    display: grid;
    gap: var(--space-3);
  }

  .pathway-mental-group-title,
  .pathway-mental-resource-title,
  .pathway-mental-resource-description,
  .pathway-mental-group-note {
    margin: 0;
  }

  .pathway-mental-group-note {
    color: var(--color-primary-hover);
    font-size: 0.95rem;
    font-weight: 700;
    line-height: 1.5;
  }

  .pathway-mental-featured-list {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .pathway-mental-grid {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .pathway-mental-resource-list {
    display: grid;
    gap: 1rem;
  }

  .pathway-mental-resource-card {
    display: grid;
    gap: var(--space-4);
    padding: 1rem;
    border-radius: calc(var(--radius-md) - 6px);
    border: 1px solid rgba(170, 191, 213, 0.44);
    background: rgba(255, 255, 255, 0.94);
  }

  .pathway-mental-resource-copy {
    display: grid;
    gap: 0.45rem;
  }

  .pathway-mental-resource-description {
    min-height: 3.2rem;
  }

  .pathway-mental-resource-action .btn {
    width: 100%;
  }

  @media (max-width: 980px) {
    .pathway-mental-featured-list,
    .pathway-mental-grid {
      grid-template-columns: 1fr;
    }
  }
`;

export function PathwayMentalHealthSupportSection() {
  const [immediateSupport, ...otherGroups] = supportGroups;

  return (
    <section
      id="mental-health-support"
      className="section-space"
      aria-labelledby="pathway-mental-health-support-title"
    >
      <style>{sectionStyles}</style>

      <div className="section-panel stack-lg">
        <div className="stack-sm max-readable">
          <Badge>Mental health resources</Badge>
          <h2
            id="pathway-mental-health-support-title"
            className="heading-lg"
          >
            Mental Health &amp; Support
          </h2>
          <p className="body-md">
            Find support for emotional well-being, stress, or crisis
            situations.
          </p>
        </div>

        <div className="pathway-mental-groups">
          <section className="pathway-mental-group pathway-mental-group-featured">
            <div className="pathway-mental-group-head">
              <h3 className="heading-md pathway-mental-group-title">
                {immediateSupport.title}
              </h3>
              <p className="pathway-mental-group-note">
                If you need support right now, start here.
              </p>
            </div>

            <div className="pathway-mental-featured-list">
              {immediateSupport.resources.map((resource) => (
                <article
                  key={resource.title}
                  className="pathway-mental-resource-card"
                >
                  <div className="pathway-mental-resource-copy">
                    <h4 className="heading-md pathway-mental-resource-title">
                      {resource.title}
                    </h4>
                    <p className="body-sm pathway-mental-resource-description">
                      {resource.description}
                    </p>
                  </div>

                  <div className="pathway-mental-resource-action">
                    <ActionButton
                      href={resource.href}
                      rel="noreferrer"
                      target="_blank"
                    >
                      Get support
                    </ActionButton>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <div className="pathway-mental-grid">
            {otherGroups.map((group) => (
              <section key={group.title} className="pathway-mental-group">
                <div className="pathway-mental-group-head">
                  <h3 className="heading-md pathway-mental-group-title">
                    {group.title}
                  </h3>
                </div>

                <div className="pathway-mental-resource-list">
                  {group.resources.map((resource) => (
                    <article
                      key={resource.title}
                      className="pathway-mental-resource-card"
                    >
                      <div className="pathway-mental-resource-copy">
                        <h4 className="heading-md pathway-mental-resource-title">
                          {resource.title}
                        </h4>
                        <p className="body-sm pathway-mental-resource-description">
                          {resource.description}
                        </p>
                      </div>

                      <div className="pathway-mental-resource-action">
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
      </div>
    </section>
  );
}
