import { ActionButton, Badge, PathwayLink } from "./PathwayDesignFoundation";
import { PathwaySiteShell } from "./PathwaySiteShell";
import { PATHWAY_RESOURCE_ROUTES, PATHWAY_ROUTES } from "../pathwayRoutes";

type JourneyStage = {
  id: string;
  step: string;
  title: string;
  lede: string;
  detail: string;
  points: string[];
  optional?: boolean;
  action?: { label: string; href: string };
};

/** The six stages of the Pathway program, in the order a person moves through them. */
const journeyStages: JourneyStage[] = [
  {
    id: "stage-outreach",
    step: "01",
    title: "Outreach",
    lede: "We come to you first.",
    detail:
      "Most people meet Pathway before they ever ask for help. We go to schools, youth groups, small clubs, and foster homes so that support is already familiar when you need it.",
    points: [
      "Talks, flyers, and brochures in your community",
      "No application or paperwork to hear us out",
      "Bring a friend — nobody has to come alone",
    ],
    action: { label: "Start Here", href: PATHWAY_ROUTES.startHere },
  },
  {
    id: "stage-interview",
    step: "02",
    title: "Interview",
    lede: "A conversation, not a test.",
    detail:
      "Every person who joins is interviewed one-on-one by a mentor. The point is for us to understand your goals, your expectations, and what is actually standing in your way.",
    points: [
      "One-on-one with the mentor who will stay with you",
      "Your goals, challenges, and what you have already tried",
      "Nothing here is graded and nothing disqualifies you",
    ],
  },
  {
    id: "stage-assessment",
    step: "03",
    title: "Vocational Assessment",
    lede: "Optional, and unlike any personality test you have taken.",
    detail:
      "This is short, and it is built to surface what you are drawn to rather than to sort you into a category. The result is yours — it is there to help you choose your own program, not to choose one for you.",
    points: [
      "Completely optional",
      "Short and plainly written",
      "Designed to assess your passions, not your performance",
    ],
    optional: true,
  },
  {
    id: "stage-orientation",
    step: "04",
    title: "Orientation",
    lede: "See every option before you commit to one.",
    detail:
      "New students get an orientation that goes in depth on our programs and the career paths inside each one, so the decision you make next is an informed one.",
    points: [
      "In-depth walkthrough of every program",
      "Real career paths inside each route",
      "Time to ask questions before deciding",
    ],
  },
  {
    id: "stage-path",
    step: "05",
    title: "Choose Your Path",
    lede: "College, trade school, or military.",
    detail:
      "There is no single right path. We help you find the one that fits your goals and your situation, then we help you get through the parts that usually stop people.",
    points: [
      "College — community college, transfers, scholarships, and online routes",
      "Trade school — training, internships, and work that fits your schedule",
      "Military — branch, job, sign-on bonus, and benefit guidance",
    ],
    action: { label: "Explore the pathways", href: PATHWAY_ROUTES.programs },
  },
  {
    id: "ongoing-support",
    step: "06",
    title: "Ongoing Support",
    lede: "We stay with you.",
    detail:
      "Support does not end after one conversation or one referral. Your mentor checks in as your situation changes, and a counselor is there for the harder parts — change is difficult, and we would rather you have growing pains than suffer through it.",
    points: [
      "A specialized mentor for the path you chose",
      "A counselor for the emotional side of change",
      "Financial guidance for new expenses and first apartments",
      "Students who stay on can become mentors themselves",
    ],
    action: {
      label: "Find support resources",
      href: PATHWAY_ROUTES.resources,
    },
  },
];

const pathOptions = [
  {
    title: "College",
    description:
      "Community college, two-year to four-year transfers, scholarships, and online programs with tuition reimbursement.",
    href: PATHWAY_RESOURCE_ROUTES.college,
  },
  {
    title: "Trade School",
    description:
      "Hands-on training, apprenticeships, and internships that build experience and raise your starting pay.",
    href: PATHWAY_RESOURCE_ROUTES.trade,
  },
  {
    title: "Military",
    description:
      "Guidance on choosing a branch and a job, using a sign-on bonus wisely, and making your benefits count.",
    href: PATHWAY_RESOURCE_ROUTES.military,
  },
];

