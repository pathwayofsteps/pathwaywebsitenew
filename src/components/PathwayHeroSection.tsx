import type { CSSProperties } from "react";
import { ActionButton, Badge } from "./PathwayDesignFoundation";
import { PATHWAY_ROUTES } from "../pathwayRoutes";

type PathwayHeroSectionProps = {
  startHereHref?: string;
  exploreResourcesHref?: string;
};

const heroGridStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))",
  gap: "clamp(1.5rem, 4vw, 3rem)",
  alignItems: "center",
};

const heroCopyStyle: CSSProperties = {
  maxWidth: "60ch",
};

const heroTitleStyle: CSSProperties = {
  maxWidth: "8ch",
};

const heroBodyStyle: CSSProperties = {
  maxWidth: "58ch",
};

const heroVisualStyle: CSSProperties = {
  position: "relative",
  minHeight: "clamp(18rem, 42vw, 26rem)",
  borderRadius: "var(--radius-lg)",
  border: "1px solid rgba(170, 191, 213, 0.4)",
  background:
    "radial-gradient(circle at top left, rgba(255, 255, 255, 0.96), rgba(255, 255, 255, 0.6) 28%, transparent 48%), linear-gradient(160deg, rgba(235, 242, 250, 0.95) 0%, rgba(220, 234, 251, 0.82) 52%, rgba(255, 255, 255, 0.92) 100%)",
  boxShadow: "var(--shadow-card)",
  overflow: "hidden",
};

const haloStyle: CSSProperties = {
  position: "absolute",
  inset: "auto auto -16% -8%",
  width: "68%",
  aspectRatio: "1 / 1",
  borderRadius: "999px",
  background: "radial-gradient(circle, rgba(31, 102, 191, 0.16), transparent 68%)",
};

const supportCardBaseStyle: CSSProperties = {
  position: "absolute",
  padding: "1rem 1rem 0.95rem",
  borderRadius: "var(--radius-md)",
  border: "1px solid rgba(255, 255, 255, 0.78)",
  background: "rgba(255, 255, 255, 0.88)",
  boxShadow: "0 16px 32px rgba(16, 45, 74, 0.12)",
  backdropFilter: "blur(10px)",
};

export function PathwayHeroSection({
  startHereHref = PATHWAY_ROUTES.startHere,
  exploreResourcesHref = PATHWAY_ROUTES.resources,
}: PathwayHeroSectionProps) {
  return (
    <section className="section-space" aria-labelledby="pathway-hero-title">
      <div className="section-panel hero-panel">
        <div style={heroGridStyle}>
          <div className="stack-lg">
            <div className="stack-md" style={heroCopyStyle}>
              <Badge>Support for housing, education, and stability</Badge>
              <h1
                id="pathway-hero-title"
                className="heading-display"
                style={heroTitleStyle}
              >
                Find your next step.
              </h1>
              <p className="body-lg" style={heroBodyStyle}>
                Pathway connects people to trusted resources for housing
                guidance, education access, career direction, mentorship, and
                the steady support needed to move toward stability.
              </p>
            </div>

            <div className="button-row">
              <ActionButton href={startHereHref}>Start Here</ActionButton>
              <ActionButton href={exploreResourcesHref} variant="secondary">
                Explore Resources
              </ActionButton>
            </div>
          </div>

          <div aria-hidden="true" style={heroVisualStyle}>
            <div style={haloStyle} />

            <div
              style={{
                ...supportCardBaseStyle,
                top: "11%",
                right: "10%",
                width: "min(15rem, 72%)",
              }}
            >
              <p className="eyebrow">Housing Guidance</p>
              <p className="body-sm">
                Clear options and calm support when stability feels uncertain.
              </p>
            </div>

            <div
              style={{
                ...supportCardBaseStyle,
                top: "40%",
                left: "9%",
                width: "min(13rem, 68%)",
              }}
            >
              <p className="eyebrow">Education Access</p>
              <p className="body-sm">
                Practical next steps for learning, training, and opportunity.
              </p>
            </div>

            <div
              style={{
                ...supportCardBaseStyle,
                right: "8%",
                bottom: "10%",
                width: "min(14rem, 70%)",
              }}
            >
              <p className="eyebrow">Career Pathways</p>
              <p className="body-sm">
                Direction, mentorship, and resources for moving forward.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
