const SITE_ORIGIN = "https://wegoproltd.co.uk";

const ROUTE_META = {
  "/": {
    title: "Wego Pro LTD | UK Security Services",
    description:
      "Wego Pro LTD provides professional security guarding, construction security, event security, CCTV solar towers, waking watch, and cleaning across the UK.",
  },
  "/about-us": {
    title: "About Us | Wego Pro LTD",
    description:
      "Learn about Wego Pro Security Services Limited, our mission, values, and UK-wide security and facilities staffing solutions.",
  },
  "/contact-us": {
    title: "Contact Us | Wego Pro LTD",
    description:
      "Contact Wego Pro LTD 24/7 for UK security guarding, facilities quotes, or urgent support. Call +44 7424 370084 or submit an online enquiry.",
  },
  "/coverage": {
    title: "UK Coverage Areas | Wego Pro LTD",
    description:
      "Explore Wego Pro LTD's nationwide UK security coverage across 50+ cities in Scotland, England, Wales, and Northern Ireland.",
  },
  "/social-values": {
    title: "Social Values & Sustainability | Wego Pro LTD",
    description:
      "Discover Wego Pro LTD's sustainability policy, journey to Net Zero, Real Living Wage commitment, and charitable community partnerships.",
  },
  "/accreditation-and-membership": {
    title: "Accreditations & Memberships | Wego Pro LTD",
    description:
      "View Wego Pro LTD's ISO 9001, 14001, 22301, 27001, 45001, SafeContractor, and COP 119 certifications and industry compliance.",
  },
  "/services": {
    title: "All Security & Facilities Services | Wego Pro LTD",
    description:
      "Browse all 12 specialist UK security and facilities services from Wego Pro LTD, including construction, events, CCTV towers, waking watch, and cleaning.",
  },
  "/services/construction-security": {
    title: "Construction Security Services UK | Wego Pro LTD",
    description:
      "SIA-licensed construction site security, perimeter access control, and plant protection across the UK from Wego Pro LTD.",
  },
  "/services/cleaning-services": {
    title: "Commercial & Domestic Cleaning | Wego Pro LTD",
    description:
      "Professional commercial office, domestic, and hotel cleaning services across the UK delivered by trained Wego Pro LTD teams.",
  },
  "/services/event-security": {
    title: "Event Security & Crowd Management | Wego Pro LTD",
    description:
      "Experienced event security officers, crowd management, and access control for concerts, festivals, corporate events, and venues across the UK.",
  },
  "/services/reception-and-concierge": {
    title: "Reception & Concierge Security | Wego Pro LTD",
    description:
      "Front-of-house corporate reception and concierge security services combining professional hospitality with vigilant building protection.",
  },
  "/services/gate-house-security": {
    title: "Gate House Security Services UK | Wego Pro LTD",
    description:
      "Dedicated gatehouse security, visitor vetting, and vehicle logging for UK industrial estates, logistics depots, and commercial sites.",
  },
  "/services/healthcare-security": {
    title: "Healthcare & Hospital Security UK | Wego Pro LTD",
    description:
      "Trained healthcare security officers safeguarding hospitals, clinics, staff, patients, and visitors across the United Kingdom.",
  },
  "/services/cctv-solar-tower": {
    title: "CCTV Solar Tower Surveillance UK | Wego Pro LTD",
    description:
      "Rapid-deployment off-grid solar CCTV towers with 24/7 monitoring for construction sites, vacant properties, and remote UK locations.",
  },
  "/services/meter-reading": {
    title: "Property Meter Reading Services UK | Wego Pro LTD",
    description:
      "Accurate scheduled utility meter reading and property inspection services for UK residential and commercial portfolios.",
  },
  "/services/theatres-halls-security": {
    title: "Theatres & Halls Security Services | Wego Pro LTD",
    description:
      "Specialist venue security, crowd safety, and backstage access control for UK theatres, concert halls, and cultural venues.",
  },
  "/services/waking-watch-fire-marshals": {
    title: "Waking Watch & Fire Marshals UK | Wego Pro LTD",
    description:
      "24/7 waking watch patrols and trained fire marshals protecting residential and commercial buildings across the UK.",
  },
  "/services/school-college-security": {
    title: "School & College Campus Security | Wego Pro LTD",
    description:
      "Vetted campus security officers providing safeguarding, visitor control, and safe learning environments for UK schools and colleges.",
  },
  "/services/eviction-and-bailiffs": {
    title: "Evictions & Bailiff Enforcement UK | Wego Pro LTD",
    description:
      "Professional, lawful eviction and enforcement support for commercial and residential property owners across the UK.",
  },
};

const normalizePath = (pathname) => {
  const collapsed = pathname.replace(/\/{2,}/g, "/").toLowerCase();
  const trimmed =
    collapsed.length > 1 ? collapsed.replace(/\/+$/, "") : collapsed;
  if (trimmed === "/home") return "/";
  return trimmed;
};

const STATIC_ASSET_EXT =
  /\.(?:js|mjs|css|png|jpg|jpeg|gif|webp|svg|ico|xml|txt|json|woff|woff2|ttf|map)$/i;

export const onRequest = async (context) => {
  const { request } = context;

  // Only rewrite HTML GET/HEAD page requests; pass API and static assets straight through
  if (request.method !== "GET" && request.method !== "HEAD") {
    return context.next();
  }

  const url = new URL(request.url);
  if (url.pathname.startsWith("/api/") || STATIC_ASSET_EXT.test(url.pathname)) {
    return context.next();
  }

  const response = await context.next();
  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("text/html")) {
    return response;
  }

  const normalizedPath = normalizePath(url.pathname);
  const meta = ROUTE_META[normalizedPath];

  if (!meta) {
    // Unknown route: return real HTTP 404, strip canonical, and inject noindex
    const rewriter = new HTMLRewriter()
      .on("title", {
        element(el) {
          el.setInnerContent("Page Not Found | Wego Pro LTD");
        },
      })
      .on('link[rel="canonical"]', {
        element(el) {
          el.remove();
        },
      })
      .on("head", {
        element(el) {
          el.append('<meta name="robots" content="noindex" />', { html: true });
        },
      });

    const transformed = rewriter.transform(response);
    return new Response(transformed.body, {
      status: 404,
      headers: transformed.headers,
    });
  }

  const canonicalUrl = `${SITE_ORIGIN}${normalizedPath}`;

  return new HTMLRewriter()
    .on("title", {
      element(el) {
        el.setInnerContent(meta.title);
      },
    })
    .on('meta[name="description"]', {
      element(el) {
        el.setAttribute("content", meta.description);
      },
    })
    .on('link[rel="canonical"]', {
      element(el) {
        el.setAttribute("href", canonicalUrl);
      },
    })
    .on('meta[property="og:title"]', {
      element(el) {
        el.setAttribute("content", meta.title);
      },
    })
    .on('meta[property="og:description"]', {
      element(el) {
        el.setAttribute("content", meta.description);
      },
    })
    .on('meta[property="og:url"]', {
      element(el) {
        el.setAttribute("content", canonicalUrl);
      },
    })
    .on('meta[name="twitter:title"]', {
      element(el) {
        el.setAttribute("content", meta.title);
      },
    })
    .on('meta[name="twitter:description"]', {
      element(el) {
        el.setAttribute("content", meta.description);
      },
    })
    .transform(response);
};
