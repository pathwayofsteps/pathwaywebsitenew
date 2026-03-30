import { Badge } from "./PathwayDesignFoundation";

const missionValues = ["Guidance", "Access", "Stability", "Opportunity"];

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

  .pathway-mission-values {
    display: grid;
    gap: 0.9rem;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .pathway-mission-value {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 5.5rem;
    padding: 1rem;
    border-radius: var(--radius-md);
    border: 1px solid rgba(170, 191, 213, 0.5);
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.98) 0%,
      rgba(235, 242, 250, 0.95) 100%
    );
    box-shadow: var(--shadow-card);
    color: var(--color-heading);
    font-family: var(--font-display);
    font-size: 1.15rem;
    font-weight: 700;
    line-height: 1.2;
    text-align: center;
  }

  .pathway-mission-note {
    padding: 1.1rem 1.2rem;
    border-radius: var(--radius-md);
    border: 1px solid rgba(170, 191, 213, 0.48);
    background: rgba(220, 234, 251, 0.42);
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

  @media (max-width: 560px) {
    .pathway-mission-values {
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
            <div className="pathway-mission-values" aria-label="Pathway values">
              {missionValues.map((value) => (
                <div key={value} className="pathway-mission-value">
                  {value}
                </div>
              ))}
            </div>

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
