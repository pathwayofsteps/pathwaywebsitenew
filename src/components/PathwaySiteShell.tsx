import {
  useEffect,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import {
  ActionButton,
  PathwayLink,
  PathwayPage,
  TextLink,
} from "./PathwayDesignFoundation";
import { PATHWAY_ROUTES, normalizePathname } from "../pathwayRoutes";

const navigationItems = [
  { label: "Start Here", href: PATHWAY_ROUTES.startHere },
  { label: "Resources", href: PATHWAY_ROUTES.resources },
  { label: "How It Works", href: PATHWAY_ROUTES.howItWorks },
  { label: "Programs", href: PATHWAY_ROUTES.programs },
  { label: "Get Involved", href: PATHWAY_ROUTES.getInvolved },
  { label: "About", href: PATHWAY_ROUTES.about },
] as const;

function cx(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

function useMediaQuery(query: string) {
  const getMatches = () =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false;
  const [matches, setMatches] = useState(getMatches);

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    const onChange = (event: MediaQueryListEvent) => setMatches(event.matches);

    setMatches(mediaQuery.matches);

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", onChange);
      return () => mediaQuery.removeEventListener("change", onChange);
    }

    mediaQuery.addListener(onChange);
    return () => mediaQuery.removeListener(onChange);
  }, [query]);

  return matches;
}

function getCurrentPathname() {
  return typeof window !== "undefined"
    ? normalizePathname(window.location.pathname)
    : PATHWAY_ROUTES.home;
}

type PageContainerProps = HTMLAttributes<HTMLElement> & {
  children?: ReactNode;
};

export function PageContainer({
  children,
  className,
  style,
  ...props
}: PageContainerProps) {
  return (
    <main
      id="main-content"
      className={cx("section-space page-container", className)}
      style={style}
      {...props}
    >
      {children}
    </main>
  );
}

function PathwayWordmark() {
  return (
    <PathwayLink
      href={PATHWAY_ROUTES.home}
      aria-label="Pathway home"
      className="shell-wordmark"
    >
      <span aria-hidden="true" className="shell-wordmark-mark">
        P
      </span>
      <span className="shell-wordmark-copy">
        <span className="heading-md shell-wordmark-title">Pathway</span>
        <span className="body-sm shell-wordmark-tagline">
          Steady support through life transitions
        </span>
      </span>
    </PathwayLink>
  );
}

function DesktopNavigation() {
  const currentPath = getCurrentPathname();

  return (
    <nav aria-label="Primary">
      <ul className="shell-nav-list">
        {navigationItems.map((item) => (
          <li key={item.label}>
            <PathwayLink
              href={item.href}
              aria-current={currentPath === item.href ? "page" : undefined}
              className={cx(
                "shell-nav-link",
                currentPath === item.href && "shell-nav-link-active",
              )}
            >
              {item.label}
            </PathwayLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

type MobileNavigationProps = {
  isOpen: boolean;
  onToggle: () => void;
  onNavigate: () => void;
};

function MobileNavigation({
  isOpen,
  onToggle,
  onNavigate,
}: MobileNavigationProps) {
  const currentPath = getCurrentPathname();

  return (
    <div className="stack-md">
      <div className="shell-mobile-top">
        <PathwayWordmark />
        <ActionButton
          aria-controls="pathway-mobile-nav"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={onToggle}
          variant="secondary"
        >
          {isOpen ? "Close" : "Menu"}
        </ActionButton>
      </div>

      {isOpen ? (
        <nav id="pathway-mobile-nav" aria-label="Mobile primary">
          <ul className="shell-mobile-list">
            {navigationItems.map((item) => (
              <li key={item.label}>
                <PathwayLink
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={currentPath === item.href ? "page" : undefined}
                  className={cx(
                    "shell-mobile-link",
                    currentPath === item.href && "shell-mobile-link-active",
                  )}
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true">+</span>
                </PathwayLink>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </div>
  );
}

function Header({ isMobile }: { isMobile: boolean }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMobile) {
      setIsMenuOpen(false);
    }
  }, [isMobile]);

  return (
    <header className="section-space shell-header">
      <a href="#main-content" className="shell-skip-link">
        Skip to main content
      </a>
      <div className="section-panel shell-header-bar">
        {isMobile ? (
          <MobileNavigation
            isOpen={isMenuOpen}
            onNavigate={() => setIsMenuOpen(false)}
            onToggle={() => setIsMenuOpen((open) => !open)}
          />
        ) : (
          <div className="shell-header-desktop">
            <PathwayWordmark />
            <DesktopNavigation />
          </div>
        )}
      </div>
    </header>
  );
}

function Footer({ isMobile }: { isMobile: boolean }) {
  const currentPath = getCurrentPathname();

  return (
    <footer className="section-space">
      <div className="section-panel shell-footer-panel">
        <div className={cx("shell-footer-grid", isMobile && "shell-footer-grid-mobile")}>
          <div className="shell-footer-group">
            <p className="eyebrow">Mission</p>
            <h2 className="heading-md shell-footer-mission">
              Clear steps, steady support, and practical guidance for change.
            </h2>
            <p className="body-md shell-footer-text">
              Pathway helps people move through life transitions with career
              foundations, housing guidance, education access, and mentorship
              that feel calm, clear, and possible.
            </p>
          </div>

          <div className="shell-footer-group">
            <p className="eyebrow">Contact</p>
            <TextLink href="mailto:duncancmacmillan999@gmail.com">
              duncancmacmillan999@gmail.com
            </TextLink>
            <TextLink
              href="https://instagram.com/pathwayofsteps"
              rel="noreferrer"
              target="_blank"
            >
              @pathwayofsteps
            </TextLink>
          </div>

          <div className="shell-footer-group">
            <p className="eyebrow">Navigation</p>
            <nav aria-label="Footer">
              <ul className="shell-footer-nav">
                {navigationItems.map((item) => (
                  <li key={item.label}>
                    <TextLink
                      href={item.href}
                      aria-current={currentPath === item.href ? "page" : undefined}
                      className={cx(
                        currentPath === item.href && "shell-footer-link-active",
                      )}
                    >
                      {item.label}
                    </TextLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}

type PathwaySiteShellProps = {
  children?: ReactNode;
  mainClassName?: string;
  mainStyle?: CSSProperties;
};

export function PathwaySiteShell({
  children,
  mainClassName,
  mainStyle,
}: PathwaySiteShellProps) {
  const isMobile = useMediaQuery("(max-width: 860px)");

  return (
    <PathwayPage>
      <Header isMobile={isMobile} />
      <PageContainer className={mainClassName} style={mainStyle}>
        {children}
      </PageContainer>
      <Footer isMobile={isMobile} />
    </PathwayPage>
  );
}
