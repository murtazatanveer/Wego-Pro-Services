import { Link, useNavigate } from "react-router-dom";
import { useAppContext } from "../Context/AppContext";
import SkeletonLoader from "./SkeletonLoader";

function Services() {
  const navigate = useNavigate();
  const {
    constructionLoaded,
    eventLoaded,
    cctvLoaded,
    construction,
    cctv,
    setImageLoaded,
    event,
  } = useAppContext();

  return (
    <>
      {/* Services Section */}
      <section className="py-20 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12 reveal">
            <p className="text-blue-600 font-bold tracking-wide mb-2 text-base md:text-2xl ">
              THE SERVICES
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              We are fully dedicated to your safety and protection
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Construction Security */}
            <Link
              to="/services/construction-security"
              className="block group relative overflow-hidden rounded-2xl shadow-lg reveal animation-delay-100"
            >
              {!constructionLoaded && (
                <SkeletonLoader className="w-full h-80 rounded-2xl" />
              )}
              <img
                src={construction}
                alt="Construction Security"
                className={`w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-500 ${
                  constructionLoaded ? "block" : "hidden"
                }`}
                onLoad={() => setImageLoaded("constructionLoaded")}
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-0 group-hover:-translate-y-2 transition-transform duration-300">
                <p className="text-white text-2xl font-bold text-center">
                  Construction Security
                </p>
                <p className="text-gray-300 text-center text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  24/7 Site Protection
                </p>
              </div>
            </Link>

            {/* Event Security */}
            <Link
              to="/services/event-security"
              className="block group relative overflow-hidden rounded-2xl shadow-lg reveal animation-delay-200"
            >
              {!eventLoaded && (
                <SkeletonLoader className="w-full h-80 rounded-2xl" />
              )}
              <img
                src={event}
                alt="Event Security"
                className={`w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-500 ${
                  eventLoaded ? "block" : "hidden"
                }`}
                onLoad={() => setImageLoaded("eventLoaded")}
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-0 group-hover:-translate-y-2 transition-transform duration-300">
                <p className="text-white text-2xl font-bold text-center">
                  Event Security
                </p>
                <p className="text-gray-300 text-center text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Crowd Management
                </p>
              </div>
            </Link>

            {/* CCTV Solar Tower */}
            <Link
              to="/services/cctv-solar-tower"
              className="block group relative overflow-hidden rounded-2xl shadow-lg reveal animation-delay-300"
            >
              {!cctvLoaded && (
                <SkeletonLoader className="w-full h-80 rounded-2xl" />
              )}
              <img
                src={cctv}
                alt="CCTV Solar Tower"
                className={`w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-500 ${
                  cctvLoaded ? "block" : "hidden"
                }`}
                onLoad={() => setImageLoaded("cctvLoaded")}
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-0 group-hover:-translate-y-2 transition-transform duration-300">
                <p className="text-white text-2xl font-bold text-center">
                  CCTV Solar Tower
                </p>
                <p className="text-gray-300 text-center text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Advanced Surveillance
                </p>
              </div>
            </Link>
          </div>

          {/* View All Services Button */}
          <div className="text-center mt-12 reveal">
            <button
              onClick={() => {
                navigate("/services");
              }}
              className=" cursor-pointer group bg-transparent border-2 border-blue-600 hover:bg-blue-600 text-blue-600 hover:text-white px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center gap-2"
            >
              <span>View All Services</span>
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default Services;
