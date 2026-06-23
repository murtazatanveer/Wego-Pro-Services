import ServicesSidebar from "./ServicesSidebar";

function ServicesOverview({ name, overview }) {
  return (
    <>
      {/* Overview and Services Sidebar Row */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            {/* Overview Section - 70% width */}
            <div className="lg:w-[70%] reveal">
              <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
                Overview
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">
                {name}
              </h2>
              <div className="w-16 h-1 bg-blue-600 mb-5 sm:mb-6 rounded-full"></div>

              {/* 
                Increased font size from text-sm sm:text-base 
                to text-base sm:text-lg
                Increased spacing from space-y-3 sm:space-y-4
                to space-y-5 sm:space-y-6
              */}
              <div className="space-y-5 sm:space-y-6 text-gray-600 text-base sm:text-lg leading-relaxed">
                {overview.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Services Sidebar - 30% width */}
            <div
              className="lg:w-[30%] reveal"
              style={{ transitionDelay: "200ms" }}
            >
              <ServicesSidebar />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ServicesOverview;
