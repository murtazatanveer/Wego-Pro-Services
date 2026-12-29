const SITE_ORIGIN = "https://wegoproltd.co.uk";
const ORG_ID = `${SITE_ORIGIN}/#organization`;
const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

const SECURITY_HEADERS = {
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

const ROUTE_META = {
  "/": {
    title: "Wego Pro LTD | UK Security Services",
    description:
      "Wego Pro LTD provides professional security guarding, construction security, event security, CCTV solar towers, waking watch, and cleaning across the UK.",
    breadcrumbName: "Home",
    schemaKind: "home",
  },
  "/about-us": {
    title: "About Us | Wego Pro LTD",
    description:
      "Learn about Wego Pro Security Services Limited, our mission, values, and UK-wide security and facilities staffing solutions.",
    breadcrumbName: "About Us",
    schemaKind: "about",
  },
  "/contact-us": {
    title: "Contact Us | Wego Pro LTD",
    description:
      "Contact Wego Pro LTD 24/7 for UK security guarding, facilities quotes, or urgent support. Call +44 7424 370084 or submit an online enquiry.",
    breadcrumbName: "Contact Us",
    schemaKind: "contact",
  },
  "/coverage": {
    title: "UK Coverage Areas | Wego Pro LTD",
    description:
      "Explore Wego Pro LTD's nationwide UK security coverage across 50+ cities in Scotland, England, Wales, and Northern Ireland.",
    breadcrumbName: "UK Coverage",
    schemaKind: "webpage",
  },
  "/social-values": {
    title: "Social Values & Sustainability | Wego Pro LTD",
    description:
      "Discover Wego Pro LTD's sustainability policy, journey to Net Zero, Real Living Wage commitment, and charitable community partnerships.",
    breadcrumbName: "Social Values",
    schemaKind: "webpage",
  },
  "/accreditation-and-membership": {
    title: "Accreditations & Memberships | Wego Pro LTD",
    description:
      "View Wego Pro LTD's ISO 9001, 14001, 22301, 27001, 45001, SafeContractor, and COP 119 certifications and industry compliance.",
    breadcrumbName: "Accreditations & Memberships",
    schemaKind: "webpage",
  },
  "/services": {
    title: "All Security & Facilities Services | Wego Pro LTD",
    description:
      "Browse all 12 specialist UK security and facilities services from Wego Pro LTD, including construction, events, CCTV towers, waking watch, and cleaning.",
    breadcrumbName: "Services",
    schemaKind: "services-index",
  },
  "/services/construction-security": {
    title: "Construction Security Services UK | Wego Pro LTD",
    description:
      "SIA-licensed construction site security, perimeter access control, and plant protection across the UK from Wego Pro LTD.",
    breadcrumbName: "Construction Security",
    serviceName: "Construction Security",
    serviceType: "Construction Site Security",
    schemaKind: "service",
  },
  "/services/cleaning-services": {
    title: "Commercial & Domestic Cleaning | Wego Pro LTD",
    description:
      "Professional commercial office, domestic, and hotel cleaning services across the UK delivered by trained Wego Pro LTD teams.",
    breadcrumbName: "Cleaning Services",
    serviceName: "Cleaning Services",
    serviceType: "Commercial and Domestic Cleaning",
    schemaKind: "service",
  },
  "/services/event-security": {
    title: "Event Security & Crowd Management | Wego Pro LTD",
    description:
      "Experienced event security officers, crowd management, and access control for concerts, festivals, corporate events, and venues across the UK.",
    breadcrumbName: "Event Security",
    serviceName: "Event Security",
    serviceType: "Event Security and Crowd Management",
    schemaKind: "service",
  },
  "/services/reception-and-concierge": {
    title: "Reception & Concierge Security | Wego Pro LTD",
    description:
      "Front-of-house corporate reception and concierge security services combining professional hospitality with vigilant building protection.",
    breadcrumbName: "Reception and Concierge",
    serviceName: "Reception and Concierge",
    serviceType: "Corporate Reception and Concierge Security",
    schemaKind: "service",
  },
  "/services/gate-house-security": {
    title: "Gate House Security Services UK | Wego Pro LTD",
    description:
      "Dedicated gatehouse security, visitor vetting, and vehicle logging for UK industrial estates, logistics depots, and commercial sites.",
    breadcrumbName: "Gate House Security",
    serviceName: "Gate House Security",
    serviceType: "Gate House and Access Control Security",
    schemaKind: "service",
  },
  "/services/healthcare-security": {
    title: "Healthcare & Hospital Security UK | Wego Pro LTD",
    description:
      "Trained healthcare security officers safeguarding hospitals, clinics, staff, patients, and visitors across the United Kingdom.",
    breadcrumbName: "Healthcare Security",
    serviceName: "Healthcare Security",
    serviceType: "Healthcare and Hospital Security",
    schemaKind: "service",
  },
  "/services/cctv-solar-tower": {
    title: "CCTV Solar Tower Surveillance UK | Wego Pro LTD",
    description:
      "Rapid-deployment off-grid solar CCTV towers with 24/7 monitoring for construction sites, vacant properties, and remote UK locations.",
    breadcrumbName: "CCTV Solar Tower",
    serviceName: "CCTV Solar Tower",
    serviceType: "Solar CCTV Tower Surveillance",
    schemaKind: "service",
  },
  "/services/meter-reading": {
    title: "Property Meter Reading Services UK | Wego Pro LTD",
    description:
      "Accurate scheduled utility meter reading and property inspection services for UK residential and commercial portfolios.",
    breadcrumbName: "Meter Reading for Properties",
    serviceName: "Meter Reading for Properties",
    serviceType: "Utility Meter Reading and Property Inspection",
    schemaKind: "service",
  },
  "/services/theatres-halls-security": {
    title: "Theatres & Halls Security Services | Wego Pro LTD",
    description:
      "Specialist venue security, crowd safety, and backstage access control for UK theatres, concert halls, and cultural venues.",
    breadcrumbName: "Theatres and Halls Security",
    serviceName: "Theatres and Halls Security",
    serviceType: "Theatre and Concert Hall Security",
    schemaKind: "service",
  },
  "/services/waking-watch-fire-marshals": {
    title: "Waking Watch & Fire Marshals UK | Wego Pro LTD",
    description:
      "24/7 waking watch patrols and trained fire marshals protecting residential and commercial buildings across the UK.",
    breadcrumbName: "Waking Watch & Fire Marshals",
    serviceName: "Waking Watch and Fire Marshals",
    serviceType: "Waking Watch and Fire Marshal Services",
    schemaKind: "service",
  },
  "/services/school-college-security": {
    title: "School & College Campus Security | Wego Pro LTD",
    description:
      "Vetted campus security officers providing safeguarding, visitor control, and safe learning environments for UK schools and colleges.",
    breadcrumbName: "School and College Security",
    serviceName: "School and College Security",
    serviceType: "School and College Campus Security",
    schemaKind: "service",
  },
  "/services/eviction-and-bailiffs": {
    title: "Evictions & Bailiff Enforcement UK | Wego Pro LTD",
    description:
      "Professional, lawful eviction and enforcement support for commercial and residential property owners across the UK.",
    breadcrumbName: "Eviction and Bailiffs",
    serviceName: "Eviction and Bailiffs",
    serviceType: "Eviction and Bailiff Enforcement Support",
    schemaKind: "service",
  },
};

const SERVICE_ROUTES = Object.entries(ROUTE_META)
  .filter(([, meta]) => meta.schemaKind === "service")
  .map(([path, meta]) => ({
    path,
    name: meta.serviceName,
    url: `${SITE_ORIGIN}${path}`,
  }));

export const normalizePath = (pathname) => {
  const collapsed = pathname.replace(/\/{2,}/g, "/").toLowerCase();
  const trimmed =
    collapsed.length > 1 ? collapsed.replace(/\/+$/, "") : collapsed;
  if (trimmed === "/home") return "/";
  return trimmed;
};

const buildBreadcrumbList = (canonicalUrl, items) => ({
  "@type": "BreadcrumbList",
  "@id": `${canonicalUrl}#breadcrumb`,
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});

export const buildRouteSchema = (pathname) => {
  const normalizedPath = normalizePath(pathname);
  const meta = ROUTE_META[normalizedPath];
  if (!meta || meta.schemaKind === "home") {
    return null;
  }

  const canonicalUrl = `${SITE_ORIGIN}${normalizedPath}`;
  const homeCrumb = { name: "Home", url: `${SITE_ORIGIN}/` };

  if (meta.schemaKind === "about") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "AboutPage",
          "@id": `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: meta.title,
          description: meta.description,
          inLanguage: "en-GB",
          isPartOf: { "@id": WEBSITE_ID },
          mainEntity: { "@id": ORG_ID },
        },
        buildBreadcrumbList(canonicalUrl, [
          homeCrumb,
          { name: meta.breadcrumbName, url: canonicalUrl },
        ]),
      ],
    };
  }

  if (meta.schemaKind === "contact") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "ContactPage",
          "@id": `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: meta.title,
          description: meta.description,
          inLanguage: "en-GB",
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": ORG_ID },
          mainEntity: { "@id": ORG_ID },
        },
        buildBreadcrumbList(canonicalUrl, [
          homeCrumb,
          { name: meta.breadcrumbName, url: canonicalUrl },
        ]),
      ],
    };
  }

  if (meta.schemaKind === "services-index") {
    const itemListId = `${canonicalUrl}#itemlist`;
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: meta.title,
          description: meta.description,
          inLanguage: "en-GB",
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": ORG_ID },
          mainEntity: { "@id": itemListId },
        },
        {
          "@type": "ItemList",
          "@id": itemListId,
          name: "Wego Pro LTD Security and Facilities Services",
          numberOfItems: SERVICE_ROUTES.length,
          itemListElement: SERVICE_ROUTES.map((service, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: service.name,
            url: service.url,
          })),
        },
        buildBreadcrumbList(canonicalUrl, [
          homeCrumb,
          { name: meta.breadcrumbName, url: canonicalUrl },
        ]),
      ],
    };
  }

  if (meta.schemaKind === "service") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          "@id": `${canonicalUrl}#service`,
          name: meta.serviceName,
          serviceType: meta.serviceType,
          description: meta.description,
          url: canonicalUrl,
          provider: { "@id": ORG_ID },
          areaServed: {
            "@type": "Country",
            name: "United Kingdom",
          },
        },
        buildBreadcrumbList(canonicalUrl, [
          homeCrumb,
          { name: "Services", url: `${SITE_ORIGIN}/services` },
          { name: meta.breadcrumbName, url: canonicalUrl },
        ]),
      ],
    };
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: meta.title,
        description: meta.description,
        inLanguage: "en-GB",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
      },
      buildBreadcrumbList(canonicalUrl, [
        homeCrumb,
        { name: meta.breadcrumbName, url: canonicalUrl },
      ]),
    ],
  };
};

