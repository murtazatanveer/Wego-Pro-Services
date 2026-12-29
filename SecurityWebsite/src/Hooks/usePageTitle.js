// src/Hooks/usePageTitle.js
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_ORIGIN = "https://wegoproltd.co.uk";

const ROUTE_TITLES = {
  "/": "Wego Pro LTD | UK Security Services",
  "/about-us": "About Us | Wego Pro LTD",
  "/contact-us": "Contact Us | Wego Pro LTD",
  "/coverage": "UK Coverage Areas | Wego Pro LTD",
  "/social-values": "Social Values & Sustainability | Wego Pro LTD",
  "/accreditation-and-membership": "Accreditations & Memberships | Wego Pro LTD",
  "/services": "All Security & Facilities Services | Wego Pro LTD",
  "/services/construction-security":
    "Construction Security Services UK | Wego Pro LTD",
  "/services/cleaning-services":
    "Commercial & Domestic Cleaning | Wego Pro LTD",
  "/services/event-security":
    "Event Security & Crowd Management | Wego Pro LTD",
  "/services/reception-and-concierge":
    "Reception & Concierge Security | Wego Pro LTD",
  "/services/gate-house-security":
    "Gate House Security Services UK | Wego Pro LTD",
  "/services/healthcare-security":
    "Healthcare & Hospital Security UK | Wego Pro LTD",
  "/services/cctv-solar-tower":
    "CCTV Solar Tower Surveillance UK | Wego Pro LTD",
  "/services/meter-reading":
    "Property Meter Reading Services UK | Wego Pro LTD",
  "/services/theatres-halls-security":
    "Theatres & Halls Security Services | Wego Pro LTD",
  "/services/waking-watch-fire-marshals":
    "Waking Watch & Fire Marshals UK | Wego Pro LTD",
  "/services/school-college-security":
    "School & College Campus Security | Wego Pro LTD",
  "/services/eviction-and-bailiffs":
    "Evictions & Bailiff Enforcement UK | Wego Pro LTD",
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
      : "Wego Pro LTD | UK Security Services";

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
