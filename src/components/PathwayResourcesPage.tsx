import { ActionButton, Badge } from "./PathwayDesignFoundation";
import { PathwayCollegeScholarshipsSection } from "./PathwayCollegeScholarshipsSection";
import { PathwayHousingShelterSection } from "./PathwayHousingShelterSection";
import { PathwayMentalHealthSupportSection } from "./PathwayMentalHealthSupportSection";
import { PathwayMilitaryGuidanceSection } from "./PathwayMilitaryGuidanceSection";
import { PathwaySiteShell } from "./PathwaySiteShell";
import { PathwayTradeCareerTrainingSection } from "./PathwayTradeCareerTrainingSection";
import { PATHWAY_RESOURCE_ROUTES } from "../pathwayRoutes";

type ResourceCategory = {
  title: string;
  description: string;
  href: string;
};

const resourceCategories: ResourceCategory[] = [
  {
    title: "Housing & Shelter",
    description:
      "Find housing directories, shelter options, rental help, and local support tools.",
    href: PATHWAY_RESOURCE_ROUTES.housing,
  },
  {
    title: "Mental Health & Crisis Support",
    description:
      "Access crisis lines, mental health support tools, and trusted immediate-help resources.",
    href: PATHWAY_RESOURCE_ROUTES.mentalHealth,
  },
  {
    title: "College & Scholarships",
    description:
      "Explore college planning, scholarship search tools, and education funding support.",
    href: PATHWAY_RESOURCE_ROUTES.college,
  },
  {
    title: "Trade School & Apprenticeships",
    description:
      "Find trade programs, apprenticeship pathways, and hands-on career training resources.",
    href: PATHWAY_RESOURCE_ROUTES.trade,
  },
  {
    title: "Military Guidance",
    description:
      "Review branches, benefits, recruiting information, and next-step guidance.",
    href: PATHWAY_RESOURCE_ROUTES.military,
  },
];

const pageStyles = `
  .pathway-resources-hero {
    text-align: center;
  }

  .pathway-resources-copy {
    max-width: 62ch;
    margin-inline: auto;
  }

  .pathway-resources-title,
  .pathway-resources-body {
    margin: 0;
  }

  .pathway-resources-search-wrap {
    width: min(100%, 48rem);
    margin-inline: auto;
  }

  .pathway-resources-search-form {
    display: grid;
  }

  .pathway-resources-search-label {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  .pathway-resources-search-input {
    width: 100%;
    min-height: 3.9rem;
    padding: 1rem 1.25rem;
    border-radius: var(--radius-pill);
    border: 1px solid rgba(170, 191, 213, 0.58);
    background: rgba(255, 255, 255, 0.96);
    box-shadow: 0 18px 36px rgba(16, 45, 74, 0.08);
    color: var(--color-heading);
    font: inherit;
    font-size: 1rem;
    line-height: 1.4;
  }

  .pathway-resources-search-input::placeholder {
    color: var(--color-text-muted);
    opacity: 1;
  }

  .pathway-resources-grid {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .pathway-resources-card {
    display: grid;
    align-content: start;
    gap: var(--space-5);
    min-height: 15rem;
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

  .pathway-resources-card-copy {
    display: grid;
    gap: var(--space-3);
  }

  .pathway-resources-card-title,
  .pathway-resources-card-body {
    margin: 0;
  }

  .pathway-resources-card-body {
    max-width: 32ch;
  }

  .pathway-resources-card-action {
    margin-top: auto;
  }

  @media (max-width: 960px) {
    .pathway-resources-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 640px) {
    .pathway-resources-grid {
      grid-template-columns: 1fr;
    }

    .pathway-resources-card {
      min-height: auto;
    }
  }
`;

export function PathwayResourcesPage() {
  return (
    <PathwaySiteShell>
      <style>{pageStyles}</style>

      <section className="section-space pathway-resources-hero">
        <div className="section-panel stack-lg">
          <div className="stack-md pathway-resources-copy">
            <Badge>Pathway resource hub</Badge>
            <h1 className="heading-display pathway-resources-title">
              Resources
            </h1>
            <p className="body-lg pathway-resources-body">
              Pathway helps you find trusted resources and tools across housing,
              mental health, education, career pathways, and life transitions.
            </p>
          </div>

          <div className="pathway-resources-search-wrap">
            <form className="pathway-resources-search-form" role="search">
              <label
                className="pathway-resources-search-label"
                htmlFor="pathway-resources-search"
              >
                Search resources
              </label>
              <input
                id="pathway-resources-search"
                className="pathway-resources-search-input"
                type="search"
                placeholder="Search for housing, mental health, scholarships, careers..."
              />
            </form>
          </div>
        </div>
      </section>

      <section className="section-space" aria-labelledby="pathway-resource-categories">
        <div className="section-panel stack-lg">
          <div className="stack-sm max-readable">
            <h2 id="pathway-resource-categories" className="heading-lg">
              Browse by category
            </h2>
            <p className="body-md">
              Start with the area where you need support most.
            </p>
          </div>

          <div className="pathway-resources-grid">
            {resourceCategories.map((category) => (
              <article key={category.title} className="pathway-resources-card">
                <div className="pathway-resources-card-copy">
                  <h3 className="heading-md pathway-resources-card-title">
                    {category.title}
                  </h3>
                  <p className="body-md pathway-resources-card-body">
                    {category.description}
                  </p>
                </div>

                <div className="pathway-resources-card-action">
                  <ActionButton href={category.href} variant="secondary">
                    View resources
                  </ActionButton>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PathwayHousingShelterSection />
      <PathwayMentalHealthSupportSection />
      <PathwayCollegeScholarshipsSection />
      <PathwayTradeCareerTrainingSection />
      <PathwayMilitaryGuidanceSection />
    </PathwaySiteShell>
  );
}
