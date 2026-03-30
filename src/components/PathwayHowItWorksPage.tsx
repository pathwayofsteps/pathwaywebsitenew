import { Badge } from "./PathwayDesignFoundation";
import { PathwaySiteShell } from "./PathwaySiteShell";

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
    title: "Interview",
    description:
      "We take time to understand your situation, goals, and challenges.",
  },
  {
    title: "Assess",
    description:
      "We help identify your strengths, interests, and possible pathways.",
  },
  {
    title: "Explore Options",
    description:
      "We guide you through resources, opportunities, and different paths.",
  },
  {
    title: "Move Forward",
    description:
      "We support you as you take your next step toward stability and independence.",
  },
];

const supportAreas = [
  {
    title: "Mentorship",
    description:
      "You have someone in your corner as you work through decisions and next steps.",
  },
  {
    title: "Check-ins",
    description:
      "We stay connected and make space to adjust when life changes.",
  },
  {
    title: "Guidance Over Time",
    description:
      "Support does not end after one conversation or one referral.",
  },
];

const pageStyles = `
  .pathway-how-page-intro {
    max-width: 64ch;
  }

  .pathway-how-page-title,
  .pathway-how-page-body,
  .pathway-how-step-title,
  .pathway-how-step-body,
  .pathway-how-support-card-title,
  .pathway-how-support-card-body,
  .pathway-how-closing-text {
    margin: 0;
  }

  .pathway-how-steps {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .pathway-how-step {
    position: relative;
    display: grid;
    align-content: start;
    gap: var(--space-5);
    min-height: 14.5rem;
    padding: var(--space-6);
    border-radius: var(--radius-md);
    border: 1px solid rgba(215, 227, 239, 0.95);
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.99) 0%,
      rgba(240, 246, 252, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
    overflow: hidden;
  }

  .pathway-how-step::before {
    content: "";
    position: absolute;
    inset: 0 auto auto 0;
    width: 100%;
    height: 4px;
    background: linear-gradient(
      90deg,
      rgba(31, 102, 191, 0.72) 0%,
      rgba(99, 161, 234, 0.18) 100%
    );
  }

  .pathway-how-step-number {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 3rem;
    height: 3rem;
    border-radius: 999px;
    background: rgba(220, 234, 251, 0.96);
    border: 1px solid rgba(117, 156, 198, 0.46);
    color: var(--color-primary-hover);
    font-family: var(--font-display);
    font-size: 1.1rem;
    font-weight: 700;
    line-height: 1;
  }

  .pathway-how-step-copy {
    display: grid;
    gap: var(--space-3);
  }

  .pathway-how-support-layout {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.15fr);
    align-items: start;
  }

  .pathway-how-support-copy {
    max-width: 56ch;
  }

  .pathway-how-support-grid {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .pathway-how-support-card {
    display: grid;
    gap: var(--space-3);
    padding: 1.1rem;
    border-radius: calc(var(--radius-md) - 4px);
    border: 1px solid rgba(170, 191, 213, 0.44);
    background: rgba(255, 255, 255, 0.94);
    box-shadow: 0 14px 28px rgba(16, 45, 74, 0.06);
  }

  .pathway-how-closing {
    padding: clamp(1.5rem, 4vw, 2.25rem);
    border-radius: var(--radius-lg);
    border: 1px solid rgba(170, 191, 213, 0.5);
    background: linear-gradient(
      180deg,
      rgba(239, 246, 253, 0.92) 0%,
      rgba(255, 255, 255, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
  }

  .pathway-how-closing-text {
    color: var(--color-heading);
    font-family: var(--font-display);
    font-size: clamp(1.45rem, 2.8vw, 2rem);
    font-weight: 700;
    line-height: 1.2;
  }

  @media (max-width: 980px) {
    .pathway-how-support-layout,
    .pathway-how-support-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 640px) {
    .pathway-how-step {
      min-height: auto;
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
            <Badge>Pathway process</Badge>
            <h1 className="heading-display pathway-how-page-title">
              How Pathway Works
            </h1>
            <p className="body-lg pathway-how-page-body">
              Pathway helps people move forward step by step, even if they are
              unsure where to begin. You do not need a full plan before you
              ask for support.
            </p>
          </div>
        </div>
      </section>

      <section className="section-space" aria-labelledby="pathway-process-title">
        <div className="section-panel stack-lg">
          <div className="stack-sm max-readable">
            <h2 id="pathway-process-title" className="heading-lg">
              The process
            </h2>
            <p className="body-md">
              We break things into clear steps so the next move feels more
              manageable.
            </p>
          </div>

          <ol className="pathway-how-steps">
            {processSteps.map((step, index) => (
              <li key={step.title} className="pathway-how-step">
                <span className="pathway-how-step-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="pathway-how-step-copy">
                  <h3 className="heading-md pathway-how-step-title">
                    {step.title}
                  </h3>
                  <p className="body-md pathway-how-step-body">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-space" aria-labelledby="pathway-ongoing-support-title">
        <div className="section-panel stack-lg">
          <div className="pathway-how-support-layout">
            <div className="stack-sm pathway-how-support-copy">
              <h2 id="pathway-ongoing-support-title" className="heading-lg">
                Ongoing support
              </h2>
              <p className="body-md">
                Pathway stays involved over time through mentorship, check-ins,
                and guidance. Support can continue as your needs change and
                your next step becomes clearer.
              </p>
            </div>

            <div className="pathway-how-support-grid">
              {supportAreas.map((item) => (
                <article key={item.title} className="pathway-how-support-card">
                  <h3 className="heading-md pathway-how-support-card-title">
                    {item.title}
                  </h3>
                  <p className="body-sm pathway-how-support-card-body">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="pathway-how-closing">
          <p className="pathway-how-closing-text">
            We stay with you as you move forward.
          </p>
        </div>
      </section>
    </PathwaySiteShell>
  );
}