const pageStyles = `
  .pathway-how-page-intro {
    max-width: 60ch;
  }

  .pathway-how-page-title,
  .pathway-how-page-body,
  .pathway-how-closing-text {
    margin: 0;
  }

  /* ---- Stage rail: the "where am I going" navigation ---- */
  .pathway-journey-nav {
    display: grid;
    gap: 0.9rem;
  }

  .pathway-journey-nav-label {
    margin: 0;
  }

  .pathway-journey-nav-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
    counter-reset: none;
  }

  .pathway-journey-nav-link {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.6rem 0.95rem;
    border: 1px solid var(--color-border);
    background: #ffffff;
    color: var(--color-heading);
    font-family: var(--font-display);
    font-size: 0.95rem;
    font-weight: 600;
    text-decoration: none;
  }

  .pathway-journey-nav-link:hover,
  .pathway-journey-nav-link:focus-visible {
    background: var(--color-primary);
    border-color: var(--color-primary);
    color: #ffffff;
  }

  .pathway-journey-nav-step {
    color: var(--color-primary);
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.06em;
  }

  .pathway-journey-nav-link:hover .pathway-journey-nav-step,
  .pathway-journey-nav-link:focus-visible .pathway-journey-nav-step {
    color: var(--color-accent);
  }

  /* ---- The journey itself ---- */
  .pathway-journey {
    position: relative;
    display: grid;
    gap: 0;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .pathway-journey-stage {
    position: relative;
    display: grid;
    grid-template-columns: 4.5rem minmax(0, 1fr);
    gap: 0 1.75rem;
    padding-bottom: 2.5rem;
  }

  .pathway-journey-stage:last-child {
    padding-bottom: 0;
  }

  /* The connecting line that makes this read as one continuous path. */
  .pathway-journey-stage::before {
    content: "";
    position: absolute;
    top: 4.5rem;
    bottom: 0;
    left: 2.25rem;
    width: 2px;
    background: var(--color-border-strong);
  }

  .pathway-journey-stage:last-child::before {
    display: none;
  }

  .pathway-journey-marker {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 4.5rem;
    height: 4.5rem;
    border-radius: 999px;
    background: var(--color-primary);
    color: #ffffff;
    font-family: var(--font-display);
    font-size: 1.2rem;
    font-weight: 700;
    letter-spacing: 0.02em;
  }

  .pathway-journey-stage-optional .pathway-journey-marker {
    background: #ffffff;
    border: 2px dashed var(--color-primary);
    color: var(--color-primary);
  }

  .pathway-journey-body {
    display: grid;
    gap: 0.75rem;
    align-content: start;
    padding: 0.35rem 0 0;
    scroll-margin-top: 6rem;
  }

  .pathway-journey-heading {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.6rem;
  }

  .pathway-journey-title,
  .pathway-journey-lede,
  .pathway-journey-detail {
    margin: 0;
  }

  .pathway-journey-lede {
    color: var(--color-primary);
    font-family: var(--font-display);
    font-size: 1.0625rem;
    font-weight: 600;
    line-height: 1.5;
  }

  .pathway-journey-optional-tag {
    display: inline-flex;
    align-items: center;
    padding: 0.2rem 0.55rem;
    background: var(--color-surface-soft);
    border: 1px solid var(--color-border);
    color: var(--color-text-muted);
    font-family: var(--font-display);
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.09em;
    text-transform: uppercase;
  }

  .pathway-journey-points {
    display: grid;
    gap: 0.4rem;
    margin: 0.15rem 0 0;
    padding: 0;
    list-style: none;
  }

  .pathway-journey-points li {
    position: relative;
    padding-left: 1.15rem;
    color: var(--color-text-muted);
    font-size: 0.9875rem;
    line-height: 1.6;
  }

  .pathway-journey-points li::before {
    content: "";
    position: absolute;
    top: 0.6em;
    left: 0;
    width: 0.45rem;
    height: 0.45rem;
    background: var(--color-accent);
  }

  .pathway-journey-action {
    margin-top: 0.35rem;
  }

  /* ---- Path choices ---- */
  .pathway-path-grid {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .pathway-path-card {
    display: grid;
    align-content: start;
    gap: 0.6rem;
    padding: var(--space-6);
    border: 1px solid var(--color-border);
    border-top: 4px solid var(--color-primary);
    background: #ffffff;
    color: inherit;
    text-decoration: none;
  }

  .pathway-path-card:hover,
  .pathway-path-card:focus-visible {
    border-color: var(--color-primary);
    border-top-color: var(--color-accent);
    background: var(--color-surface-soft);
  }

  .pathway-path-card-cue {
    color: var(--color-primary);
    font-family: var(--font-display);
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }

  .pathway-how-closing {
    display: grid;
    gap: 1.25rem;
    justify-items: start;
    padding: clamp(1.75rem, 4vw, 2.5rem);
    border: 0;
    border-left: 8px solid var(--color-accent);
    background: var(--color-primary-dark);
  }

  .pathway-how-closing-text {
    color: #ffffff;
    font-family: var(--font-display);
    font-size: clamp(1.4rem, 2.6vw, 1.9rem);
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.3;
    max-width: 30ch;
  }

  @media (max-width: 900px) {
    .pathway-path-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 640px) {
    .pathway-journey-stage {
      grid-template-columns: 3.25rem minmax(0, 1fr);
      gap: 0 1.1rem;
    }

    .pathway-journey-stage::before {
      top: 3.25rem;
      left: 1.625rem;
    }

    .pathway-journey-marker {
      width: 3.25rem;
      height: 3.25rem;
      font-size: 1rem;
    }
  }
`;

