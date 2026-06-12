import { useState, useEffect } from "react";
import coverage from "./assets/Coverage.png";

function Coverage() {
  const [coverageLoaded, setCoverageLoaded] = useState(false);

  // Cities data organized by region
  const citiesByRegion = {
    "North West": [
      "Blackburn",
      "Blackpool",
      "Carlisle",
      "Lancaster",
      "Liverpool*",
      "Manchester*",
      "Preston",
      "Saint Helens",
      "Salford",
    ],
    "North East": [
      "Bradford*",
      "Durham",
      "Leeds*",
      "Newcastle-upon-Tyne*",
      "Sheffield*",
      "Sunderland",
      "Wakefield",
      "York*",
    ],
    Midlands: [
      "Birmingham*",
      "Coventry*",
      "Derby",
      "Leicester*",
      "Lincoln",
      "Milton Keynes",
      "Nottingham*",
      "Peterborough",
      "Stoke on Trent*",
      "Wolverhampton",
      "Worcester",
    ],
    "East of England": ["Cambridge", "Chelmsford", "Colchester", "Norwich*"],
    "South West": ["Bristol*", "Exeter*", "Gloucester", "Plymouth*"],
    "South East": [
      "Canterbury*",
      "Chester*",
      "London*",
      "Oxford*",
      "Portsmouth*",
      "Southampton*",
      "Winchester",
    ],
    Scotland: [
      "Aberdeen*",
      "Dundee*",
      "Edinburgh*",
      "Glasgow*",
      "Inverness",
      "Perth",
    ],
    Wales: ["Bangor (Wales)", "Cardiff*", "Newport", "Swansea*", "Wrexham"],
    "Northern Ireland": ["Belfast*", "Lisburn"],
  };

  // Flatten cities for display
  const allCities = Object.values(citiesByRegion).flat();

  // Statistics
  const stats = [
    {
      number: "50+",
      label: "Cities Covered",
      description: "Across UK & Ireland",
    },
    {
      number: "24/7",
      label: "Response Time",
      description: "Emergency response",
    },
    {
      number: "100%",
      label: "UK Coverage",
      description: "Nationwide protection",
    },
    {
      number: "500+",
      label: "Happy Clients",
      description: "Trusted businesses",
    },
  ];

  // Scroll animation observer
  useEffect(() => {
    const handleScroll = () => {
      const reveals = document.querySelectorAll(".reveal");
      reveals.forEach((element) => {
        const windowHeight = window.innerHeight;
        const revealTop = element.getBoundingClientRect().top;
        const revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
          element.classList.add("active");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="bg-gray-50">
      {/* Hero Section with Parallax Effect - Enhanced */}
      <div className="relative h-64 md:h-96 lg:h-[550px] overflow-hidden">
        {/* Skeleton Loader */}
        {!coverageLoaded && (
          <div className="absolute inset-0 w-full h-full animate-pulse bg-gray-300"></div>
        )}

        {/* Hero Image */}
        <img
          src={coverage}
          alt="Our Coverage"
          className={`w-full h-full object-cover transform scale-105 animate-slow-zoom transition-opacity duration-500 ${
            coverageLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setCoverageLoaded(true)}
        />

        {/* Dark Overlay with Gradient */}
        <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/60 to-black/80"></div>

        {/* Hero Text - Enhanced */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center animate-fade-in-up">
            {/* Animated Badge */}
            <div className="mb-4 inline-block">
              <span className="bg-blue-500/20 backdrop-blur-sm text-blue-300 text-sm md:text-base font-semibold px-4 py-1 rounded-full border border-blue-400/30 animate-pulse">
                Nationwide Protection
              </span>
            </div>

            {/* Main Title with Glow Effect */}
            <h1 className="text-white text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-wider mb-4 drop-shadow-2xl">
              Our Coverage
            </h1>

            {/* Decorative Elements */}
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-16 h-0.5 bg-linear-to-r from-transparent to-blue-500"></div>
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <div className="w-16 h-0.5 bg-linear-to-l from-transparent to-blue-500"></div>
            </div>

            {/* Subtitle */}
            <p className="text-gray-200 text-base md:text-lg max-w-2xl mx-auto px-4">
              Protecting communities across the United Kingdom and Ireland
            </p>
          </div>
        </div>
      </div>

      {/* Introduction Section with Scroll Reveal */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm md:text-base">
              Delivering Excellence Across the United Kingdom and Ireland
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
              The ABC Security Coverage
            </h2>
            <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
              ABC Security Services takes pride in offering our exceptional
              security solutions across a diverse range of locations. Our
              commitment to delivering excellence knows no bounds, and our
              services are accessible in numerous cities and regions throughout
              the United Kingdom and Ireland.
            </p>
          </div>
        </div>
      </section>

      {/* Statistics Section - Redesigned with Cards */}
      <section className="py-16 px-4 md:px-8 bg-linear-to-br from-gray-50 to-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2">
              Our Impact
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Protection Beyond Expectations
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden reveal animation-delay-${index * 100}`}
              >
                {/* Animated background gradient */}
                <div className="absolute inset-0 bg-linear-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Decorative line */}
                <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-blue-600 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

                <div className="relative p-6 text-center">
                  {/* Number */}
                  <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                    {stat.number}
                  </div>

                  {/* Label */}
                  <div className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                    {stat.label}
                  </div>

                  {/* Description */}
                  <div className="text-sm text-gray-500">
                    {stat.description}
                  </div>

                  {/* Icon indicator */}
                  <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg
                      className="w-5 h-5 mx-auto text-blue-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cities Grid Section */}
      <section className="py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-10 reveal">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
              Our Service Locations
            </h2>
            <p className="text-gray-600">
              Serving cities across the United Kingdom and Ireland
            </p>
            <div className="w-16 h-0.5 bg-blue-600 mx-auto mt-4 rounded-full"></div>
          </div>

          {/* Cities Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {allCities.map((city, index) => (
              <div
                key={city}
                className={`group relative bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 overflow-hidden reveal`}
                style={{ transitionDelay: `${(index % 10) * 50}ms` }}
              >
                <div className="p-4 text-center">
                  {/* Star indicator for major cities */}
                  {city.includes("*") && (
                    <div className="absolute top-2 right-2">
                      <svg
                        className="w-4 h-4 text-yellow-500"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                  )}

                  {/* City Icon */}
                  <div className="mb-2">
                    <svg
                      className="w-8 h-8 mx-auto text-blue-500 group-hover:text-blue-600 transition-colors duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>

                  {/* City Name */}
                  <h3 className="text-gray-800 font-semibold text-sm md:text-base">
                    {city.replace("*", "")}
                  </h3>

                  {/* Hover Info */}
                  <div className="absolute inset-0 bg-linear-to-t from-blue-600 to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-white text-center p-3">
                      <svg
                        className="w-6 h-6 mx-auto mb-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 5l7 7-7 7M5 5l7 7-7 7"
                        />
                      </svg>
                      <p className="text-sm font-semibold">View Services</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Coverage;
