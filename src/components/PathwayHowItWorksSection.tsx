import { ActionButton } from "./PathwayDesignFoundation";
import { PATHWAY_ROUTES } from "../pathwayRoutes";

type ProcessStep = {
  title: string;
  description: string;
};

const processSteps: ProcessStep[] = [
  {
    title: "Connect",
    description:
      "Start by sharing where you are and what kind of support you need.",
  },
  {
    title: "Assess",
    description:
      "We take time to understand your goals, challenges, and priorities.",
  },
  {
    title: "Explore",
    description:
      "Together, we look at resources, options, and possible pathways.",
  },
  {
    title: "Move Forward",
    description:
      "We help you take the next step toward stability, growth, and independence.",
  },
];

const sectionStyles = `
  .pathway-process-grid {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: repeat(4, minmax(0, 1fr));
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .pathway-process-step {
    position: relative;
    display: grid;
    align-content: start;
    gap: var(--space-5);
    min-height: 15rem;
    padding: var(--space-6);
    border-radius: var(--radius-md);
    border: 1px solid rgba(213, 218, 222, 0.95);
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.98) 0%,
      rgba(255, 255, 255, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
    overflow: hidden;
  }

  .pathway-process-step::before {
    content: "";
    position: absolute;
    inset: 0 auto auto 0;
    width: 100%;
    height: 4px;
    background: var(--color-primary);
  }

  .pathway-process-step:hover,
  .pathway-process-step:focus-within {
    transform: translateY(-2px);
    box-shadow: 0 20px 40px rgba(0, 58, 93, 0.12);
  }

  .pathway-process-number {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 3.2rem;
    height: 3.2rem;
    border-radius: 999px;
    background: var(--color-primary);
    border: 0;
    color: #ffffff;
    font-family: var(--font-display);
    font-size: 1.15rem;
    font-weight: 700;
    line-height: 1;
  }

  .pathway-process-copy {
    display: grid;
    gap: var(--space-3);
  }

  .pathway-process-title,
  .pathway-process-description {
    margin: 0;
  }

  @media (max-width: 1100px) {
    .pathway-process-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 640px) {
    .pathway-process-grid {
      grid-template-columns: 1fr;
    }

    .pathway-process-step {
      min-height: auto;
    }
  }
`;

export function PathwayHowItWorksSection() {
  return (
    <section
      className="section-space"
      aria-labelledby="pathway-how-it-works-title"
    >
      <style>{sectionStyles}</style>

      <div className="section-panel stack-lg">
        <div className="stack-md max-readable">
          <div className="stack-sm">
            <h2 id="pathway-how-it-works-title" className="heading-lg">
              How Pathway Works
            </h2>
            <p className="body-md">
              You do not need to have everything figured out. We help you take
              the next step, one step at a time.
            </p>
          </div>
          <ActionButton href={PATHWAY_ROUTES.howItWorks} variant="secondary">
            See the full journey
          </ActionButton>
        </div>

        <ol className="pathway-process-grid">
          {processSteps.map((step, index) => (
            <li key={step.title} className="pathway-process-step">
              <span className="pathway-process-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="pathway-process-copy">
                <h3 className="heading-md pathway-process-title">
                  {step.title}
                </h3>
                <p className="body-md pathway-process-description">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
