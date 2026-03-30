export const PATHWAY_ROUTES = {
  home: "/",
  startHere: "/start-here",
  resources: "/resources",
  howItWorks: "/how-it-works",
  programs: "/programs",
  getInvolved: "/get-involved",
  about: "/about",
} as const;

export const PATHWAY_RESOURCE_ROUTES = {
  housing: `${PATHWAY_ROUTES.resources}#housing-and-shelter`,
  mentalHealth: `${PATHWAY_ROUTES.resources}#mental-health-support`,
  college: `${PATHWAY_ROUTES.resources}#college-and-scholarships`,
  trade: `${PATHWAY_ROUTES.resources}#trade-career-training`,
  military: `${PATHWAY_ROUTES.resources}#military-guidance`,
} as const;

export const PATHWAY_GET_INVOLVED_ROUTES = {
  volunteer: `${PATHWAY_ROUTES.getInvolved}#volunteer`,
  partner: `${PATHWAY_ROUTES.getInvolved}#partner`,
  donate: `${PATHWAY_ROUTES.getInvolved}#donate`,
} as const;

const PATHWAY_NAVIGATION_EVENT = "pathway:navigate";

export function normalizePathname(pathname: string) {
  if (!pathname) {
    return PATHWAY_ROUTES.home;
  }

  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }

  return pathname;
}

export function getPathwayLocation() {
  if (typeof window === "undefined") {
    return {
      pathname: PATHWAY_ROUTES.home,
      hash: "",
    };
  }

  return {
    pathname: normalizePathname(window.location.pathname),
    hash: decodeURIComponent(window.location.hash.slice(1)),
  };
}

export function subscribeToPathwayLocationChange(callback: () => void) {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  window.addEventListener("popstate", callback);
  window.addEventListener("hashchange", callback);
  window.addEventListener(PATHWAY_NAVIGATION_EVENT, callback);

  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener("hashchange", callback);
    window.removeEventListener(PATHWAY_NAVIGATION_EVENT, callback);
  };
}

export function isPathwayInternalHref(href: string) {
  if (!href) {
    return false;
  }

  if (href.startsWith("#")) {
    return true;
  }

  if (/^[a-zA-Z][a-zA-Z\d+.-]*:/.test(href)) {
    return false;
  }

  return href.startsWith("/");
}

export function navigateToPathwayHref(
  href: string,
  options?: { replace?: boolean },
) {
  if (typeof window === "undefined") {
    return;
  }

  if (!isPathwayInternalHref(href)) {
    window.location.assign(href);
    return;
  }

  const currentPathname = normalizePathname(window.location.pathname);
  const baseHref = `${window.location.origin}${currentPathname}`;
  const nextUrl = new URL(href, baseHref);
  const nextPathname = normalizePathname(nextUrl.pathname);
  const nextHash = nextUrl.hash;
  const nextHref = `${nextPathname}${nextHash}`;
  const currentHref = `${currentPathname}${window.location.hash}`;

  if (nextHref !== currentHref) {
    const navigationMethod = options?.replace ? "replaceState" : "pushState";
    window.history[navigationMethod](null, "", nextHref);
  }

  window.dispatchEvent(new Event(PATHWAY_NAVIGATION_EVENT));
}
