import { useEffect, useState } from "react";
import { PathwayAboutPage } from "./components/PathwayAboutPage";
import { PathwayGetInvolvedPage } from "./components/PathwayGetInvolvedPage";
import { PathwayHomePage } from "./components/PathwayHomePage";
import { PathwayHowItWorksPage } from "./components/PathwayHowItWorksPage";
import { PathwayProgramsPathwaysPage } from "./components/PathwayProgramsPathwaysPage";
import { PathwayResourcesPage } from "./components/PathwayResourcesPage";
import { PathwayStartHerePage } from "./components/PathwayStartHerePage";
import {
  PATHWAY_ROUTES,
  getPathwayLocation,
  subscribeToPathwayLocationChange,
} from "./pathwayRoutes";

export default function App() {
  const [location, setLocation] = useState(getPathwayLocation);

  useEffect(() => {
    return subscribeToPathwayLocationChange(() => {
      setLocation(getPathwayLocation());
    });
  }, []);

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      return;
    }

    requestAnimationFrame(() => {
      const target = document.getElementById(location.hash);
      target?.scrollIntoView({ block: "start" });
    });
  }, [location.hash, location.pathname]);

  switch (location.pathname) {
    case PATHWAY_ROUTES.startHere:
      return <PathwayStartHerePage />;
    case PATHWAY_ROUTES.resources:
      return <PathwayResourcesPage />;
    case PATHWAY_ROUTES.howItWorks:
      return <PathwayHowItWorksPage />;
    case PATHWAY_ROUTES.programs:
      return <PathwayProgramsPathwaysPage />;
    case PATHWAY_ROUTES.getInvolved:
      return <PathwayGetInvolvedPage />;
    case PATHWAY_ROUTES.about:
      return <PathwayAboutPage />;
    case PATHWAY_ROUTES.home:
    default:
      return <PathwayHomePage />;
  }
}
