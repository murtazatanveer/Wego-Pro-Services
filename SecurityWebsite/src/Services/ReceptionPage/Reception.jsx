import { useState } from "react";
import ServicesSidebar from "../../Components/ServicesSidebar";
import ContactForm from "../../Components/ContactForm";
import ServicesContact from "../../Components/ServicesContact";
import recep1 from "./assets/Reception.png";
import recep2 from "./assets/Reception2.png";
import CallNow from "../../Components/CallNow";

function Reception() {
  const [recep1Loaded, setRecep1Loaded] = useState(false);
  const [recep2Loaded, setRecep2Loaded] = useState(false);

  // Why Choose Us features
  const whyChooseFeatures = [
    {
      title: "Professionalism and Courtesy",
      description:
        "Wego Pro Reception and Concierge Services staff are trained to deliver consistent professionalism and courtesy while welcoming visitors, assisting occupants, and handling front desk responsibilities with a customer focused approach.",
      icon: "🤝",
    },
    {
      title: "Security Expertise",
      description:
        "Our reception and concierge personnel are trained in security awareness, access control procedures, and emergency response, ensuring a safe and well managed front desk environment at all times.",
      icon: "🛡️",
    },
    {
      title: "Access Control and Visitor Management",
      description:
        "We manage secure access control and visitor registration processes, ensuring only authorized individuals are granted entry through proper verification and monitoring procedures.",
      icon: "🔑",
    },
    {
      title: "Communication and Coordination",
      description:
        "Our team acts as a central communication point between occupants, visitors, tenants, and management to ensure smooth coordination and efficient daily operations within the premises.",
      icon: "📞",
    },
  ];

  // Services offered features
  const servicesOffered = [
    {
      title: "Greeting and Assisting Visitors",
      description:
        "Wego Pro Reception and Concierge Services ensures every visitor is welcomed professionally, guided appropriately, and supported with accurate information and assistance upon arrival.",
      icon: "👋",
    },
    {
      title: "Access Control Management",
      description:
        "We manage access control systems and monitor entry points to ensure that only authorized individuals are granted access in line with established security procedures.",
      icon: "🚪",
    },
    {
      title: "Package and Mail Handling",
      description:
        "Our front desk personnel handle incoming and outgoing mail and parcels with care, ensuring secure tracking, organized distribution, and timely delivery.",
      icon: "📦",
    },
    {
      title: "Emergency Response and Crisis Management",
      description:
        "Our reception and concierge staff are trained to respond quickly and effectively during emergencies, following established procedures to support safety and incident control.",
      icon: "🚨",
    },
  ];

  return (
    <main className="bg-gray-50">
      {/* Hero Section - Optimized for Mobile */}
      <div className="relative h-[500px] sm:h-[500px] md:h-[550px] lg:h-[600px] overflow-hidden">
        {/* Skeleton Loader */}
        {!recep1Loaded && (
          <div className="absolute inset-0 w-full h-full animate-pulse bg-gray-300"></div>
        )}

        {/* Hero Image */}
        <img
          src={recep1}
          alt="Reception and Concierge"
          className={`w-full h-full object-cover transform scale-105 animate-slow-zoom transition-opacity duration-500 ${
            recep1Loaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setRecep1Loaded(true)}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-black/70"></div>

        {/* Hero Content - Mobile Optimized */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            {/* Badge - Slightly larger on mobile */}
            <div className="mb-3 sm:mb-4 inline-block">
              <span className="bg-blue-500/20 backdrop-blur-sm text-blue-300 text-xs sm:text-sm md:text-base font-semibold px-3 sm:px-4 py-1 rounded-full border border-blue-400/30 animate-pulse">
                Professional Reception Services
              </span>
            </div>

            {/* Title - Larger on mobile with proper spacing */}
            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 drop-shadow-2xl px-2">
              Reception & Concierge
            </h1>

            {/* Decorative Elements - Hidden on very small screens, visible on tablet+ */}
            <div className="hidden sm:flex items-center justify-center gap-3 mb-6">
              <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-r from-transparent to-blue-500"></div>
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-l from-transparent to-blue-500"></div>
            </div>

            {/* Description - REMOVED ON MOBILE, visible on tablet+ */}
            <p className="hidden md:block text-gray-200 text-base md:text-lg mb-6 md:mb-8 leading-relaxed max-w-3xl mx-auto">
              Wego Pro Reception and Concierge Services redefine front desk
              operations by combining professional hospitality with robust
              security protocols. Our services create a welcoming and
              professional environment while ensuring the safety and security of
              your premises, staff, and visitors. From corporate offices and
              commercial buildings to residential complexes and managed
              facilities, we deliver a consistent standard of professionalism
              and dependable front desk security support.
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
                Reception & Concierge
              </h2>
              <div className="w-16 h-1 bg-blue-600 mb-5 sm:mb-6 rounded-full"></div>

              <div className="space-y-3 sm:space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed">
                <p>
                  First impressions matter, and Wego Pro Reception and Concierge
                  Services ensure every visitor and occupant experiences
                  professionalism, hospitality, and security from the moment
                  they enter your premises.
                </p>

                <p>
                  Wego Pro Ltd provides trained reception and concierge
                  personnel who combine strong customer service skills with
                  strict security awareness. From welcoming guests and managing
                  access control to handling inquiries and supporting daily
                  front desk operations, our team ensures a smooth, secure, and
                  professional experience for everyone entering your facility.
                </p>

                <p>
                  With a focus on service quality and security excellence, Wego
                  Pro Reception and Concierge Services enhance front desk
                  operations across corporate offices, commercial buildings, and
                  managed properties, delivering reliability, professionalism,
                  and peace of mind at every interaction.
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
                {!recep2Loaded && (
                  <div className="w-full h-64 sm:h-80 md:h-96 animate-pulse bg-gray-300"></div>
                )}
                <img
                  src={recep2}
                  alt="Reception Services"
                  className={`w-full h-auto object-cover transition-opacity duration-500 ${
                    recep2Loaded ? "opacity-100" : "opacity-0"
                  }`}
                  onLoad={() => setRecep2Loaded(true)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Marvellous Security Services Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Why Choose Us
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Why Choose Wego Pro Security Services for Reception & Concierge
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

      {/* Marvellous's Reception & Concierge Services Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Our Services
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Wego Pro Reception & Concierge Services
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {servicesOffered.map((service, index) => (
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
        heading={"Enhance Your Guest Experience ?"}
        subHeading={"Let's create a welcoming experience for your visitors."}
      />
    </main>
  );
}

export default Reception;
