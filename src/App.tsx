import { useNavigate, useLocation } from "react-router-dom";
import { useState, useRef, useEffect, createContext, lazy, Suspense, useCallback, startTransition } from "react";

const Homepage = lazy(() => import("./home/Home"));
const Registration = lazy(() => import("./pages/registration/Registration"));
const PageTransition = lazy(() => import("./transition/FireDragonTransition"));
const AboutUs = lazy(() => import("./pages/aboutus/AboutUs"));
const Contact = lazy(() => import("./pages/contact/ContactPage"));
const ComingSoon = lazy(() => import("./pages/comingSoon/ComingSoon"));

import useCanonicalUrl from "./UseCanonicalUrl";

const Events = lazy(() => import("./events/EventsHub"));
const EngineeringPage = lazy(() => import("./EngineeringDepartmentsPage"));
const SciencePage = lazy(() => import("./ScienceDepartmentsPage"));
const ManagementPage = lazy(() => import("./ManagementDepartmentsPage"));
const ArtsCommercePage = lazy(() => import("./ArtsCommerceDepartmentsPage"));
const LawPage = lazy(() => import("./LawDepartmentsPage"));

const routeImports = {
  aboutus: () => import("./pages/aboutus/AboutUs"),
  contact: () => import("./pages/contact/ContactPage"),
  comingSoon: () => import("./pages/comingSoon/ComingSoon"),
  events: () => import("./events/EventsHub"),
  register: () => import("./pages/registration/Registration"),
  brochure: () => import("./pages/brochure/Brochure"),
  sponsors: () => import("./pages/sponsers/Sponers"),
  mediaPartners: () => import("./pages/mediaPartners/MediaPartners"),
  gallery: () => import("./pages/gallery/Gallery"),
  schools: () => import("./events/EventsHub"),
  "school-of-engineering": () => import("./EngineeringDepartmentsPage"),
  "school-of-science": () => import("./ScienceDepartmentsPage"),
  "school-of-management": () => import("./ManagementDepartmentsPage"),
  "school-of-arts-and-commerce": () => import("./ArtsCommerceDepartmentsPage"),
  "school-of-law": () => import("./LawDepartmentsPage"),
};

const routeCache = new Map<string, Promise<unknown>>();
function preloadRoute(path: string) {
  const cleanPath = path.split("?")[0].replace(/^\/|\/$/g, "");
  const key = cleanPath as keyof typeof routeImports;
  if (!(key in routeImports)) return Promise.resolve();
  if (!routeCache.has(key)) routeCache.set(key, routeImports[key]().catch(error => {routeCache.delete(key); throw error}));
  return routeCache.get(key)!;
}

export const navContext = createContext<{ goToPage?: (page: string) => void; preloadPage?: (page: string) => void }>(
  {}
);

const Brochure = lazy(() => import("./pages/brochure/Brochure"));
const Sponsors = lazy(() => import("./pages/sponsers/Sponers"));
const MediaPatners = lazy(() => import("./pages/mediaPartners/MediaPartners"));
const Gallery = lazy(() => import("./pages/gallery/Gallery"));

