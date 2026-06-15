import { useState } from "react";
import ContactForm from "../../Components/ContactForm";
import ServicesSidebar from "../../Components/ServicesSidebar";
import ServicesContact from "../../Components/ServicesContact";
import CallNow from "../../Components/CallNow";
import fire from "./assets/FireMarshals.png";
import fire2 from "./assets/FireMarshals2.png";

function FireMarshals() {
  const [fireLoaded, setFireLoaded] = useState(false);
  const [fire2Loaded, setFire2Loaded] = useState(false);

  // Why Choose Us features
  const whyChooseFeatures = [
    {
      title: "24/7 Vigilance",
      description:
        "Our trained fire marshals are on duty around the clock, monitoring properties for any signs of fire hazards or emergencies.",
      icon: "🕐",
    },
    {
      title: "Rapid Response",
      description:
        "In the event of a fire alarm activation or emergency, our fire marshals are trained to respond swiftly and effectively.",
      icon: "⚡",
    },
    {
      title: "Risk Assessment",
      description:
        "We conduct thorough risk assessments of properties to identify potential fire hazards and develop customized fire safety plans.",
      icon: "📋",
    },
    {
      title: "Compliance Assurance",
      description:
        "Our Waking Watch/Fire Marshals services ensure compliance with fire safety regulations and requirements.",
      icon: "✅",
    },
    {
      title: "Professionalism and Expertise",
      description:
        "Our fire marshals are highly trained professionals with extensive experience in fire safety and emergency response.",
      icon: "👨‍🚒",
    },
    {
      title: "Peace of Mind",
      description:
        "With Marvellous Security Services, property owners can have peace of mind knowing that their properties are in safe hands.",
      icon: "😊",
    },
  ];

  // Key Features
  const keyFeatures = [
    {
      title: "Proven Track Record",
      description:
        "We have a proven track record of providing effective fire safety solutions for a wide range of properties, from residential buildings to commercial complexes.",
      icon: "🏆",
    },
    {
      title: "24/7 Availability",
      description:
        "Our fire marshals are available 24/7, ensuring continuous monitoring and rapid response to emergencies, day or night.",
      icon: "🕐",
    },
    {
      title: "Customized Solutions",
      description:
        "We tailor our Waking Watch/Fire Marshals services to meet the unique needs and requirements of each property.",
      icon: "🎯",
    },
  ];

  return (
    <main className="bg-gray-50">
      {/* Hero Section - Optimized for Mobile */}
      <div className="relative h-[500px] sm:h-[500px] md:h-[550px] lg:h-[600px] overflow-hidden">
        {/* Skeleton Loader */}
        {!fireLoaded && (
          <div className="absolute inset-0 w-full h-full animate-pulse bg-gray-300"></div>
        )}

        {/* Hero Image */}
        <img
          src={fire}
          alt="Waking Watch and Fire Marshals"
          className={`w-full h-full object-cover transform scale-105 animate-slow-zoom transition-opacity duration-500 ${
            fireLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setFireLoaded(true)}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-black/70"></div>

        {/* Hero Content - Mobile Optimized */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            {/* Badge */}
            <div className="mb-3 sm:mb-4 inline-block">
              <span className="bg-blue-500/20 backdrop-blur-sm text-blue-300 text-xs sm:text-sm md:text-base font-semibold px-3 sm:px-4 py-1 rounded-full border border-blue-400/30 animate-pulse">
                24/7 Fire Safety Solutions
              </span>
            </div>

            {/* Title */}
            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 drop-shadow-2xl px-2">
              Waking Watch/Fire Marshals
            </h1>

            {/* Decorative Elements */}
            <div className="hidden sm:flex items-center justify-center gap-3 mb-6">
              <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-r from-transparent to-blue-500"></div>
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-l from-transparent to-blue-500"></div>
            </div>

            {/* Description - REMOVED ON MOBILE */}
            <p className="hidden md:block text-gray-200 text-base md:text-lg mb-6 md:mb-8 leading-relaxed max-w-3xl mx-auto">
              At Marvellous Security Services, we understand the critical
              importance of fire safety in protecting lives and properties. Our
              Waking Watch/Fire Marshals services are designed to provide
              vigilant monitoring and rapid response to fire hazards, ensuring
              the safety and security of occupants and assets.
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
                Waking Watch/Fire Marshals
              </h2>
              <div className="w-16 h-1 bg-blue-600 mb-5 sm:mb-6 rounded-full"></div>

              <div className="space-y-3 sm:space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed">
                <p>
                  At Marvellous Security Services, our Waking Watch/Fire
                  Marshals services are designed to provide vigilant monitoring
                  and rapid response to fire hazards, ensuring the safety and
                  security of occupants and assets.
                </p>
                <p>
                  Our trained fire marshals are on duty 24/7, conducting regular
                  patrols and inspections to detect potential risks early and
                  take proactive measures to mitigate them. With specialized
                  training in fire safety, emergency response, and evacuation
                  procedures, our fire marshals are equipped to handle a wide
                  range of fire-related scenarios with confidence and
                  efficiency.
                </p>
                <p>
                  We prioritize compliance with fire safety regulations and
                  requirements, conducting thorough risk assessments of
                  properties and developing customized fire safety plans to meet
                  or exceed industry standards. Our fire marshals maintain a
                  visible presence on the premises, facilitating effective
                  communication and coordination during fire emergencies.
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

      {/* Get In Touch & Image Section - Contact Form on LEFT, Image on RIGHT */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Contact Form Component - LEFT side */}
            <div className="reveal order-1">
              <ContactForm />
            </div>

            {/* Image - RIGHT side */}
            <div
              className="reveal order-2"
              style={{ transitionDelay: "200ms" }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-500 hover:scale-105">
                {!fire2Loaded && (
                  <div className="w-full h-64 sm:h-80 md:h-96 animate-pulse bg-gray-300"></div>
                )}
                <img
                  src={fire2}
                  alt="Fire Marshal Services"
                  className={`w-full h-auto object-cover transition-opacity duration-500 ${
                    fire2Loaded ? "opacity-100" : "opacity-0"
                  }`}
                  onLoad={() => setFire2Loaded(true)}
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
              Why Choose Marvellous Security Services for Waking Watch/Fire
              Marshals
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {whyChooseFeatures.map((feature, index) => (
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

          {/* Technology Note */}
          <div className="mt-8 sm:mt-12 bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 sm:p-8 text-center reveal">
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              Marvellous Construction Security leverages advanced surveillance
              technology such as CCTV cameras, remote monitoring systems, and
              alarm response services. This integration enhances our ability to
              monitor properties in real-time and respond promptly to any fire
              incidents.
            </p>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Our Services
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Key Features of Our Waking Watch/Fire Marshals Services
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <div className="text-center mb-6 sm:mb-8 reveal">
            <p className="text-gray-600 text-sm sm:text-base max-w-3xl mx-auto">
              We engage in community outreach and education to raise awareness
              about fire prevention and evacuation procedures, empowering
              communities with knowledge and resources to create a culture of
              safety and preparedness. Trust Marvellous Security Services to
              provide reliable and effective Waking Watch/Fire Marshals services
              for your property, ensuring peace of mind and protection against
              fire hazards and emergencies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {keyFeatures.map((feature, index) => (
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
        heading={"24/7 Fire Safety You Can Trust"}
        subHeading={
          "Contact us for professional Waking Watch and Fire Marshal support."
        }
      />
    </main>
  );
}

export default FireMarshals;
