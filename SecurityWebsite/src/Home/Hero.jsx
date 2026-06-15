import { useNavigate } from "react-router-dom";
import { useAppContext } from "../Context/AppContext";
import SkeletonLoader from "./SkeletonLoader";

function Hero() {
  const navigate = useNavigate();
  const { homePageImg, heroImageLoaded, setImageLoaded } = useAppContext();

  return (
    <>
      {" "}
      {/* Hero Section with Parallax Effect - No gap */}
      <div className="relative min-h-screen overflow-hidden pt-20 md:pt-24">
        {/* Skeleton Loader for Hero Image */}
        {!heroImageLoaded && (
          <SkeletonLoader className="absolute inset-0 w-full h-full" />
        )}
        <img
          src={homePageImg}
          alt="Security"
          className={`absolute inset-0 w-full h-full object-cover transform scale-105 animate-slow-zoom transition-opacity duration-500 ${
            heroImageLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setImageLoaded("heroImageLoaded")}
        />
        <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/50 to-black/70"></div>

        <div className="relative h-full flex items-center justify-center px-4 min-h-screen">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Your Protection Is Our
              <span className="text-blue-400 block mt-2">Commitment</span>
            </h1>
            <p className="text-gray-200 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Security Without Compromise. ABC Security Services, Protecting
              People, Property, and Peace of Mind.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  navigate("/services");
                }}
                className=" cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                View All Services
              </button>
              <button
                onClick={() => {
                  navigate("/contact-us");
                }}
                className=" cursor-pointer border-2 border-white hover:bg-white hover:text-gray-900 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-scroll-down"></div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
