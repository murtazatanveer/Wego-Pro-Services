import { useNavigate } from "react-router-dom";
import { useAppContext } from "../Context/AppContext";
import SkeletonLoader from "./SkeletonLoader";

function About() {
  const { logo, logoImageLoaded, setImageLoaded } = useAppContext();
  const navigate = useNavigate();

  return (
    <>
      {/* About Section with Scroll Reveal */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 reveal">
              <p className="text-blue-600 font-semibold tracking-wide">
                ABOUT ABC
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                We Supply <span className="text-blue-600">Protection</span>
              </h2>
              <p className="text-xl text-gray-600 font-medium">
                Committed team with rapid response for complete protection
              </p>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Having successfully attained Approved Contractor status with
                  the Security Industry Authority (SIA) in 2020, ABC Security
                  Services experienced considerable growth, and our services,
                  including security guard services UK, particularly supporting
                  some of the world and UK's largest security providers, became
                  very much sought after.
                </p>
                <p>
                  In 2022, a second office in Glasgow was opened in order to
                  deal with the increased demand and also to enhance our
                  operational options nationally, including warehouse security
                  services.
                </p>
                <p>
                  Marvellous Security Services Limited are constantly striving
                  to raise standards within the security industry and as a
                  business, delivering corporate security services while always
                  looking at new ways to be innovative and creative to help us
                  remain competitive within a very fast-paced sector.
                </p>
              </div>
              <button
                onClick={() => {
                  navigate("/about-us");
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
              >
                Learn More About Us
              </button>
            </div>

            <div className="relative reveal animation-delay-200">
              {/* Skeleton Loader for Logo Image */}
              {!logoImageLoaded && (
                <SkeletonLoader className="w-full h-96 rounded-2xl" />
              )}
              <div
                className={`relative rounded-2xl overflow-hidden ${
                  logoImageLoaded ? "block" : "hidden"
                }`}
              >
                <img
                  src={logo}
                  alt="Security Guard"
                  className="w-full h-auto object-cover"
                  onLoad={() => setImageLoaded("logoImageLoaded")}
                />
              </div>

              {/* Experience Badge - Reduced size on mobile */}
              <div className="absolute -top-4 -right-4 md:-top-6 md:-right-6 bg-gradient-to-br from-yellow-400 to-yellow-600 text-white rounded-2xl shadow-2xl transform rotate-6 hover:rotate-0 transition-all duration-300">
                <div className="flex flex-col items-center p-3 md:p-6">
                  <span className="text-2xl md:text-4xl lg:text-5xl font-bold">
                    5+
                  </span>
                  <span className="text-xs md:text-sm lg:text-base font-light mt-0.5 md:mt-1">
                    Years of Experience
                  </span>
                </div>
              </div>

              {/* Emergency Call Badge - Reduced size on mobile */}
              <a
                href="tel:447424370084"
                className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-2xl shadow-2xl transform -rotate-6 hover:rotate-0 transition-all duration-300"
              >
                <div className="flex items-center gap-2 md:gap-3 p-3 md:p-5">
                  <div className="bg-white p-1.5 md:p-2 rounded-lg">
                    <svg
                      className="w-4 h-4 md:w-6 md:h-6 text-blue-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </div>
                  <div>
                    <span className="text-[10px] md:text-xs font-medium">
                      Call Us 24/7
                    </span>
                    <span className="text-sm md:text-lg lg:text-xl font-bold block">
                      +44 7424 370084
                    </span>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
