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
        "Our receptionists and concierge personnel are trained to embody professionalism and courtesy at all times. Whether greeting visitors, assisting occupants, or handling inquiries, our team delivers exceptional customer service with a friendly demeanor and a helpful attitude.",
      icon: "🤝",
    },
    {
      title: "Security Expertise",
      description:
        "Security is our top priority. Our receptionists and concierge personnel undergo rigorous training in security protocols, access control procedures, and emergency response techniques. They are equipped to handle various security situations with confidence and efficiency.",
      icon: "🛡️",
    },
    {
      title: "Access Control and Visitor Management",
      description:
        "We manage access control systems and visitor registration processes to ensure that only authorized individuals gain entry to your premises. Our team verifies credentials, issues visitor badges, and monitors arrivals and departures.",
      icon: "🔑",
    },
    {
      title: "Communication and Coordination",
      description:
        "Effective communication is key to successful reception and concierge services. Our team serves as a central point of contact, liaising with building occupants, tenants, vendors, and external stakeholders to facilitate smooth operations.",
      icon: "📞",
    },
  ];

  // Services offered features
  const servicesOffered = [
    {
      title: "Greeting and Assisting Visitors",
      description:
        "Our receptionists extend a warm welcome to visitors, providing directions, information, and assistance as needed.",
      icon: "👋",
    },
    {
      title: "Access Control Management",
      description:
        "We manage access control systems, monitor entry and exit points, and enforce security protocols to prevent unauthorized access.",
      icon: "🚪",
    },
    {
      title: "Package and Mail Handling",
      description:
        "Our team handles incoming and outgoing packages and mail, ensuring timely delivery and secure storage.",
      icon: "📦",
    },
    {
      title: "Emergency Response and Crisis Management",
      description:
        "In the event of emergencies or security incidents, our receptionists and concierge personnel are trained to respond swiftly and effectively.",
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
                Professional Front Desk Solutions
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
              Marvellous Security Services redefines the role of reception and
              concierge services by seamlessly blending hospitality with
              stringent security protocols. Our Reception & Concierge services
              provide a warm, welcoming atmosphere while ensuring the safety and
              security of your premises and occupants. From corporate offices
              and residential buildings to hotels and event venues, we set the
              standard for professionalism.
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
                  First impressions matter, and our Reception & Concierge
                  services ensure that your visitors and occupants experience
                  professionalism, hospitality, and security from the moment
                  they enter your premises.
                </p>
                <p>
                  Marvellous Security Services provides trained receptionists
                  and concierge personnel who excel in providing a welcoming
                  atmosphere while maintaining strict security protocols. From
                  greeting guests and managing access control to handling
                  inquiries and providing assistance, our team ensures a
                  seamless and secure experience for everyone who enters your
                  establishment.
                </p>
                <p>
                  With our focus on customer service excellence and security
                  expertise, we elevate the standards of reception and concierge
                  services for your peace of mind, including retail security
                  services. Marvellous Security Services your trusted concierge
                  service company in Manchester.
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
              Why Choose Marvellous Security Services for Reception & Concierge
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
              Marvellous's Reception & Concierge Services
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
