import type { ReactNode } from "react";
import { Badge, PathwayLink } from "./PathwayDesignFoundation";
import { PATHWAY_RESOURCE_ROUTES, PATHWAY_ROUTES } from "../pathwayRoutes";

type QuickLink = {
  title: string;
  description: string;
  cta: string;
  href: string;
  featured?: boolean;
  icon: ReactNode;
};

const sectionStyles = `
  .pathway-quick-links-grid {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .pathway-quick-link-card {
    position: relative;
    display: block;
    min-height: 15.5rem;
    padding: var(--space-6);
    border-radius: var(--radius-md);
    border: 1px solid rgba(215, 227, 239, 0.95);
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.98) 0%,
      rgba(244, 248, 252, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
    color: inherit;
    text-decoration: none;
    overflow: hidden;
  }

  .pathway-quick-link-card::before {
    content: "";
    position: absolute;
    inset: 0 auto auto 0;
    width: 100%;
    height: 4px;
    background: linear-gradient(
      90deg,
      rgba(31, 102, 191, 0.18) 0%,
      rgba(31, 102, 191, 0.04) 100%
    );
  }

  .pathway-quick-link-card:hover,
  .pathway-quick-link-card:focus-visible {
    transform: translateY(-2px);
    box-shadow: 0 20px 40px rgba(16, 45, 74, 0.12);
  }

  .pathway-quick-link-card-featured {
    border-color: rgba(117, 156, 198, 0.56);
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.99) 0%,
      rgba(232, 241, 251, 0.98) 100%
    );
    box-shadow: 0 22px 42px rgba(31, 102, 191, 0.12);
  }

  .pathway-quick-link-card-featured::before {
    background: linear-gradient(
      90deg,
      rgba(31, 102, 191, 0.78) 0%,
      rgba(99, 161, 234, 0.34) 100%
    );
  }

  .pathway-quick-link-stack {
    position: relative;
    z-index: 1;
    display: grid;
    height: 100%;
    align-content: start;
    gap: var(--space-5);
  }

  .pathway-quick-link-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
  }

  .pathway-quick-link-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 3.25rem;
    height: 3.25rem;
    flex: 0 0 auto;
    border-radius: 1rem;
    border: 1px solid rgba(170, 191, 213, 0.42);
    background: rgba(235, 242, 250, 0.9);
    color: var(--color-primary-hover);
  }

  .pathway-quick-link-card-featured .pathway-quick-link-icon {
    background: rgba(220, 234, 251, 0.98);
    border-color: rgba(117, 156, 198, 0.58);
  }

  .pathway-quick-link-priority {
    display: inline-flex;
    align-items: center;
    min-height: 1.9rem;
    padding: 0.3rem 0.7rem;
    border-radius: var(--radius-pill);
    background: rgba(220, 234, 251, 0.95);
    color: var(--color-primary-hover);
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.01em;
    white-space: nowrap;
  }

  .pathway-quick-link-copy {
    display: grid;
    gap: var(--space-3);
  }

  .pathway-quick-link-title {
    margin: 0;
  }

  .pathway-quick-link-description {
    margin: 0;
  }

  .pathway-quick-link-cta {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    margin-top: auto;
    color: var(--color-link);
    font-size: 0.98rem;
    font-weight: 700;
  }

  .pathway-quick-link-cta::after {
    content: "→";
    font-size: 1rem;
  }

  @media (max-width: 960px) {
    .pathway-quick-links-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 640px) {
    .pathway-quick-links-grid {
      grid-template-columns: 1fr;
    }

    .pathway-quick-link-card {
      min-height: 14rem;
    }
  }
`;

function IconFrame({
  children,
}: {
  children: ReactNode;
}) {
  return <span className="pathway-quick-link-icon">{children}</span>;
}

function HousingIcon() {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3.75 11.25L12 4.5l8.25 6.75" />
      <path d="M6.75 10.5v8.25h10.5V10.5" />
      <path d="M10.5 18.75v-4.5h3v4.5" />
    </svg>
  );
}

function MentalHealthIcon() {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 20.25s-6.75-4.42-6.75-10.05A4.2 4.2 0 0 1 9.45 6a4.84 4.84 0 0 1 2.55.9 4.84 4.84 0 0 1 2.55-.9 4.2 4.2 0 0 1 4.2 4.2C18.75 15.83 12 20.25 12 20.25Z" />
      <path d="M8.75 12h2l1.1-2.1L13.6 14l1.15-2H17" />
    </svg>
  );
}

