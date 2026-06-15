import { useState } from "react";
import ContactForm from "../../Components/ContactForm";
import ServicesSidebar from "../../Components/ServicesSidebar";
import ServicesContact from "../../Components/ServicesContact";
import CallNow from "../../Components/CallNow";
import eviction from "./assets/Eviction.png";
import eviction2 from "./assets/Eviction2.png";

function EvictionsAndBailiffs() {
  const [evictionLoaded, setEvictionLoaded] = useState(false);
  const [eviction2Loaded, setEviction2Loaded] = useState(false);

  // Why Choose Us features
  const whyChooseFeatures = [
    {
      title: "Legal Compliance",
      description:
        "Wego Pro Evictions and Bailiffs Support Services operate in full compliance with applicable laws and court procedures, ensuring all actions are carried out lawfully and responsibly.",
      icon: "⚖️",
    },
    {
      title: "Professionalism and Integrity",
      description:
        "We handle every eviction case with professionalism and integrity, maintaining high standards of conduct while managing sensitive situations with care and respect.",
      icon: "🤝",
    },
    {
      title: "Safety and Security",
      description:
        "The safety of all individuals involved is our top priority. Our teams are trained to manage risks effectively and ensure evictions are conducted in a controlled and secure manner.",
      icon: "🛡️",
    },
    {
      title: "Discretion and Sensitivity",
      description:
        "We approach every case with discretion and sensitivity, understanding the complexity of eviction situations and ensuring respectful handling of all parties involved.",
      icon: "💙",
    },
  ];

  // Eviction Services features
  const evictionServices = [
    {
      title: "Court-Ordered Evictions",
      description:
        "Wego Pro Evictions and Bailiffs Support Services assist landlords and property managers in carrying out court ordered evictions in a lawful, controlled, and professional manner while ensuring compliance with all required procedures.",
      icon: "🏛️",
    },
    {
      title: "Serving Legal Notices",
      description:
        "Our trained personnel support the proper delivery of legal notices including possession orders and other official documents, ensuring accurate and timely service in accordance with legal requirements.",
      icon: "📋",
    },
    {
      title: "Enforcing Repossession Orders",
      description:
        "We provide structured support in the enforcement of repossession orders, helping facilitate the lawful recovery of property while maintaining safety, professionalism, and respect for all parties involved.",
      icon: "🔑",
    },
  ];

  return (
    <main className="bg-gray-50">
      {/* Hero Section - Optimized for Mobile */}
      <div className="relative h-[500px] sm:h-[500px] md:h-[550px] lg:h-[600px] overflow-hidden">
        {/* Skeleton Loader */}
        {!evictionLoaded && (
          <div className="absolute inset-0 w-full h-full animate-pulse bg-gray-300"></div>
        )}

        {/* Hero Image */}
        <img
          src={eviction}
          alt="Evictions and Bailiffs"
          className={`w-full h-full object-cover transform scale-105 animate-slow-zoom transition-opacity duration-500 ${
            evictionLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setEvictionLoaded(true)}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-black/70"></div>

        {/* Hero Content - Mobile Optimized */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            {/* Badge */}
            <div className="mb-3 sm:mb-4 inline-block">
              <span className="bg-blue-500/20 backdrop-blur-sm text-blue-300 text-xs sm:text-sm md:text-base font-semibold px-3 sm:px-4 py-1 rounded-full border border-blue-400/30 animate-pulse">
                Professional Eviction Support Services
              </span>
            </div>

            {/* Title */}
            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 drop-shadow-2xl px-2">
              Evictions & Bailiffs
            </h1>

            {/* Decorative Elements */}
            <div className="hidden sm:flex items-center justify-center gap-3 mb-6">
              <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-r from-transparent to-blue-500"></div>
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-l from-transparent to-blue-500"></div>
            </div>

            {/* Description - REMOVED ON MOBILE */}
            <p className="hidden md:block text-gray-200 text-base md:text-lg mb-6 md:mb-8 leading-relaxed max-w-3xl mx-auto">
              Wego Pro Evictions and Bailiffs Support Services understand that
              eviction and legal property processes require careful handling
              with professionalism, precision, and respect. Our services are
              designed to support landlords, property managers, and legal
              professionals during court ordered evictions, property
              repossession, and enforcement procedures while maintaining order,
              safety, and compliance throughout the process.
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
                Evictions & Bailiffs Services
              </h2>
              <div className="w-16 h-1 bg-blue-600 mb-5 sm:mb-6 rounded-full"></div>

              <div className="space-y-3 sm:space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed">
                <p>
                  When legal property matters require swift and professional
                  support, Wego Pro Evictions and Bailiffs Services act as a
                  trusted partner for landlords, property managers, and legal
                  professionals. Our trained teams handle sensitive situations
                  with professionalism, respect, and full compliance with legal
                  procedures.
                </p>

                <p>
                  Whether assisting with court ordered evictions, serving legal
                  notices, or supporting property repossession processes, we
                  prioritise safety, compliance, and dignity for all parties
                  involved. Our structured and controlled approach helps ensure
                  that legal processes are carried out smoothly, lawfully, and
                  with minimal disruption.
                </p>

                <p>
                  We also provide vacant property security services to help
                  protect unoccupied sites from trespassing, theft, vandalism,
                  and unauthorized activity. Through regular monitoring, access
                  control support, and risk awareness measures, Wego Pro Ltd
                  helps keep vacant properties secure and well protected at all
                  times.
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

      {/* Get In Touch & Image Section - No shadow/hover effect on image */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Contact Form Component */}
            <ContactForm />

            {/* Image - No shadow, no hover effect, original appearance */}
            <div className="reveal" style={{ transitionDelay: "200ms" }}>
              <div className="w-full">
                {!eviction2Loaded && (
                  <div className="w-full h-64 sm:h-80 md:h-96 animate-pulse bg-gray-300"></div>
                )}
                <img
                  src={eviction2}
                  alt="Eviction Services"
                  className={`w-full h-auto object-cover transition-opacity duration-500 ${
                    eviction2Loaded ? "opacity-100" : "opacity-0"
                  }`}
                  style={{ display: "block" }}
                  onLoad={() => setEviction2Loaded(true)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Marvellous Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Why Choose Us
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Why Choose Wego Pro Evictions & Bailiffs
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {whyChooseFeatures.map((feature, index) => (
              <div
                key={index}
                className={`group bg-gray-50 rounded-2xl p-5 sm:p-6 shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 reveal`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-3xl sm:text-4xl">{feature.icon}</div>
                  <h3 className="text-base sm:text-lg font-bold text-gray-800">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed pl-12">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marvellous Eviction and Bailiffs Services Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Our Services
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Wego Pro Eviction and Bailiffs Services
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {evictionServices.map((service, index) => (
              <div
                key={index}
                className={`group bg-white rounded-2xl p-5 sm:p-6 shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 text-center reveal`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">
                  {service.icon}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-2 sm:mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Contact Component */}
      <ServicesContact
        heading={"Professional Support for Evictions and Repossessions"}
        subHeading={
          "Ensuring every operation is carried out safely, legally, and professionally."
        }
      />
    </main>
  );
}

export default EvictionsAndBailiffs;
