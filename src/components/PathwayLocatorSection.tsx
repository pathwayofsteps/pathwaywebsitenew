import { useState } from "react";
import { PATHWAY_ROUTES, navigateToPathwayHref } from "../pathwayRoutes";

const sectionStyles = `
  .pathway-locator {
    padding-block: 1.75rem;
    padding-inline: var(--gutter);
    background: var(--color-surface-soft);
    border-bottom: 1px solid var(--color-border);
  }

  .pathway-locator-inner {
    width: min(var(--container), 100%);
    margin-inline: auto;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 1rem;
  }

  .pathway-locator-label {
    margin: 0;
    color: var(--color-heading);
    font-family: var(--font-display);
    font-size: clamp(1.3rem, 2.4vw, 1.8rem);
    font-weight: 700;
    line-height: 1.2;
  }

  .pathway-locator-field {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    min-width: 16rem;
    min-height: 3rem;
    padding: 0 0.9rem;
    border: 1px solid var(--color-border-strong);
    background: #ffffff;
  }

  .pathway-locator-input {
    width: 100%;
    border: 0;
    background: transparent;
    color: var(--color-text);
    font-family: var(--font-body);
    font-size: 1rem;
  }

  .pathway-locator-input:focus {
    outline: none;
  }

  .pathway-locator-field:focus-within {
    outline: 3px solid var(--color-accent);
    outline-offset: 2px;
  }

  @media (max-width: 640px) {
    .pathway-locator-inner {
      justify-content: stretch;
    }

    .pathway-locator-field {
      min-width: 0;
      flex: 1 1 100%;
    }
  }
`;

function PinIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="var(--color-primary)"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function PathwayLocatorSection() {
  const [zip, setZip] = useState("");

  return (
    <section aria-labelledby="pathway-locator-title" className="pathway-locator">
      <style>{sectionStyles}</style>

      <form
        className="pathway-locator-inner"
        onSubmit={(event) => {
          event.preventDefault();
          const trimmed = zip.trim();
          navigateToPathwayHref(
            trimmed
              ? `${PATHWAY_ROUTES.resources}#housing-and-shelter`
              : PATHWAY_ROUTES.resources,
          );
        }}
      >
        <h2 id="pathway-locator-title" className="pathway-locator-label">
          <label htmlFor="pathway-zip">Find Support Near You</label>
        </h2>

        <div className="pathway-locator-field">
          <PinIcon />
          <input
            className="pathway-locator-input"
            id="pathway-zip"
            inputMode="numeric"
            name="zip"
            onChange={(event) => setZip(event.target.value)}
            placeholder="Enter ZIP"
            value={zip}
          />
        </div>

        <button className="btn btn-primary" type="submit">
          Find Resources
        </button>
      </form>
    </section>
  );
}