function CollegeIcon() {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3.75 9 12 4.5 20.25 9 12 13.5 3.75 9Z" />
      <path d="M7.5 11.25v4.2c0 .97 2 2.55 4.5 2.55s4.5-1.58 4.5-2.55v-4.2" />
      <path d="M20.25 9v5.25" />
    </svg>
  );
}

function TradeSchoolIcon() {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14.25 5.25a3 3 0 0 1 4.24 4.24l-7.2 7.2-4.65.96.96-4.65 7.2-7.2Z" />
      <path d="M13.2 6.3 17.7 10.8" />
    </svg>
  );
}

function MilitaryIcon() {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 4.5 14.05 8.66l4.6.67-3.32 3.24.78 4.58L12 15l-4.11 2.16.78-4.58-3.32-3.24 4.6-.67L12 4.5Z" />
    </svg>
  );
}

function LifeTransitionIcon() {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5.25 18c4.1 0 4.1-12 8.2-12 2.39 0 3.62 1.65 5.3 4.5" />
      <path d="M15.75 10.5h3v3" />
      <path d="M18.75 10.5 15 14.25" />
    </svg>
  );
}

const quickLinks: QuickLink[] = [
  {
    title: "Housing Help",
    description:
      "Find shelter, rental assistance, and housing support resources.",
    cta: "Open Resources",
    href: PATHWAY_RESOURCE_ROUTES.housing,
    featured: true,
    icon: <HousingIcon />,
  },
  {
    title: "Mental Health Support",
    description:
      "Access crisis lines, mental health tools, and support options.",
    cta: "Open Resources",
    href: PATHWAY_RESOURCE_ROUTES.mentalHealth,
    featured: true,
    icon: <MentalHealthIcon />,
  },
  {
    title: "College & Scholarships",
    description:
      "Explore college guidance, funding tools, and scholarship resources.",
    cta: "Explore",
    href: PATHWAY_RESOURCE_ROUTES.college,
    icon: <CollegeIcon />,
  },
  {
    title: "Trade School",
    description:
      "Find trade programs, career training, and apprenticeship pathways.",
    cta: "Explore",
    href: PATHWAY_RESOURCE_ROUTES.trade,
    icon: <TradeSchoolIcon />,
  },
  {
    title: "Military Guidance",
    description:
      "Explore military branches, recruiting information, and benefits guidance.",
    cta: "Explore",
    href: PATHWAY_RESOURCE_ROUTES.military,
    icon: <MilitaryIcon />,
  },
  {
    title: "Life Transition Support",
    description:
      "Get help navigating your next step toward independence and stability.",
    cta: "Explore",
    href: PATHWAY_ROUTES.startHere,
    icon: <LifeTransitionIcon />,
  },
];

export function PathwayQuickLinksSection() {
  return (
    <section className="section-space" aria-labelledby="pathway-quick-links-title">
      <style>{sectionStyles}</style>

      <div className="section-panel stack-lg">
        <div className="stack-sm max-readable">
          <Badge>Quick support options</Badge>
          <h2 id="pathway-quick-links-title" className="heading-lg">
            How can we help?
          </h2>
          <p className="body-md">
            Choose the area where you need support most.
          </p>
        </div>

        <div className="pathway-quick-links-grid">
          {quickLinks.map((item) => (
            <PathwayLink
              key={item.title}
              href={item.href}
              className={[
                "pathway-quick-link-card",
                item.featured ? "pathway-quick-link-card-featured" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <div className="pathway-quick-link-stack">
                <div className="pathway-quick-link-head">
                  <IconFrame>{item.icon}</IconFrame>
                  {item.featured ? (
                    <span className="pathway-quick-link-priority">
                      Priority Support
                    </span>
                  ) : null}
                </div>

                <div className="pathway-quick-link-copy">
                  <h3 className="heading-md pathway-quick-link-title">
                    {item.title}
                  </h3>
                  <p className="body-md pathway-quick-link-description">
                    {item.description}
                  </p>
                </div>

                <span className="pathway-quick-link-cta">{item.cta}</span>
              </div>
            </PathwayLink>
          ))}
        </div>
      </div>
    </section>
  );
}
