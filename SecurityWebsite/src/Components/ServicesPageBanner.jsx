import CallNow from "./CallNow";

function ServicesPageBanner({
  pageDes,
  pageLogo,
  logoLoaded,
  setLogoLoaded,
  tag,
  name,
}) {
  return (
    <>
      {/* Hero Section - Optimized for Mobile */}
      {/* 
         FIX: Changed min-h-[400px] to h-auto, and added overflow-hidden 
         to prevent the gray gap below images on mobile.
      */}
      <div className="relative h-auto sm:h-[500px] md:h-[550px] lg:h-[600px] overflow-hidden bg-gray-50">
        {/* Skeleton Loader */}
        {!logoLoaded && (
          <div className="absolute inset-0 w-full h-full animate-pulse bg-gray-300"></div>
        )}

        {/* Hero Image - h-auto on mobile, h-full on desktop */}
        <img
          src={pageLogo}
          alt="Service Banner"
          className={`w-full h-auto sm:h-full object-cover transform scale-105 animate-slow-zoom transition-opacity duration-500 ${
            logoLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setLogoLoaded(true)}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-black/70"></div>

        {/* Hero Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            {/* Badge */}
            <div className="mb-6 sm:mb-8 md:mb-10 inline-block">
              <span className="bg-blue-500/20 backdrop-blur-sm text-blue-300 text-xs sm:text-sm md:text-base font-semibold px-3 sm:px-4 py-1 rounded-full border border-blue-400/30 animate-pulse">
                {tag}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8 sm:mb-10 md:mb-12 drop-shadow-2xl px-2">
              {name}
            </h1>

            {/* Decorative Elements */}
            <div className="hidden xs:flex items-center justify-center gap-3 mb-8 sm:mb-10 md:mb-12">
              <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-r from-transparent to-blue-500"></div>
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-l from-transparent to-blue-500"></div>
            </div>

            {/* Description - Hidden on mobile */}
            <div className="hidden md:block mb-8 lg:mb-12">
              <p className="text-gray-200 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
                {pageDes}
              </p>
            </div>

            {/* Call Now Button */}
            <div className="mt-8 sm:mt-10 md:mt-6">
              <CallNow />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ServicesPageBanner;
