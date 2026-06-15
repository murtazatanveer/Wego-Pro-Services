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

  const keyFeatures = [
    {
      title: "Crowd Management",
      description:
        "Wego Pro Venue Security Services ensures safe and orderly movement of audiences through professional crowd management at entry points seating areas and exit routes during events.",
      icon: "👥",
    },
    {
      title: "Access Control",
      description:
        "We implement strict access control procedures to regulate entry into theatres and halls ensuring only authorized staff performers and guests are permitted inside restricted areas.",
      icon: "🔑",
    },
    {
      title: "Asset Protection",
      description:
        "Our security teams help protect valuable venue assets including stage equipment lighting sound systems and other technical resources from damage or unauthorized access.",
      icon: "🎭",
    },
    {
      title: "Emergency Preparedness",
      description:
        "Our personnel are trained to respond quickly to emergencies including medical incidents disturbances or evacuations ensuring safety and maintaining control of the situation.",
      icon: "🚨",
    },
    {
      title: "Customer Service",
      description:
        "Wego Pro Ltd combines strong security presence with professional customer service to ensure a safe and positive experience for all venue visitors and staff.",
      icon: "⭐",
    },
    {
      title: "VIP Protection Services",
      description:
        "We provide discreet and reliable VIP protection services for high profile guests ensuring their safety privacy and comfort throughout the event.",
      icon: "👑",
    },
  ];
  const whyChooseFeatures = [
    {
      title: "Specialized Expertise",
      description:
        "Wego Pro Venue Security Services brings extensive experience in securing theatres halls and entertainment venues, allowing us to effectively manage the unique risks and operational challenges of these environments.",
      icon: "🎯",
    },
    {
      title: "Professionalism and Reliability",
      description:
        "We maintain consistently high standards of professionalism and reliability across all venue security operations, ensuring dependable service delivery at every event.",
      icon: "🤝",
    },
    {
      title: "Tailored Solutions",
      description:
        "We design venue specific security plans based on the unique layout audience type and operational needs of each theatre or hall to ensure effective and practical protection.",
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
                Professional Venue Security Services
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
              essential to ensure the safety and well being of occupants and
              assets within your property. At Wego Pro Ltd, we provide
              comprehensive venue security solutions designed to support the
              safety and smooth operation of theatres, halls, and other public
              venues by ensuring critical safety systems and security measures
              remain effective and reliable.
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
                  At Wego Pro Ltd, our commitment to venue safety extends beyond
                  the delivery of security services. We provide ongoing support,
                  professional guidance, and practical assistance to ensure
                  theatres, halls, and event venues remain secure and well
                  managed at all times.
                </p>

                <p>
                  Whether you need advice on security procedures, support in
                  understanding risk assessments, or assistance during urgent
                  situations, our team is available to provide reliable help
                  whenever required, ensuring smooth and safe venue operations.
                </p>

                <p>
                  As part of our comprehensive venue security solutions, Wego
                  Pro Ltd also supports the development and implementation of
                  effective emergency response plans. These plans help staff and
                  occupants respond in a structured and coordinated way during
                  incidents, ensuring safety, reducing risk, and maintaining
                  control in critical situations.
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
              Key Features Wego Pro Theatres and Halls Security Services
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
              Trust Wego Pro Ltd to deliver reliable and effective security
              solutions for theatres and halls. Contact us today to learn more
              about our services and how we can support the safety and security
              requirements of your venue.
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
              Why Choose Wego Pro Security Services for Theatres and Halls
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
