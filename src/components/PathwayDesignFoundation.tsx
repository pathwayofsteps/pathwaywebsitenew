import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  HTMLAttributes,
  MouseEvent,
  ReactNode,
} from "react";
import {
  isPathwayInternalHref,
  navigateToPathwayHref,
} from "../pathwayRoutes";

const supportCards = [
  {
    badge: "Career",
    title: "Career Foundations",
    description:
      "Calm structure for job readiness, next-step planning, and practical confidence building.",
  },
  {
    badge: "Housing",
    title: "Housing Guidance",
    description:
      "Supportive content patterns for timelines, options, and service navigation without overload.",
  },
  {
    badge: "Education",
    title: "Education Access",
    description:
      "Clear pathways for applications, financial aid information, and milestone-based progress.",
  },
  {
    badge: "Mentorship",
    title: "Mentorship",
    description:
      "Warm, trustworthy surfaces for connection, encouragement, and simple calls to action.",
  },
];

const tokenHighlights = [
  {
    label: "Page Background",
    value: "Soft blue-white canvas",
    helper: "Use `page-bg` to keep the full site gentle, bright, and spacious.",
  },
  {
    label: "Section Spacing",
    value: "Large vertical rhythm",
    helper: "Use `section-space` to prevent dense, stressful layouts on long pages.",
  },
  {
    label: "Action Language",
    value: "Large rounded buttons",
    helper: "Buttons stay obvious on mobile and maintain strong contrast for clarity.",
  },
];

function cx(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

function shouldHandleInternalLink(event: MouseEvent<HTMLAnchorElement>) {
  return (
    event.button === 0 &&
    !event.defaultPrevented &&
    !event.metaKey &&
    !event.altKey &&
    !event.ctrlKey &&
    !event.shiftKey
  );
}

export const pathwayTheme = {
  colors: {
    page: "var(--color-page)",
    surface: "var(--color-surface)",
    surfaceSoft: "var(--color-surface-soft)",
    text: "var(--color-text)",
    textMuted: "var(--color-text-muted)",
    primary: "var(--color-primary)",
    link: "var(--color-link)",
  },
  spacing: {
    section: "var(--space-section-block)",
    content: "var(--space-7)",
    button: "var(--space-5)",
  },
  radii: {
    card: "var(--radius-md)",
    control: "var(--radius-pill)",
  },
  shadows: {
    section: "var(--shadow-soft)",
    card: "var(--shadow-card)",
  },
  classes: {
    pageBackground: "page-bg",
    sectionSpacing: "section-space",
    headingDisplay: "heading-display",
    headingLarge: "heading-lg",
    bodyText: "body-md",
    primaryButton: "btn btn-primary",
    secondaryButton: "btn btn-secondary",
    card: "card",
    badge: "badge",
    link: "link-inline",
  },
} as const;

export function PathwayPage({ children }: { children: ReactNode }) {
  return (
    <div className="page-bg">
      <div className="site-shell stack-xl">{children}</div>
    </div>
  );
}

type SectionProps = HTMLAttributes<HTMLElement> & {
  eyebrow?: string;
  title: string;
  description?: string;
  aside?: ReactNode;
};

export function FoundationSection({
  className,
  eyebrow,
  title,
  description,
  aside,
  children,
  ...props
}: SectionProps) {
  return (
    <section className={cx("section-space", className)} {...props}>
      <div className="section-panel stack-lg">
        <div className="section-heading">
          <div className="stack-sm max-readable">
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h2 className="heading-lg">{title}</h2>
            {description ? <p className="body-md">{description}</p> : null}
          </div>
          {aside ? <div>{aside}</div> : null}
        </div>
        {children}
      </div>
    </section>
  );
}

type ActionButtonProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  variant?: "primary" | "secondary";
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className" | "href">;

export function ActionButton({
  children,
  className,
  href,
  variant = "primary",
  ...props
}: ActionButtonProps) {
  const buttonClassName = cx(
    "btn",
    variant === "primary" ? "btn-primary" : "btn-secondary",
    className,
  );

  if (href) {
    const anchorProps = props as Omit<
      AnchorHTMLAttributes<HTMLAnchorElement>,
      "children" | "className" | "href"
    >;

    return (
      <PathwayLink className={buttonClassName} href={href} {...anchorProps}>
        {children}
      </PathwayLink>
    );
  }

  const buttonProps = props as Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "children" | "className"
  >;

  return (
    <button className={buttonClassName} type="button" {...buttonProps}>
      {children}
    </button>
  );
}

type PathwayLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
};

export function PathwayLink({
  children,
  href,
  onClick,
  target,
  download,
  ...props
}: PathwayLinkProps) {
  const isInternalHref = isPathwayInternalHref(href);

  return (
    <a
      href={href}
      target={target}
      download={download}
      onClick={(event) => {
        onClick?.(event);

        if (!isInternalHref || target === "_blank" || download) {
          return;
        }

        if (!shouldHandleInternalLink(event)) {
          return;
        }

        event.preventDefault();
        navigateToPathwayHref(href);
      }}
      {...props}
    >
      {children}
    </a>
  );
}

