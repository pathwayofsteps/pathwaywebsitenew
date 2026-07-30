import { Badge } from "./PathwayDesignFoundation";
import { PathwayValueTiles, type PathwayValueTile } from "./PathwayValueTiles";
import { PATHWAY_RESOURCE_ROUTES, PATHWAY_ROUTES } from "../pathwayRoutes";

const missionValues: PathwayValueTile[] = [
  {
    title: "Guidance",
    summary:
      "A mentor walks with you from the first conversation onward — you are never handed a list and left to figure it out.",
    points: [
      "A one-on-one interview to understand your goals and challenges",
      "An optional vocational assessment built around your interests",
      "Orientation into the path you choose",
    ],
    linkLabel: "See how it works",
    href: PATHWAY_ROUTES.howItWorks,
  },
  {
    title: "Access",
    summary:
      "Education should be a right, not a privilege. We help you reach the routes that are actually affordable.",
    points: [
      "Community college and two-year to four-year transfer routes",
      "Scholarships, tuition support, and online programs",
      "Trade school and apprenticeship pathways",
    ],
    linkLabel: "Explore programs",
    href: PATHWAY_ROUTES.programs,
  },
  {
    title: "Stability",
    summary:
      "The practical side of moving forward — the parts nobody explains before you need them.",
    points: [
      "Housing help and first-apartment guidance",
      "Understanding bills, budgeting, and new expenses",
      "Jobs and networks that fit around school",
    ],
    linkLabel: "Find housing support",
    href: PATHWAY_RESOURCE_ROUTES.housing,
  },
  {
    title: "Opportunity",
    summary:
      "You cannot chase something if you do not know what you are chasing. We help you see a career before you commit to it.",
    points: [
      "Career exploration with people who work in the field",
      "Internships and experience that raise your starting pay",
      "Military branch, job, and benefit guidance",
    ],
    linkLabel: "See the pathways",
    href: PATHWAY_ROUTES.programs,
  },
];

const sectionStyles = `
  .pathway-mission-layout {
    display: grid;
    gap: clamp(1.5rem, 4vw, 3rem);
    grid-template-columns: minmax(0, 1.15fr) minmax(18rem, 0.85fr);
    align-items: start;
  }

  .pathway-mission-side {
    display: grid;
    gap: var(--space-5);
  }



  .pathway-mission-note {
    padding: 1.1rem 1.2rem;
    border-radius: var(--radius-md);
    border: 1px solid rgba(213, 218, 222, 0.48);
    background: rgba(240, 242, 244, 0.42);
  }

  .pathway-mission-note-text {
    margin: 0;
    color: var(--color-heading);
    font-size: 1.05rem;
    font-weight: 700;
    line-height: 1.5;
  }

  @media (max-width: 820px) {
    .pathway-mission-layout {
      grid-template-columns: 1fr;
    }
  }

`;

export function PathwayMissionSection() {
  return (
    <section className="section-space" aria-labelledby="pathway-mission-title">
      <style>{sectionStyles}</style>

      <div className="section-panel stack-lg">
        <div className="pathway-mission-layout">
          <div className="stack-md max-readable">
            <Badge>Pathway mission</Badge>
            <h2 id="pathway-mission-title" className="heading-lg">
              Our mission
            </h2>
            <p className="body-md">
              Pathway helps people find their next step by connecting them to
              housing support, education resources, career pathways, and
              mentorship. You do not need to have everything figured out before
              asking for help.
            </p>
          </div>

          <div className="pathway-mission-side">
            <PathwayValueTiles label="Pathway values" tiles={missionValues} />

            <div className="pathway-mission-note">
              <p className="pathway-mission-note-text">
                You do not have to figure everything out alone.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
