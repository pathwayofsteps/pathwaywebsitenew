import { PathwayLink } from "./PathwayDesignFoundation";

export type PathwayValueTile = {
  title: string;
  summary: string;
  points: string[];
  linkLabel: string;
  href: string;
};

const tileStyles = `
  .pathway-value-grid {
    display: grid;
    gap: 0.9rem;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .pathway-value-item {
    position: relative;
  }

  .pathway-value-tile {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 5.5rem;
    height: 100%;
    padding: 1rem 1.15rem;
    border: 1px solid var(--color-border);
    border-top: 4px solid var(--color-accent);
    background: #ffffff;
    color: var(--color-heading);
    font-family: var(--font-display);
    font-size: 1.15rem;
    font-weight: 700;
    letter-spacing: -0.017em;
    line-height: 1.25;
    text-align: center;
    text-decoration: none;
  }

  .pathway-value-tile::after {
    content: "";
    position: absolute;
    inset: auto auto 0.6rem 50%;
    transform: translateX(-50%);
    width: 1.35rem;
    height: 2px;
    background: var(--color-border-strong);
  }

  .pathway-value-item:hover .pathway-value-tile,
  .pathway-value-item:focus-within .pathway-value-tile {
    background: var(--color-primary);
    border-color: var(--color-primary);
    border-top-color: var(--color-accent);
    color: #ffffff;
  }

  .pathway-value-item:hover .pathway-value-tile::after,
  .pathway-value-item:focus-within .pathway-value-tile::after {
    background: rgba(255, 255, 255, 0.7);
  }

  /* The hover card itself. */
  .pathway-value-card {
    position: absolute;
    top: calc(100% + 0.5rem);
    left: 0;
    z-index: 30;
    width: max(100%, 19rem);
    padding: 1.1rem 1.2rem 1.2rem;
    border: 1px solid var(--color-border);
    border-top: 4px solid var(--color-primary);
    background: #ffffff;
    box-shadow: 0 12px 30px rgba(0, 58, 93, 0.18);
    text-align: left;
  }

  .pathway-value-card-summary {
    margin: 0 0 0.7rem;
    color: var(--color-text);
    font-size: 0.95rem;
    line-height: 1.55;
  }

  .pathway-value-card-list {
    margin: 0 0 0.85rem;
    padding: 0;
    list-style: none;
    display: grid;
    gap: 0.4rem;
  }

  .pathway-value-card-list li {
    position: relative;
    padding-left: 1.05rem;
    color: var(--color-text-muted);
    font-size: 0.9rem;
    line-height: 1.5;
  }

  .pathway-value-card-list li::before {
    content: "";
    position: absolute;
    top: 0.55em;
    left: 0;
    width: 0.45rem;
    height: 0.45rem;
    background: var(--color-accent);
  }

  .pathway-value-card-link {
    display: inline-block;
    color: var(--color-primary);
    font-family: var(--font-display);
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }

  /* Tiles in the right-hand column open leftwards so the card stays on screen. */
  .pathway-value-item:nth-child(even) .pathway-value-card {
    left: auto;
    right: 0;
  }

  /* On pointer devices the card is hover/focus-only. Touch devices get it
     inline underneath instead, since there is no hover state there. */
  @media (hover: hover) and (pointer: fine) {
    .pathway-value-card {
      opacity: 0;
      visibility: hidden;
      transform: translateY(-0.35rem);
      transition:
        opacity 140ms ease,
        transform 140ms ease,
        visibility 140ms;
    }

    .pathway-value-item:hover .pathway-value-card,
    .pathway-value-item:focus-within .pathway-value-card {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }
  }

  @media not all and (hover: hover) {
    .pathway-value-item {
      display: grid;
    }

    .pathway-value-card {
      position: static;
      width: auto;
      margin-top: -1px;
      box-shadow: none;
      border-top-width: 1px;
    }
  }

  @media (max-width: 560px) {
    .pathway-value-grid {
      grid-template-columns: 1fr;
    }

    .pathway-value-card {
      left: 0;
      right: 0;
      width: auto;
    }
  }
`;

type PathwayValueTilesProps = {
  tiles: PathwayValueTile[];
  label: string;
};

export function PathwayValueTiles({ tiles, label }: PathwayValueTilesProps) {
  return (
    <div className="pathway-value-grid" role="list" aria-label={label}>
      <style>{tileStyles}</style>

      {tiles.map((tile) => {
        const cardId = `pathway-value-${tile.title.toLowerCase().replace(/\s+/g, "-")}`;

        return (
          <div className="pathway-value-item" key={tile.title} role="listitem">
            <PathwayLink
              className="pathway-value-tile"
              href={tile.href}
              aria-describedby={cardId}
            >
              {tile.title}
            </PathwayLink>

            <div className="pathway-value-card" id={cardId}>
              <p className="pathway-value-card-summary">{tile.summary}</p>
              <ul className="pathway-value-card-list">
                {tile.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <span aria-hidden="true" className="pathway-value-card-link">
                {tile.linkLabel} →
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
