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

  const whyChooseFeatures = [
    {
      title: "24/7 Vigilance",
      description:
        "Wego Pro Waking Watch and Fire Marshal Services provide continuous monitoring around the clock to identify and respond to potential fire risks at any time.",
      icon: "🕐",
    },
    {
      title: "Rapid Response",
      description:
        "Our fire marshals are trained to respond quickly and effectively to alarms and emergencies, helping to manage situations in a controlled and professional manner.",
      icon: "⚡",
    },
    {
      title: "Risk Assessment",
      description:
        "We conduct detailed fire risk assessments to identify hazards and support the development of effective fire safety measures tailored to each property.",
      icon: "📋",
    },
    {
      title: "Compliance Assurance",
      description:
        "Our services support compliance with fire safety regulations by maintaining structured monitoring and following established fire safety procedures.",
      icon: "✅",
    },
    {
      title: "Professionalism and Expertise",
      description:
        "Our fire marshals are fully trained professionals with strong knowledge of fire safety practices and emergency response procedures.",
      icon: "👨‍🚒",
    },
    {
      title: "Peace of Mind",
      description:
        "With Wego Pro Ltd, clients can be confident that their properties are under reliable fire safety supervision, ensuring safety and protection at all times.",
      icon: "😊",
    },
  ];

  const keyFeatures = [
    {
      title: "Proven Track Record",
      description:
        "Wego Pro Waking Watch and Fire Marshal Services have a strong history of delivering reliable fire safety solutions across residential, commercial, and mixed use properties.",
      icon: "🏆",
    },
    {
      title: "24/7 Availability",
      description:
        "Our fire marshal teams provide continuous monitoring and support at all times, ensuring immediate attention to fire safety risks whenever they arise.",
      icon: "🕐",
    },
    {
      title: "Customized Solutions",
      description:
        "We design tailored waking watch and fire marshal services based on the specific requirements of each property to ensure effective and compliant fire safety coverage.",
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
                Continuous Fire Safety Monitoring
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
              At Wego Pro Ltd, we understand the critical importance of fire
              safety in protecting lives and property. Our Waking Watch and Fire
              Marshal services provide continuous monitoring and rapid response
              to potential fire risks, ensuring the safety of occupants and the
              protection of assets across all types of buildings.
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
                  At Wego Pro Ltd, our Waking Watch and Fire Marshal services
                  are designed to provide continuous monitoring and rapid
                  response to fire risks, ensuring the safety of occupants and
                  the protection of property and assets.
                </p>

                <p>
                  Our trained fire marshals operate around the clock, carrying
                  out regular patrols and inspections to identify potential fire
                  hazards early and take proactive steps to reduce risk. With
                  specialist training in fire safety, emergency response, and
                  evacuation procedures, our team is fully prepared to manage a
                  wide range of fire related situations with confidence and
                  efficiency.
                </p>

                <p>
                  We place strong emphasis on compliance with fire safety
                  regulations and site specific requirements, carrying out risk
                  assessments and supporting tailored fire safety measures. Our
                  fire marshals maintain a visible and active presence on site,
                  helping ensure effective communication and coordination during
                  fire emergencies.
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
              Why Choose Wego Pro Security Services for Waking Watch/Fire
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
              Wego Pro Waking Watch and Fire Marshal Services integrate advanced
              monitoring technology including CCTV systems, remote surveillance
              solutions, and alarm response support. This integration enhances
              real time visibility across properties and enables rapid response
              to potential fire incidents, improving overall safety and fire
              risk management.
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
              Key Features of Wego Pro Waking Watch/Fire Marshals Services
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <div className="text-center mb-6 sm:mb-8 reveal">
            <p className="text-gray-600 text-sm sm:text-base max-w-3xl mx-auto">
              We engage in community outreach and awareness initiatives to
              promote fire prevention and evacuation best practices, helping
              residents and occupants understand how to respond effectively in
              emergency situations. This approach supports a stronger culture of
              safety and preparedness across all environments we serve. Trust
              Wego Pro Ltd to deliver reliable Waking Watch and Fire Marshal
              services that provide consistent fire risk monitoring,
              professional support, and enhanced protection for your property,
              ensuring safety and peace of mind at all times.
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
