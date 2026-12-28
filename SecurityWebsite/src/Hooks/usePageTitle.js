// src/Hooks/usePageTitle.js
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_ORIGIN = "https://wegoproltd.co.uk";

const ROUTE_TITLES = {
  "/": "Wego Pro Services",
  "/about-us": "About Us",
  "/contact-us": "Contact Us",
  "/coverage": "Coverage Areas",
  "/social-values": "Social Values",
  "/accreditation-and-membership": "Accreditations & Memberships",
  "/services": "All Services",
  "/services/construction-security": "Construction Security",
  "/services/cleaning-services": "Cleaning Services",
  "/services/event-security": "Event Security",
  "/services/reception-and-concierge": "Reception & Concierge",
  "/services/gate-house-security": "Gate House Security",
  "/services/healthcare-security": "Healthcare Security",
  "/services/cctv-solar-tower": "CCTV Solar Tower",
  "/services/meter-reading": "Meter Reading for Properties",
  "/services/theatres-halls-security": "Theatres & Halls Security",
  "/services/waking-watch-fire-marshals": "Waking Watch & Fire Marshals",
  "/services/school-college-security": "School & College Security",
  "/services/eviction-and-bailiffs": "Evictions & Bailiffs",
};

const normalizePath = (pathname) => {
  const collapsed = pathname.replace(/\/{2,}/g, "/").toLowerCase();
  const trimmed =
    collapsed.length > 1 ? collapsed.replace(/\/+$/, "") : collapsed;
  if (trimmed === "/home") return "/";
  return trimmed;
};

const usePageTitle = () => {
  const location = useLocation();

  useEffect(() => {
    const normalizedPath = normalizePath(location.pathname);
    const isKnownRoute = Object.prototype.hasOwnProperty.call(
      ROUTE_TITLES,
      normalizedPath,
    );

    document.title = isKnownRoute
      ? ROUTE_TITLES[normalizedPath]
      : "Wego Pro Services";

    // Remove any noindex meta left by 404 route when navigating to a valid route
    const existingRobots = document.head.querySelector('meta[name="robots"]');
    if (existingRobots && isKnownRoute) {
      existingRobots.remove();
    }

    // Maintain a single absolute canonical <link> in <head> for known indexable routes
    let canonicalLink = document.head.querySelector('link[rel="canonical"]');
    if (isKnownRoute) {
      const canonicalHref = `${SITE_ORIGIN}${normalizedPath}`;
      if (!canonicalLink) {
        canonicalLink = document.createElement("link");
        canonicalLink.setAttribute("rel", "canonical");
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute("href", canonicalHref);
    } else if (canonicalLink) {
      canonicalLink.remove();
    }
  }, [location.pathname]);
};

export default usePageTitle;