const serializeJsonLd = (schema) =>
  JSON.stringify(schema).replace(/</g, "\\u003c");

const applyResponseHeaders = (response, url, statusOverride) => {
  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
    headers.set(key, value);
  }
  if (url.hostname.toLowerCase().endsWith(".pages.dev")) {
    headers.set("X-Robots-Tag", "noindex");
  }
  return new Response(response.body, {
    status: statusOverride ?? response.status,
    statusText: statusOverride ? undefined : response.statusText,
    headers,
  });
};

const STATIC_ASSET_EXT =
  /\.(?:js|mjs|css|png|jpg|jpeg|gif|webp|svg|ico|xml|txt|json|woff|woff2|ttf|map)$/i;

export const onRequest = async (context) => {
  const { request } = context;
  const url = new URL(request.url);

  if (url.pathname.startsWith("/api/")) {
    const apiResponse = await context.next();
    return applyResponseHeaders(apiResponse, url);
  }

  // Only rewrite HTML GET/HEAD page requests; pass static assets straight through
  if (request.method !== "GET" && request.method !== "HEAD") {
    return context.next();
  }

  if (STATIC_ASSET_EXT.test(url.pathname)) {
    return context.next();
  }

  const response = await context.next();
  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("text/html")) {
    return applyResponseHeaders(response, url);
  }

  const normalizedPath = normalizePath(url.pathname);
  const meta = ROUTE_META[normalizedPath];

  if (!meta) {
    // Unknown route: return real HTTP 404, strip canonical, and inject noindex
    const transformed = new HTMLRewriter()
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
      })
      .transform(response);

    return applyResponseHeaders(transformed, url, 404);
  }

  const canonicalUrl = `${SITE_ORIGIN}${normalizedPath}`;
  const routeSchema = buildRouteSchema(normalizedPath);

  const rewriter = new HTMLRewriter()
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
    });

  if (routeSchema) {
    const schemaTag = `<script type="application/ld+json">${serializeJsonLd(routeSchema)}</script>`;
    rewriter.on("head", {
      element(el) {
        el.append(schemaTag, { html: true });
      },
    });
  }

  const transformed = rewriter.transform(response);
  return applyResponseHeaders(transformed, url);
};