export function Badge({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span className={cx("badge", className)} {...props}>
      {children}
    </span>
  );
}

type CardProps = HTMLAttributes<HTMLDivElement> & {
  badge?: string;
  title: string;
  description: string;
  footer?: ReactNode;
};

export function Card({
  badge,
  title,
  description,
  footer,
  className,
  ...props
}: CardProps) {
  return (
    <article className={cx("card stack-md", className)} {...props}>
      {badge ? <Badge>{badge}</Badge> : null}
      <div className="stack-sm">
        <h3 className="heading-md">{title}</h3>
        <p className="body-md">{description}</p>
      </div>
      {footer ? <div>{footer}</div> : null}
    </article>
  );
}

type TextLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
};

export function TextLink({
  children,
  className,
  ...props
}: TextLinkProps) {
  return (
    <PathwayLink className={cx("link-inline", className)} {...props}>
      {children}
    </PathwayLink>
  );
}

export function PathwayDesignFoundation() {
  return (
    <PathwayPage>
      <section className="section-space">
        <div className="section-panel hero-panel stack-lg">
          <div className="stack-md max-readable">
            <Badge>Pathway Design Foundation</Badge>
            <p className="eyebrow">Supportive, calm, and easy to trust</p>
            <h1 className="heading-display">
              A blue-and-white system built for people navigating major life
              transitions.
            </h1>
            <p className="body-lg">
              This foundation keeps the experience clear and reassuring with
              generous spacing, readable typography, soft shadows, rounded
              surfaces, and large actions that feel steady instead of corporate.
            </p>
          </div>
          <div className="button-row">
            <ActionButton href="#components">Primary Button</ActionButton>
            <ActionButton href="#tokens" variant="secondary">
              Secondary Button
            </ActionButton>
          </div>
        </div>
      </section>

      <FoundationSection
        id="tokens"
        eyebrow="Design Direction"
        title="Core tokens and reusable classes"
        description="The palette stays bright and nonprofit-friendly while preserving enough contrast for stressful, information-heavy moments."
      >
        <div className="card-grid">
          {tokenHighlights.map((item) => (
            <Card
              key={item.label}
              badge={item.label}
              title={item.value}
              description={item.helper}
            />
          ))}
        </div>
        <div className="note-surface stack-sm">
          <h3 className="heading-md">Foundation classes</h3>
          <p className="body-md">
            Use <code>page-bg</code>, <code>section-space</code>,{" "}
            <code>heading-display</code>, <code>heading-lg</code>,{" "}
            <code>body-md</code>, <code>btn-primary</code>,{" "}
            <code>btn-secondary</code>, <code>card</code>, <code>badge</code>,
            and <code>link-inline</code> as the baseline system.
          </p>
        </div>
      </FoundationSection>

      <FoundationSection
        eyebrow="Typography"
        title="Readable hierarchy for overwhelmed visitors"
        description="Fraunces provides warmth and dignity in headings, while Source Sans 3 keeps paragraphs calm and highly legible."
      >
        <div className="split-layout">
          <div className="surface-soft stack-md">
            <p className="eyebrow">Display Heading</p>
            <h2 className="heading-display heading-display-compact">
              Clear guidance starts with calm structure.
            </h2>
          </div>
          <div className="surface-soft stack-md">
            <p className="eyebrow">Body Text</p>
            <p className="body-md">
              Every paragraph is sized for comfortable reading and scanning on
              smaller screens. Inline actions remain obvious through{" "}
              <TextLink href="#components">accessible link styling</TextLink>{" "}
              rather than color alone.
            </p>
          </div>
        </div>
      </FoundationSection>

      <FoundationSection
        id="components"
        eyebrow="Reusable Components"
        title="Buttons, cards, badges, and layout wrappers"
        description="These primitives are intended to be reused throughout future pages without changing the tone of the brand."
      >
        <div className="card-grid">
          {supportCards.map((card) => (
            <Card
              key={card.title}
              badge={card.badge}
              title={card.title}
              description={card.description}
              footer={<ActionButton variant="secondary">Learn More</ActionButton>}
            />
          ))}
        </div>
        <div className="divider" />
        <div className="split-layout">
          <div className="surface-soft stack-md">
            <p className="eyebrow">Buttons</p>
            <div className="button-row">
              <ActionButton>Get Support</ActionButton>
              <ActionButton variant="secondary">Explore Services</ActionButton>
            </div>
          </div>
          <div className="surface-soft stack-md">
            <p className="eyebrow">Badges and Links</p>
            <div className="stack-sm">
              <div className="cluster">
                <Badge>Trusted</Badge>
                <Badge>Welcoming</Badge>
                <Badge>Accessible</Badge>
              </div>
              <p className="body-md">
                Supporting actions can stay quieter with{" "}
                <TextLink href="#tokens">clean inline links</TextLink> that feel
                consistent with the rest of the interface.
              </p>
            </div>
          </div>
        </div>
      </FoundationSection>
    </PathwayPage>
  );
}