export default function App() {
  useCanonicalUrl("https://supragna2k27.in");
  const navigate = useNavigate();
  const location = useLocation();

  const pageList = [
    "home",
    "register",
    "events",
    "aboutus",
    "contact",
    "brochure",
    "sponsors",
    "mediaPartners",
    // "gallery", // ponytail: parked until event photos/videos arrive; uncomment here + nav.ts + sitemap.xml
    "schools",
    "school-of-engineering",
    "school-of-science",
    "school-of-management",
    "school-of-arts-and-commerce",
    "school-of-law",
  ];

  const [currentPage, setCurrentPage] = useState<
    (typeof pageList)[number] | "comingSoon"
  >(() => {
    const rawPath = location.pathname.split("?")[0].replace(/^\/|\/$/g, "");
    return rawPath === ""
      ? "home"
      : pageList.includes(rawPath)
      ? (rawPath as (typeof pageList)[number])
      : "comingSoon";
  });

  const [routeError, setRouteError] = useState(false);

  const [doorPhase, setDoorPhase] = useState<
    "idle" | "closing" | "waiting" | "opening"
  >("idle");
  const [doorPLPercentageLoaded, setDoorPLPercentageLoaded] =
    useState<number>(0);

  const isPreloading = false;
  const nextRoute = useRef<string | null>(null);

  useEffect(() => {
    const rawPath = location.pathname.split("?")[0].replace(/^\/|\/$/g, "");
    setCurrentPage(
      rawPath === ""
        ? "home"
        : pageList.includes(rawPath)
        ? (rawPath as typeof currentPage)
        : "comingSoon"
    );
  }, [location.pathname]);

  const handleDoorsClosed = useCallback(async () => {
    const target = nextRoute.current;
    if (!target) return;
    setDoorPhase("waiting");
    try {
      await Promise.all([preloadRoute(target), new Promise(r => setTimeout(r, 700))]); // hold on the torii
      startTransition(() => navigate(target, {state:{startAnimation:true}}));
      window.scrollTo(0, 0);
      requestAnimationFrame(() => requestAnimationFrame(() => setDoorPhase("opening")));
    } catch {
      setRouteError(true);
      setDoorPhase("opening");
    }
    setDoorPLPercentageLoaded(100);
  }, [navigate]);

  const handleDoorsOpened = useCallback(() => {
    setDoorPhase("idle");
    nextRoute.current = null;
    setDoorPLPercentageLoaded(0);
  }, []);

  const goToPage = (path: string) => {
    const cleanPath = path.split("?")[0];
    if (doorPhase !== "idle") return;
    if (location.pathname === cleanPath) {
      if (path.includes("?") && location.search !== path.slice(path.indexOf("?"))) {
        navigate(path);
      }
      return;
    }
    setRouteError(false);
    void preloadRoute(path).catch(() => {});
    nextRoute.current = path;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      void preloadRoute(path).then(() => { startTransition(() => navigate(path)); window.scrollTo(0, 0); }).catch(() => setRouteError(true));
    } else setDoorPhase("closing");
  };

  return (
    <navContext.Provider value={{ goToPage, preloadPage: path => {void preloadRoute(path).catch(() => {})} }}>
      {routeError && <div className="route-error" role="alert">This page could not load. <button onClick={() => window.location.reload()}>Reload</button><button onClick={() => {setRouteError(false); setDoorPhase("idle"); nextRoute.current = null; navigate("/")}}>Home</button></div>}
      {doorPhase !== "idle" && <Suspense fallback={null}><PageTransition
        phase={doorPhase}
        onClosed={handleDoorsClosed}
        onOpened={handleDoorsOpened}
        percentageLoaded={doorPLPercentageLoaded}
        targetPageRef={nextRoute}
      /></Suspense>}
      <Suspense fallback={<div className="page-loading" role="status">Loading…</div>}>
      <h1 style={{ display: "none" }}>SUPRAGNA2K27</h1>

      {!isPreloading && currentPage === "home" && (
        <Homepage />
      )}

      {!isPreloading && currentPage === "register" && <Registration />}

      {!isPreloading && currentPage === "events" && <Events />}

      {!isPreloading && currentPage === "schools" && <Events />}

      {!isPreloading && currentPage === "school-of-engineering" && (
        <EngineeringPage
          onNavigateHome={() => goToPage("/")}
          onNavigateSchools={() => goToPage("/schools")}
          onNavigateSchool={(id) =>
            goToPage(
              id === "arts-commerce"
                ? "/school-of-arts-and-commerce"
                : `/school-of-${id}`
            )
          }
          onBackToSchools={() => goToPage("/schools")}
          onOpenRegister={() => goToPage("/register?school=engineering")}
          onSelectEvent={(evt, dept) =>
            goToPage(`/register?school=engineering&dept=${dept.id}&event=${evt.id}`)
          }
        />
      )}

      {!isPreloading && currentPage === "school-of-science" && (
        <SciencePage
          onNavigateHome={() => goToPage("/")}
          onNavigateSchools={() => goToPage("/schools")}
          onNavigateSchool={(id) =>
            goToPage(
              id === "arts-commerce"
                ? "/school-of-arts-and-commerce"
                : `/school-of-${id}`
            )
          }
          onBackToSchools={() => goToPage("/schools")}
          onOpenRegister={() => goToPage("/register?school=science")}
          onSelectEvent={(evt, dept) =>
            goToPage(`/register?school=science&dept=${dept.id}&event=${evt.id}`)
          }
        />
      )}

      {!isPreloading && currentPage === "school-of-management" && (
        <ManagementPage
          onNavigateHome={() => goToPage("/")}
          onNavigateSchools={() => goToPage("/schools")}
          onNavigateSchool={(id) =>
            goToPage(
              id === "arts-commerce"
                ? "/school-of-arts-and-commerce"
                : `/school-of-${id}`
            )
          }
          onBackToSchools={() => goToPage("/schools")}
          onOpenRegister={() => goToPage("/register?school=management")}
          onSelectEvent={(evt, dept) =>
            goToPage(`/register?school=management&dept=${dept.id}&event=${evt.id}`)
          }
        />
      )}

      {!isPreloading && currentPage === "school-of-arts-and-commerce" && (
        <ArtsCommercePage
          onNavigateHome={() => goToPage("/")}
          onNavigateSchools={() => goToPage("/schools")}
          onNavigateSchool={(id) =>
            goToPage(
              id === "arts-commerce"
                ? "/school-of-arts-and-commerce"
                : `/school-of-${id}`
            )
          }
          onBackToSchools={() => goToPage("/schools")}
          onOpenRegister={() => goToPage("/register?school=arts-commerce")}
          onSelectEvent={(evt, dept) =>
            goToPage(`/register?school=arts-commerce&dept=${dept.id}&event=${evt.id}`)
          }
        />
      )}

      {!isPreloading && currentPage === "school-of-law" && (
        <LawPage
          onNavigateHome={() => goToPage("/")}
          onNavigateSchools={() => goToPage("/schools")}
          onNavigateSchool={(id) =>
            goToPage(
              id === "arts-commerce"
                ? "/school-of-arts-and-commerce"
                : `/school-of-${id}`
            )
          }
          onBackToSchools={() => goToPage("/schools")}
          onOpenRegister={() => goToPage("/register?school=law")}
          onSelectEvent={(evt, dept) =>
            goToPage(`/register?school=law&dept=${dept.id}&event=${evt.id}`)
          }
        />
      )}

      {!isPreloading && currentPage === "aboutus" && <AboutUs />}
      {!isPreloading && currentPage === "contact" && <Contact />}
      {!isPreloading && currentPage === "brochure" && <Brochure />}
      {!isPreloading && currentPage === "gallery" && <Gallery />}
      {!isPreloading && currentPage === "comingSoon" && <ComingSoon />}
      {!isPreloading && currentPage === "sponsors" && <Sponsors />}
      {!isPreloading && currentPage === "mediaPartners" && <MediaPatners />}
    </Suspense>
    </navContext.Provider>
  );
}
