// src/hooks/usePageTitle.js
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const usePageTitle = () => {
  const location = useLocation();

  useEffect(() => {
    // Define title mappings for each route
    const getTitle = () => {
      const path = location.pathname;

      // Home page
      if (path === "/" || path === "/home") {
        return "Wego Pro Services";
      }

      // Main pages
      if (path === "/about-us") return "About Us";
      if (path === "/contact-us") return "Contact Us";
      if (path === "/coverage") return "Coverage Areas";
      if (path === "/social-values") return "Social Values";
      if (path === "/accreditation-and-membership")
        return "Accreditations & Memberships";
      if (path === "/services") return "All Services";

      // Admin pages
      if (path === "/admin") return "Admin Login";
      if (path === "/admin/dashboard") return "Admin Dashboard";
      if (path === "/admin/change-credentials") return "Change Credentials";

      // Service pages
      if (path === "/services/construction-security")
        return "Construction Security";
      if (path === "/services/cleaning-services") return "Cleaning Services";
      if (path === "/services/event-security") return "Event Security";
      if (path === "/services/reception-and-concierge")
        return "Reception & Concierge";
      if (path === "/services/gate-house-security")
        return "Gate House Security";
      if (path === "/services/healthcare-security")
        return "Healthcare Security";
      if (path === "/services/cctv-solar-tower") return "CCTV Solar Tower";
      if (path === "/services/meter-reading")
        return "Meter Reading for Properties";
      if (path === "/services/theatres-halls-security")
        return "Theatres & Halls Security";
      if (path === "/services/waking-watch-fire-marshals")
        return "Waking Watch & Fire Marshals";
      if (path === "/services/school-college-security")
        return "School & College Security";
      if (path === "/services/eviction-and-bailiffs")
        return "Evictions & Bailiffs";

      // Default fallback
      return "Wego Pro Services";
    };

    document.title = getTitle();
  }, [location]);
};

export default usePageTitle;
