import { useEffect } from "react";
import { Link } from "react-router-dom";

function NotFound() {
  useEffect(() => {
    document.title = "Page Not Found | Wego Pro Security Services";

    // Do not emit a canonical URL on 404 responses and mark noindex
    const existingCanonical = document.head.querySelector(
      'link[rel="canonical"]',
    );
    if (existingCanonical) {
      existingCanonical.remove();
    }

    let robotsMeta = document.head.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement("meta");
      robotsMeta.setAttribute("name", "robots");
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute("content", "noindex");

    return () => {
      const meta = document.head.querySelector('meta[name="robots"]');
      if (meta && meta.getAttribute("content") === "noindex") {
        meta.remove();
      }
    };
  }, []);

  return (
    <main
      aria-labelledby="not-found-heading"
      className="flex min-h-dvh items-center justify-center bg-gray-50 px-6 py-16 text-gray-900 sm:px-8"
    >
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center space-y-6 text-center">
        <p className="text-6xl font-semibold leading-none tracking-tight text-blue-600 tabular-nums sm:text-7xl lg:text-8xl">
          Error 404
        </p>

        <h1
          id="not-found-heading"
          className="min-w-0 break-words text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl"
        >
          This page could not be found
        </h1>

        <p className="max-w-lg text-base leading-relaxed text-gray-600">
          The address you entered may have moved or no longer exists. Return to
          the homepage or reach our team if you need assistance with a security
          enquiry.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Return to Home
          </Link>

          <Link
            to="/contact-us"
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-900 transition-colors duration-150 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </main>
  );
}

export default NotFound;
