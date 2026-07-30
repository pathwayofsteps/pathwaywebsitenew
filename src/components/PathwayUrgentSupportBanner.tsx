type UrgentAction = {
  label: string;
  detail: string;
  href: string;
};

const urgentActions: UrgentAction[] = [
  {
    label: "Call or text 988",
    detail: "Suicide & Crisis Lifeline",
    href: "tel:988",
  },
  {
    label: "Text HOME to 741741",
    detail: "Crisis Text Line",
    href: "sms:741741?body=HOME",
  },
  {
    label: "Call 911",
    detail: "If you are in immediate danger",
    href: "tel:911",
  },
];

const sectionStyles = `
  .pathway-urgent-banner {
    display: grid;
    gap: var(--space-5);
    padding: clamp(1.25rem, 3vw, 1.75rem);
    border-radius: 0;
    border: 0;
    border-left: 8px solid var(--color-accent);
    background: var(--color-primary-dark);
    box-shadow: none;
  }

  .pathway-urgent-banner .eyebrow {
    color: var(--color-accent);
  }

  .pathway-urgent-banner .heading-md {
    color: #ffffff;
  }

  .pathway-urgent-banner .body-md {
    color: rgba(255, 255, 255, 0.82);
  }

  .pathway-urgent-copy {
    max-width: 62ch;
  }

  .pathway-urgent-title,
  .pathway-urgent-body {
    margin: 0;
  }

  .pathway-urgent-actions {
    display: grid;
    gap: 0.9rem;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .pathway-urgent-action {
    display: grid;
  }

  .pathway-urgent-link {
    display: grid;
    gap: 0.4rem;
    min-height: 100%;
    padding: 1rem 1rem 1.05rem;
    border-radius: 0;
    border: 2px solid #ffffff;
    background: transparent;
    color: #ffffff;
    text-decoration: none;
    box-shadow: none;
  }

  .pathway-urgent-link:hover,
  .pathway-urgent-link:focus-visible {
    background: #ffffff;
    color: var(--color-primary-dark);
  }

  .pathway-urgent-link:hover .pathway-urgent-link-detail,
  .pathway-urgent-link:focus-visible .pathway-urgent-link-detail {
    color: var(--color-primary-dark);
  }

  .pathway-urgent-link-label,
  .pathway-urgent-link-detail {
    margin: 0;
  }

  .pathway-urgent-link-label {
    font-size: 1rem;
    font-weight: 700;
    line-height: 1.35;
  }

  .pathway-urgent-link-detail {
    color: rgba(255, 255, 255, 0.82);
    font-size: 0.94rem;
    line-height: 1.45;
  }

  @media (max-width: 900px) {
    .pathway-urgent-actions {
      grid-template-columns: 1fr;
    }
  }
`;

export function PathwayUrgentSupportBanner() {
  return (
    <aside
      className="section-space"
      aria-labelledby="pathway-urgent-support-title"
    >
      <style>{sectionStyles}</style>

      <div className="pathway-urgent-banner">
        <div className="pathway-urgent-copy stack-sm">
          <p className="eyebrow">Urgent support</p>
          <h2 id="pathway-urgent-support-title" className="heading-md pathway-urgent-title">
            If you need immediate support, you are not alone.
          </h2>
          <p className="body-md pathway-urgent-body">
            If right now feels hard, these resources can help you reach someone
            quickly.
          </p>
        </div>

        <ul className="pathway-urgent-actions">
          {urgentActions.map((action) => (
            <li key={action.label} className="pathway-urgent-action">
              <a href={action.href} className="pathway-urgent-link">
                <p className="pathway-urgent-link-label">{action.label}</p>
                <p className="pathway-urgent-link-detail">{action.detail}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
