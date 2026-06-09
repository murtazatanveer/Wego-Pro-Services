import { useAppContext } from "../Context/AppContext";
import SkeletonLoader from "../Home/SkeletonLoader";
function GuardBanner() {
  const { guardLoaded, guard, setImageLoaded } = useAppContext();

  return (
    <>
      {" "}
      {/* Security Guard Banner - Redesigned with New Content */}
      <article className="relative py-24 md:py-32 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          {!guardLoaded && (
            <SkeletonLoader className="absolute inset-0 w-full h-full" />
          )}
          <img
            src={guard}
            alt="Security Guard"
            className={`w-full h-full object-cover object-center transition-opacity duration-500 ${
              guardLoaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setImageLoaded("guardLoaded")}
          />
          {/* Dark Gradient Overlay for better text readability */}
          <div className="absolute inset-0 bg-linear-to-r from-black/85 via-black/70 to-black/50"></div>
          {/* Subtle pattern overlay */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          ></div>
        </div>

        <div className="relative container mx-auto px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            {/* 24/7 Service Badge - Floating Animation */}
            <div className="flex justify-center mb-8 animate-bounce-slow">
              <div className="bg-linear-to-r from-blue-600 to-blue-800 text-white px-6 py-3 rounded-full inline-flex items-center gap-3 shadow-2xl">
                <svg
                  className="w-6 h-6 animate-pulse"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="font-semibold">On-Call Service 24/7</span>
                <span className="text-2xl font-bold tracking-wider">|</span>
                <span className="text-2xl font-bold">0330 056 2268</span>
              </div>
            </div>

            {/* Main Title with Animation */}
            <div className="text-center reveal">
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Our protection is always there
                <span className="text-blue-400 block mt-2">24 hours</span>
              </h2>

              {/* Description Text */}
              <p className="text-gray-200 text-base md:text-lg lg:text-xl max-w-3xl mx-auto mb-8 leading-relaxed">
                Contact us today to learn more about our services and how we can
                enhance your security posture. Your safety and peace of mind are
                our top priorities. Welcome to Marvellous Security Services
                Limited, where security meets excellence.
              </p>

              {/* CTA Buttons with Hover Effects */}
              <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
                <button className="group relative bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl overflow-hidden">
                  <span className="relative z-10 flex items-center gap-2">
                    Get Started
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
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-linear-to-r from-blue-700 to-blue-800 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </button>

                <button className="group border-2 border-white hover:bg-white text-white hover:text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
                  Learn More
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap justify-center gap-6 mt-12 pt-8 border-t border-white/20">
                <div className="flex items-center gap-2 text-gray-300">
                  <svg
                    className="w-5 h-5 text-green-500"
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
                  <span>Fully Licensed</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <svg
                    className="w-5 h-5 text-green-500"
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
                  <span>24/7 Support</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <svg
                    className="w-5 h-5 text-green-500"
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
                  <span>500+ Clients</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <svg
                    className="w-5 h-5 text-green-500"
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
                  <span>SIA Approved</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}

export default GuardBanner;
