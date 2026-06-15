import { useState } from "react";
import ServicesSidebar from "../../Components/ServicesSidebar";
import ContactForm from "../../Components/ContactForm";
import ServicesContact from "../../Components/ServicesContact";
import cctv from "../../Context/assets/cctv.png";
import cctvFootage from "./assets/cctvFootage.png";
import CallNow from "../../Components/CallNow";

function CctvSolarTower() {
  const [cctvLoaded, setCctvLoaded] = useState(false);
  const [cctvFootageLoaded, setCctvFootageLoaded] = useState(false);

  // Key Features
  const keyFeatures = [
    {
      title: "Remote Monitoring",
      description:
        "Wego Pro CCTV Solar Tower systems provide high definition surveillance with remote access capabilities, enabling real time monitoring of critical areas from any location.",
      icon: "📡",
    },
    {
      title: "Solar Powered Operation",
      description:
        "Our CCTV Solar Towers operate using renewable solar energy, offering a sustainable and independent power solution without reliance on grid electricity or fuel based generators.",
      icon: "☀️",
    },
    {
      title: "Rapid Deployment",
      description:
        "Wego Pro Ltd CCTV Solar Towers are designed for fast setup and relocation, making them ideal for temporary sites, emergency coverage, and changing security requirements.",
      icon: "⚡",
    },
    {
      title: "360 Degree Coverage",
      description:
        "Each tower is equipped with advanced PTZ cameras providing full area coverage to ensure no blind spots and complete situational awareness.",
      icon: "🔄",
    },
    {
      title: "Cost Efficiency",
      description:
        "By combining solar power and mobile deployment, our CCTV Solar Towers reduce installation and operational costs while delivering effective security coverage.",
      icon: "💰",
    },
    {
      title: "Reliability and Performance",
      description:
        "Our systems are built to operate reliably in challenging weather and environmental conditions, ensuring consistent surveillance performance at all times.",
      icon: "🔧",
    },
  ];

  // Applications
  const applications = [
    {
      title: "Construction Sites",
      description:
        "Wego Pro CCTV Solar Tower systems provide continuous surveillance for construction sites, helping deter theft, vandalism, and unauthorized access while supporting overall site safety.",
      icon: "🏗️",
    },
    {
      title: "Event Security",
      description:
        "We deliver temporary and flexible surveillance solutions for events such as festivals, concerts, and exhibitions, improving crowd safety and supporting effective security management.",
      icon: "🎪",
    },
    {
      title: "Remote Locations",
      description:
        "Our CCTV Solar Towers protect remote and off grid locations including agricultural land, utility sites, and rural properties by providing reliable and independent security monitoring.",
      icon: "🏔️",
    },
  ];

  return (
    <main className="bg-gray-50">
      {/* Hero Section - Optimized for Mobile */}
      <div className="relative h-[500px] sm:h-[500px] md:h-[550px] lg:h-[600px] overflow-hidden">
        {/* Skeleton Loader */}
        {!cctvLoaded && (
          <div className="absolute inset-0 w-full h-full animate-pulse bg-gray-300"></div>
        )}

        {/* Hero Image */}
        <img
          src={cctv}
          alt="CCTV Solar Tower"
          className={`w-full h-full object-cover transform scale-105 animate-slow-zoom transition-opacity duration-500 ${
            cctvLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setCctvLoaded(true)}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-black/70"></div>

        {/* Hero Content - Mobile Optimized */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            {/* Badge - Slightly larger on mobile */}
            <div className="mb-3 sm:mb-4 inline-block">
              <span className="bg-blue-500/20 backdrop-blur-sm text-blue-300 text-xs sm:text-sm md:text-base font-semibold px-3 sm:px-4 py-1 rounded-full border border-blue-400/30 animate-pulse">
                Continuous Solar CCTV Protection
              </span>
            </div>

            {/* Title - Larger on mobile with proper spacing */}
            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 drop-shadow-2xl px-2">
              CCTV Solar Tower
            </h1>

            {/* Decorative Elements - Hidden on very small screens, visible on tablet+ */}
            <div className="hidden sm:flex items-center justify-center gap-3 mb-6">
              <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-r from-transparent to-blue-500"></div>
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-l from-transparent to-blue-500"></div>
            </div>

            {/* Description - REMOVED ON MOBILE, visible on tablet+ */}
            <p className="hidden md:block text-gray-200 text-base md:text-lg mb-6 md:mb-8 leading-relaxed max-w-3xl mx-auto">
              Wego Pro Ltd provides advanced CCTV Solar Tower solutions designed
              to deliver mobile surveillance across a wide range of security
              applications. Our solar powered CCTV towers combine modern
              surveillance technology with independent solar energy systems,
              offering flexible, reliable, and cost effective security coverage
              for diverse environments and operational needs.
            </p>

            <CallNow />
          </div>
        </div>
      </div>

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
                CCTV Solar Tower
              </h2>
              <div className="w-16 h-1 bg-blue-600 mb-5 sm:mb-6 rounded-full"></div>

              <div className="space-y-3 sm:space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed">
                <p>
                  Wego Pro CCTV Solar Tower solutions provide a comprehensive
                  approach to enhancing security across a wide range of
                  environments and applications. From construction sites and
                  event venues to remote locations and critical infrastructure,
                  our mobile surveillance towers deliver reliable protection and
                  continuous monitoring against security threats.
                </p>

                <p>
                  Our CCTV Solar Towers are built for durability and
                  reliability, featuring robust construction and weather
                  resistant design to perform effectively in harsh and changing
                  environmental conditions. Whether deployed in urban, rural, or
                  industrial settings, they are engineered to deliver consistent
                  surveillance performance in any location.
                </p>

                <p>
                  In addition, Wego Pro Ltd provides ongoing support and
                  maintenance for our CCTV Solar Tower systems, ensuring
                  continuous operation and optimal performance. We deliver
                  dependable and advanced security solutions tailored to meet
                  client requirements and enhance site safety.
                </p>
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

      {/* Get In Touch & Image Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Contact Form Component */}
            <ContactForm />

            {/* Image */}
            <div className="reveal" style={{ transitionDelay: "200ms" }}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-500 hover:scale-105">
                {!cctvFootageLoaded && (
                  <div className="w-full h-64 sm:h-80 md:h-96 animate-pulse bg-gray-300"></div>
                )}
                <img
                  src={cctvFootage}
                  alt="CCTV Footage"
                  className={`w-full h-auto object-cover transition-opacity duration-500 ${
                    cctvFootageLoaded ? "opacity-100" : "opacity-0"
                  }`}
                  onLoad={() => setCctvFootageLoaded(true)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Advanced Technology
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Key Features of Wego Pro CCTV Solar Tower Solutions
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {keyFeatures.map((feature, index) => (
              <div
                key={index}
                className={`group bg-gray-50 rounded-2xl p-5 sm:p-6 shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 reveal`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                  <div className="text-3xl sm:text-4xl">{feature.icon}</div>
                  <h3 className="text-base sm:text-lg font-bold text-gray-800">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed pl-8 sm:pl-12">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Versatile Solutions
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Applications of CCTV Solar Towers
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {applications.map((app, index) => (
              <div
                key={index}
                className={`group bg-white rounded-2xl p-5 sm:p-6 shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 text-center reveal`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">
                  {app.icon}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2 sm:mb-3">
                  {app.title}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  {app.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Contact Component */}
      <ServicesContact
        heading={"24/7 Solar-Powered CCTV Protection for Any Location"}
        subHeading={"Let us design your security system"}
      />
    </main>
  );
}

export default CctvSolarTower;
