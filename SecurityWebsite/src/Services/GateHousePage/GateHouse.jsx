import { useState } from "react";
import ContactForm from "../../Components/ContactForm";
import ServicesSidebar from "../../Components/ServicesSidebar";
import ServicesContact from "../../Components/ServicesContact";
import gate1 from "./assets/GateHouse.png";
import gate2 from "./assets/GateHouse2.png";
import CallNow from "../../Components/CallNow";

function GateHouse() {
  const [gate1Loaded, setGate1Loaded] = useState(false);
  const [gate2Loaded, setGate2Loaded] = useState(false);

  // Why Choose Us features
  const whyChooseFeatures = [
    {
      title: "Vigilant Presence",
      description:
        "Wego Pro Gatehouse Security Services provides a constant and vigilant presence at entry points, ensuring all access and exit activity is closely monitored and unauthorized entry is prevented.",
      icon: "👁️",
    },
    {
      title: "Access Control Management",
      description:
        "We manage strict access control procedures at gate points, ensuring only authorized personnel, vehicles, and deliveries are allowed entry through proper verification and security checks.",
      icon: "🔑",
    },
    {
      title: "Visitor Screening",
      description:
        "Our security staff carry out detailed visitor and vehicle screening, including identity verification and checks, to maintain a secure and controlled site environment at all times.",
      icon: "🪪",
    },
    {
      title: "Emergency Response Readiness",
      description:
        "In case of incidents or emergencies, our gatehouse security personnel are trained to respond quickly and effectively while coordinating with relevant response teams when required.",
      icon: "🚨",
    },
  ];
  const gateServices = [
    {
      title: "Access Control and Verification",
      description:
        "Wego Pro Gatehouse Security Services manages strict access control procedures by verifying credentials and enforcing site security protocols to ensure only authorized entry and exit from your premises.",
      icon: "🔒",
    },
    {
      title: "Visitor Management",
      description:
        "We provide efficient visitor management services including screening registration and pass issuance to ensure secure yet smooth entry for all approved visitors.",
      icon: "📋",
    },
    {
      title: "Vehicle Control",
      description:
        "Our security personnel monitor and control all vehicle movements through access points including registration checks inspections and traffic coordination to prevent unauthorized access to restricted areas.",
      icon: "🚗",
    },
    {
      title: "Patrols and Surveillance",
      description:
        "Our gatehouse teams carry out regular patrols and continuous monitoring of entry points and surrounding areas to maintain security awareness and ensure rapid response to any suspicious activity.",
      icon: "📹",
    },
  ];

  return (
    <main className="bg-gray-50">
      {/* Hero Section - Optimized for Mobile */}
      <div className="relative h-[500px] sm:h-[500px] md:h-[550px] lg:h-[600px] overflow-hidden">
        {/* Skeleton Loader */}
        {!gate1Loaded && (
          <div className="absolute inset-0 w-full h-full animate-pulse bg-gray-300"></div>
        )}

        {/* Hero Image */}
        <img
          src={gate1}
          alt="Gate House Security"
          className={`w-full h-full object-cover transform scale-105 animate-slow-zoom transition-opacity duration-500 ${
            gate1Loaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setGate1Loaded(true)}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-black/70"></div>

        {/* Hero Content - Mobile Optimized */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            {/* Badge - Slightly larger on mobile */}
            <div className="mb-3 sm:mb-4 inline-block">
              <span className="bg-blue-500/20 backdrop-blur-sm text-blue-300 text-xs sm:text-sm md:text-base font-semibold px-3 sm:px-4 py-1 rounded-full border border-blue-400/30 animate-pulse">
                Professional Gate Security and Access Control
              </span>
            </div>

            {/* Title - Larger on mobile with proper spacing */}
            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 drop-shadow-2xl px-2">
              Gate House Security
            </h1>

            {/* Decorative Elements - Hidden on very small screens, visible on tablet+ */}
            <div className="hidden sm:flex items-center justify-center gap-3 mb-6">
              <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-r from-transparent to-blue-500"></div>
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-l from-transparent to-blue-500"></div>
            </div>

            {/* Description - REMOVED ON MOBILE, visible on tablet+ */}
            <p className="hidden md:block text-gray-200 text-base md:text-lg mb-6 md:mb-8 leading-relaxed max-w-3xl mx-auto">
              Wego Pro Gatehouse Security Services offers comprehensive access
              control solutions designed to strengthen entry point security and
              protect your premises from unauthorized access and potential
              threats. Our trained security personnel stationed at gate points
              ensure strict compliance with security procedures while
              maintaining a professional and efficient entry process for all
              authorized staff, visitors, and deliveries.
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
                Gate House Security
              </h2>
              <div className="w-16 h-1 bg-blue-600 mb-5 sm:mb-6 rounded-full"></div>

              <div className="space-y-3 sm:space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed">
                <p>
                  Gate House Security is a vital part of controlling access and
                  maintaining a safe and secure environment for your premises.
                  Wego Pro Ltd provides professional Gate House Security
                  solutions tailored to meet the specific requirements of your
                  site and operations.
                </p>

                <p>
                  Our trained security personnel are positioned at key entry and
                  exit points to monitor access, verify credentials, and ensure
                  that only authorized individuals, vehicles, and deliveries are
                  permitted on site. Through strict adherence to security
                  procedures, strong vigilance, and effective use of monitoring
                  systems, we help prevent unauthorized access and security
                  breaches.
                </p>

                <p>
                  You can rely on Wego Pro Ltd to deliver professional,
                  efficient, and dependable gatehouse security that safeguards
                  your property, staff, and operations at all times.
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
                {!gate2Loaded && (
                  <div className="w-full h-64 sm:h-80 md:h-96 animate-pulse bg-gray-300"></div>
                )}
                <img
                  src={gate2}
                  alt="Gate House Security Services"
                  className={`w-full h-auto object-cover transition-opacity duration-500 ${
                    gate2Loaded ? "opacity-100" : "opacity-0"
                  }`}
                  onLoad={() => setGate2Loaded(true)}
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
              Why Choose Wego Pro Security Services for Gate House Security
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
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="text-3xl sm:text-4xl">{feature.icon}</div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2 sm:mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marvellous Gate House Security Services Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Our Services
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Wego Pro Gate House Security Services
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {gateServices.map((service, index) => (
              <div
                key={index}
                className={`group bg-white rounded-2xl p-5 sm:p-6 shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 reveal`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                  <div className="text-2xl sm:text-3xl">{service.icon}</div>
                  <h3 className="text-base sm:text-lg font-bold text-gray-800">
                    {service.title}
                  </h3>
                </div>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed pl-8 sm:pl-12">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Contact Component */}
      <ServicesContact
        heading={"Secure Access. Complete Control."}
        subHeading={"Discover our professional Gate House security services."}
      />
    </main>
  );
}

export default GateHouse;
