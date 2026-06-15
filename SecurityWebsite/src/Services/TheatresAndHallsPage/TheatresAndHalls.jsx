import { useState } from "react";
import ServicesSidebar from "../../Components/ServicesSidebar";
import ContactForm from "../../Components/ContactForm";
import ServicesContact from "../../Components/ServicesContact";
import CallNow from "../../Components/CallNow";
import theatre from "./assets/Theatres.png";
import theatre2 from "./assets/Theatres2.png";

function TheatresAndHall() {
  const [theatreLoaded, setTheatreLoaded] = useState(false);
  const [theatre2Loaded, setTheatre2Loaded] = useState(false);

  // Key Features
  const keyFeatures = [
    {
      title: "Crowd Management",
      description:
        "Our experienced security personnel are trained in crowd management techniques to ensure orderly entry, seating, and exit of patrons during events.",
      icon: "👥",
    },
    {
      title: "Access Control",
      description:
        "Marvellous Security Services implements strict access control measures to prevent unauthorized entry and ensure the safety of performers and staff.",
      icon: "🔑",
    },
    {
      title: "Asset Protection",
      description:
        "We understand the value of assets and equipment within theatres and halls, including stage props, lighting, sound systems, and merchandise.",
      icon: "🎭",
    },
    {
      title: "Emergency Preparedness",
      description:
        "In the event of emergencies such as medical incidents, disturbances, or evacuations, our security team is trained to respond swiftly and effectively.",
      icon: "🚨",
    },
    {
      title: "Customer Service",
      description:
        "While maintaining a strong security presence, Marvellous Security Services prioritizes exceptional customer service to enhance the overall experience.",
      icon: "⭐",
    },
    {
      title: "VIP Protection Services",
      description:
        "For high-profile events or VIP guests attending performances, Marvellous Security Services offers VIP protection services to ensure their safety and privacy.",
      icon: "👑",
    },
  ];

  // Why Choose Us features
  const whyChooseFeatures = [
    {
      title: "Specialized Expertise",
      description:
        "Our security team has extensive experience working in theatres, concert halls, and event venues, enabling us to understand and address the unique security challenges faced by these environments.",
      icon: "🎯",
    },
    {
      title: "Professionalism and Reliability",
      description:
        "Marvellous Security Services is committed to upholding the highest standards of professionalism and reliability in all our security operations.",
      icon: "🤝",
    },
    {
      title: "Tailored Solutions",
      description:
        "We recognize that every theatre and hall has its own set of security requirements and priorities. Our solutions are customized to meet your specific needs.",
      icon: "📋",
    },
  ];

  return (
    <main className="bg-gray-50">
      {/* Hero Section - Optimized for Mobile */}
      <div className="relative h-[500px] sm:h-[500px] md:h-[550px] lg:h-[600px] overflow-hidden">
        {/* Skeleton Loader */}
        {!theatreLoaded && (
          <div className="absolute inset-0 w-full h-full animate-pulse bg-gray-300"></div>
        )}

        {/* Hero Image */}
        <img
          src={theatre}
          alt="Theatres and Halls Security"
          className={`w-full h-full object-cover transform scale-105 animate-slow-zoom transition-opacity duration-500 ${
            theatreLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setTheatreLoaded(true)}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-black/70"></div>

        {/* Hero Content - Mobile Optimized */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            {/* Badge */}
            <div className="mb-3 sm:mb-4 inline-block">
              <span className="bg-blue-500/20 backdrop-blur-sm text-blue-300 text-xs sm:text-sm md:text-base font-semibold px-3 sm:px-4 py-1 rounded-full border border-blue-400/30 animate-pulse">
                Venue Security Solutions
              </span>
            </div>

            {/* Title */}
            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 drop-shadow-2xl px-2">
              Theatres and Halls Security
            </h1>

            {/* Decorative Elements */}
            <div className="hidden sm:flex items-center justify-center gap-3 mb-6">
              <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-r from-transparent to-blue-500"></div>
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-l from-transparent to-blue-500"></div>
            </div>

            {/* Description - REMOVED ON MOBILE */}
            <p className="hidden md:block text-gray-200 text-base md:text-lg mb-6 md:mb-8 leading-relaxed max-w-3xl mx-auto">
              Regular testing and maintenance of fire alarm systems are
              essential to ensure the safety and well-being of occupants and
              assets within your property. At Marvellous Security Services, we
              offer comprehensive security solutions designed to verify the
              functionality and effectiveness of your venue's safety measures.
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
                Theatres and Halls Security
              </h2>
              <div className="w-16 h-1 bg-blue-600 mb-5 sm:mb-6 rounded-full"></div>

              <div className="space-y-3 sm:space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed">
                <p>
                  At Marvellous Security Services, our commitment to your safety
                  doesn't end with the completion of a security assessment. We
                  provide continued support and expertise, offering advice,
                  guidance, and assistance whenever you need it.
                </p>
                <p>
                  Whether you have questions about security regulations, need
                  help interpreting security assessments, or require emergency
                  assistance, our team is here to support you every step of the
                  way.
                </p>
                <p>
                  As part of our comprehensive security services, Marvellous
                  Security Services can assist venue owners and managers in
                  developing and implementing emergency response plans. These
                  plans outline procedures for occupants and staff to follow in
                  the event of a security incident, ensuring a coordinated and
                  efficient response that prioritizes safety and minimizes risk.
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
            <ContactForm />

            {/* Image */}
            <div className="reveal" style={{ transitionDelay: "200ms" }}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-500 hover:scale-105">
                {!theatre2Loaded && (
                  <div className="w-full h-64 sm:h-80 md:h-96 animate-pulse bg-gray-300"></div>
                )}
                <img
                  src={theatre2}
                  alt="Theatre Security"
                  className={`w-full h-auto object-cover transition-opacity duration-500 ${
                    theatre2Loaded ? "opacity-100" : "opacity-0"
                  }`}
                  onLoad={() => setTheatre2Loaded(true)}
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
              Our Services
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Key Features Marvellous Theatres and Halls Security Services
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
                <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-2 sm:mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Trust Message */}
          <div className="mt-8 sm:mt-12 bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 sm:p-8 text-center reveal">
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              Trust Marvellous Security Services to provide you with reliable
              and effective security solutions for theatres and halls. Contact
              us today to learn more about our services and how we can support
              your venue's security needs.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Why Choose Us
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Why Choose Marvellous Security Services for Theatres and Halls
              Security
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {whyChooseFeatures.map((feature, index) => (
              <div
                key={index}
                className={`group bg-white rounded-2xl p-5 sm:p-6 shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 text-center reveal`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-2 sm:mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Contact Component */}
      <ServicesContact
        heading={"Ready to Secure Your Theatre or Event Venue?"}
        subHeading={
          "Protect your audience, staff, and facilities with confidence"
        }
      />
    </main>
  );
}

export default TheatresAndHall;
