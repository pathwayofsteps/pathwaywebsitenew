import { ActionButton } from "./PathwayDesignFoundation";
import { PATHWAY_ROUTES, navigateToPathwayHref } from "../pathwayRoutes";

type PathwayHeroSectionProps = {
  startHereHref?: string;
  exploreResourcesHref?: string;
};

/**
 * Drop a photograph in by setting `--hero-image` on `.pathway-hero-visual`
 * (for example `--hero-image: url("/images/hero.jpg")`). Until then the panel
 * falls back to a brand-blue gradient so the layout still reads correctly.
 */
const sectionStyles = `
  .pathway-hero {
    padding: 0;
    background: #ffffff;
    overflow: hidden;
  }

  .pathway-hero-inner {
    width: min(var(--container), 100%);
    margin-inline: auto;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
    align-items: center;
    gap: clamp(1.5rem, 4vw, 3.5rem);
    padding-left: var(--gutter);
  }

  .pathway-hero-copy {
    display: grid;
    gap: 1.5rem;
    justify-items: start;
    padding-block: clamp(2.5rem, 6vw, 4.5rem);
    max-width: 34rem;
  }

  .pathway-hero-title {
    max-width: 12ch;
  }

  .pathway-hero-body {
    max-width: 46ch;
  }

  .pathway-hero-visual {
    position: relative;
    align-self: stretch;
    min-height: clamp(20rem, 40vw, 30rem);
    background-image: var(
      --hero-image,
      linear-gradient(150deg, #4aa3dd 0%, #0071bc 46%, #00548c 100%)
    );
    background-size: cover;
    background-position: center;
  }

  /* The signature diagonal: a solid brand wedge cutting across the image. */
  .pathway-hero-visual::after {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--color-primary-dark);
    clip-path: polygon(100% 0, 100% 100%, 46% 100%);
  }

  .pathway-hero-visual::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 1;
    background: linear-gradient(
      90deg,
      rgba(255, 255, 255, 0.95) 0%,
      rgba(255, 255, 255, 0) 22%
    );
  }

  /* "I am a(n) …" strip, sitting on a gray-to-blue diagonal like the reference. */
  .pathway-hero-selector {
    position: relative;
    padding-block: 1.1rem;
    padding-inline: var(--gutter);
    background:
      linear-gradient(
        104deg,
        #8f9aa3 0%,
        #8f9aa3 46%,
        var(--color-primary-dark) 46.1%,
        var(--color-primary-dark) 100%
      );
  }

  .pathway-hero-selector-inner {
    width: min(var(--container), 100%);
    margin-inline: auto;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 0.85rem;
  }

  .pathway-hero-selector-label {
    margin: 0;
    color: #ffffff;
    font-family: var(--font-display);
    font-size: clamp(1.35rem, 2.6vw, 1.9rem);
    font-weight: 700;
    line-height: 1;
  }

  .pathway-hero-select {
    min-width: 15rem;
    min-height: 3rem;
    padding: 0.6rem 0.9rem;
    border: 2px solid #1b1b1b;
    border-radius: 0;
    background: #1b1b1b;
    color: #ffffff;
    font-family: var(--font-display);
    font-size: 1.25rem;
    font-weight: 700;
  }

  .pathway-hero-select:hover {
    background: #000000;
  }

  @media (max-width: 900px) {
    .pathway-hero-inner {
      grid-template-columns: 1fr;
      padding-inline: var(--gutter);
      gap: 0;
    }

    .pathway-hero-copy {
      max-width: none;
      padding-block: 2.5rem 2rem;
    }

    .pathway-hero-visual {
      margin-inline: calc(var(--gutter) * -1);
      min-height: 15rem;
    }

    .pathway-hero-visual::before {
      background: none;
    }
  }
`;

const audienceOptions = [
  { label: "Someone needing help", href: PATHWAY_ROUTES.startHere },
  { label: "Student", href: PATHWAY_ROUTES.programs },
  { label: "Job seeker", href: PATHWAY_ROUTES.programs },
  { label: "Veteran", href: PATHWAY_ROUTES.resources },
  { label: "Parent or caregiver", href: PATHWAY_ROUTES.resources },
  { label: "Volunteer or partner", href: PATHWAY_ROUTES.getInvolved },
];

export function PathwayHeroSection({
  startHereHref = PATHWAY_ROUTES.startHere,
  exploreResourcesHref = PATHWAY_ROUTES.resources,
}: PathwayHeroSectionProps) {
  return (
    <section aria-labelledby="pathway-hero-title" className="pathway-hero">
      <style>{sectionStyles}</style>

      <div className="pathway-hero-inner">
        <div className="pathway-hero-copy">
          <h1
            id="pathway-hero-title"
            className="heading-display pathway-hero-title"
          >
            Find Your Next Step
          </h1>
          <p className="body-lg pathway-hero-body">
            Pathway connects people to trusted resources for housing guidance,
            education access, career direction, mentorship, and the steady
            support needed to move toward stability.
          </p>
          <div className="button-row">
            <ActionButton href={startHereHref}>Start Here</ActionButton>
            <ActionButton href={exploreResourcesHref} variant="secondary">
              Explore Resources
            </ActionButton>
          </div>
        </div>

        <div aria-hidden="true" className="pathway-hero-visual" />
      </div>

      <AudienceSelector />
    </section>
  );
}

function AudienceSelector() {
  return (
    <form
      className="pathway-hero-selector"
      onSubmit={(event) => {
        event.preventDefault();
        const select = event.currentTarget.elements.namedItem(
          "pathway-audience",
        ) as HTMLSelectElement | null;

        if (select?.value) {
          navigateToPathwayHref(select.value);
        }
      }}
    >
      <div className="pathway-hero-selector-inner">
        <label
          className="pathway-hero-selector-label"
          htmlFor="pathway-audience"
        >
          I am a(n)
        </label>
        <select
          className="pathway-hero-select"
          id="pathway-audience"
          name="pathway-audience"
        >
          {audienceOptions.map((option) => (
            <option key={option.label} value={option.href}>
              {option.label}
            </option>
          ))}
        </select>
        <button className="btn btn-accent" type="submit">
          Go
        </button>
      </div>
    </form>
  );
}