export function PathwayHowItWorksPage() {
  return (
    <PathwaySiteShell>
      <style>{pageStyles}</style>

      <section className="section-space">
        <div className="section-panel hero-panel stack-lg">
          <div className="stack-md pathway-how-page-intro">
            <Badge>The Pathway journey</Badge>
            <h1 className="heading-display pathway-how-page-title">
              Six steps, start to next step
            </h1>
            <p className="body-lg pathway-how-page-body">
              You do not need a full plan before you ask for support. This is
              the whole journey, from the first time you hear about Pathway to
              the point where someone is still checking in on you a year later.
            </p>
          </div>

          <nav className="pathway-journey-nav" aria-label="Journey stages">
            <p className="eyebrow pathway-journey-nav-label">
              Jump to a stage
            </p>
            <ul className="pathway-journey-nav-list">
              {journeyStages.map((stage) => (
                <li key={stage.id}>
                  <PathwayLink
                    className="pathway-journey-nav-link"
                    href={`${PATHWAY_ROUTES.howItWorks}#${stage.id}`}
                  >
                    <span className="pathway-journey-nav-step">
                      {stage.step}
                    </span>
                    {stage.title}
                  </PathwayLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section className="section-space" aria-labelledby="pathway-process-title">
        <div className="section-panel stack-lg">
          <div className="stack-sm max-readable">
            <h2 id="pathway-process-title" className="heading-lg">
              The journey
            </h2>
            <p className="body-md">
              Every stage below is one you move through with the same mentor.
              Step three is optional, and you can stop to ask questions at any
              point along the way.
            </p>
          </div>

          <ol className="pathway-journey">
            {journeyStages.map((stage) => (
              <li
                key={stage.id}
                className={
                  stage.optional
                    ? "pathway-journey-stage pathway-journey-stage-optional"
                    : "pathway-journey-stage"
                }
              >
                <span aria-hidden="true" className="pathway-journey-marker">
                  {stage.step}
                </span>

                <div className="pathway-journey-body" id={stage.id}>
                  <div className="pathway-journey-heading">
                    <h3 className="heading-md pathway-journey-title">
                      {stage.title}
                    </h3>
                    {stage.optional ? (
                      <span className="pathway-journey-optional-tag">
                        Optional
                      </span>
                    ) : null}
                  </div>

                  <p className="pathway-journey-lede">{stage.lede}</p>
                  <p className="body-md pathway-journey-detail">
                    {stage.detail}
                  </p>

                  <ul className="pathway-journey-points">
                    {stage.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  {stage.action ? (
                    <div className="pathway-journey-action">
                      <ActionButton
                        href={stage.action.href}
                        variant="secondary"
                      >
                        {stage.action.label}
                      </ActionButton>
                    </div>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="section-space"
        aria-labelledby="pathway-path-options-title"
      >
        <div className="section-panel stack-lg">
          <div className="stack-sm max-readable">
            <Badge>Stage 05</Badge>
            <h2 id="pathway-path-options-title" className="heading-lg">
              The three paths
            </h2>
            <p className="body-md">
              Whichever you choose, a specialized mentor who knows that route
              goes with you.
            </p>
          </div>

          <div className="pathway-path-grid">
            {pathOptions.map((option) => (
              <PathwayLink
                key={option.title}
                className="pathway-path-card"
                href={option.href}
              >
                <h3 className="heading-md">{option.title}</h3>
                <p className="body-sm">{option.description}</p>
                <span aria-hidden="true" className="pathway-path-card-cue">
                  Explore →
                </span>
              </PathwayLink>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="pathway-how-closing">
          <p className="pathway-how-closing-text">
            We stay with you as you move forward.
          </p>
          <ActionButton href={PATHWAY_ROUTES.startHere}>
            Take the first step
          </ActionButton>
        </div>
      </section>
    </PathwaySiteShell>
  );
}
