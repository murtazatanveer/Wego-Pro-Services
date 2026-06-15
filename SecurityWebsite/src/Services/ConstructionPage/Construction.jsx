// src/pages/services/Construction.jsx
import { useState } from "react";
import cons from "./assets/Construction.png";
import site from "./assets/Site.png";
import ServicesSidebar from "../../Components/ServicesSidebar";
import ContactForm from "../../Components/ContactForm";
import ServicesContact from "../../Components/ServicesContact";
import CallNow from "../../Components/CallNow";

function Construction() {
  const [consLoaded, setConsLoaded] = useState(false);
  const [siteLoaded, setSiteLoaded] = useState(false);

  // Why Choose Us features
  const features = [
    {
      title: "Comprehensive Site Assessment",
      description:
        "We evaluate potential security risks, access points, and vulnerabilities to develop a tailored security plan that addresses the specific needs of your project.",
      icon: "🔍",
    },
    {
      title: "Strategic Security Planning",
      description:
        "Based on the site assessment, we develop a strategic security plan that includes the deployment of manned guards, surveillance technology, access control measures, and other security protocols.",
      icon: "📋",
    },
    {
      title: "Manned Guarding Services",
      description:
        "Our professional security officers provide a visible and proactive presence on your construction site. They monitor access points, conduct regular patrols.",
      icon: "👮",
    },
    {
      title: "Access Control Solutions",
      description:
        "Controlling access to your construction site is crucial for security. We implement access control measures, including identity verification and restricted entry points.",
      icon: "🚪",
    },
    {
      title: "Equipment and Asset Protection",
      description:
        "Construction sites are often targeted for equipment theft. Our security measures include the protection of valuable machinery and assets.",
      icon: "🏗️",
    },
    {
      title: "Tailored Security Solutions",
      description:
        "We recognize that each construction project is unique. Our security solutions are tailored to the specific requirements of your site.",
      icon: "🎯",
    },
  ];

  // How it works steps
  const steps = [
    {
      title: "Comprehensive Site Assessment",
      description:
        "Our process kicks off with a thorough assessment of your construction site. We meticulously analyze the layout, potential risks, access points, and vulnerabilities specific to your project.",
      number: "01",
    },
    {
      title: "Tailored Security Plan Development",
      description:
        "Based on the site assessment, we develop a customized security plan that aligns with the unique needs of your construction project.",
      number: "02",
    },
    {
      title: "Emergency Response Readiness",
      description:
        "Recognizing the dynamic nature of construction sites, our security team is equipped and trained to respond swiftly to emergencies.",
      number: "03",
    },
    {
      title: "Continuous Adaptation",
      description:
        "Construction projects evolve, and so do security requirements. We maintain an adaptable approach, continuously evaluating and adapting our security measures.",
      number: "04",
    },
  ];

  return (
    <main className="bg-gray-50">
      {/* Hero Section - Optimized for Mobile */}
      <div className="relative h-[500px] sm:h-[500px] md:h-[550px] lg:h-[600px] overflow-hidden">
        {/* Skeleton Loader */}
        {!consLoaded && (
          <div className="absolute inset-0 w-full h-full animate-pulse bg-gray-300"></div>
        )}

        {/* Hero Image */}
        <img
          src={cons}
          alt="Construction Security"
          className={`w-full h-full object-cover transform scale-105 animate-slow-zoom transition-opacity duration-500 ${
            consLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setConsLoaded(true)}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-black/70"></div>

        {/* Hero Content - Mobile Optimized */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            {/* Badge - Slightly larger on mobile */}
            <div className="mb-3 sm:mb-4 inline-block">
              <span className="bg-blue-500/20 backdrop-blur-sm text-blue-300 text-xs sm:text-sm md:text-base font-semibold px-3 sm:px-4 py-1 rounded-full border border-blue-400/30 animate-pulse">
                Site Security Solutions
              </span>
            </div>

            {/* Title - Larger on mobile with proper spacing */}
            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 drop-shadow-2xl px-2">
              Construction Security
            </h1>

            {/* Decorative Elements - Hidden on very small screens, visible on tablet+ */}
            <div className="hidden sm:flex items-center justify-center gap-3 mb-6">
              <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-r from-transparent to-blue-500"></div>
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-l from-transparent to-blue-500"></div>
            </div>

            {/* Description - REMOVED ON MOBILE, visible on tablet+ */}
            <p className="hidden md:block text-gray-200 text-base md:text-lg mb-6 md:mb-8 leading-relaxed max-w-3xl mx-auto">
              Construction sites are dynamic environments with unique security
              challenges. Marvellous Construction Security is your trusted
              partner in safeguarding construction projects of all sizes. We
              understand the complexities of construction site security services
              and offer tailored solutions to protect your assets, equipment,
              and personnel throughout the project lifecycle.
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
                Construction Security
              </h2>
              <div className="w-16 h-1 bg-blue-600 mb-5 sm:mb-6 rounded-full"></div>

              <div className="space-y-3 sm:space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed">
                <p>
                  Construction sites can be extremely dangerous places and can
                  also contain very expensive plant and equipment. Obviously,
                  when you mix these two variables, it can be a place that could
                  attract thieves and also cause serious harm and injury if
                  there isn't a suitable and sufficient presence on-site to
                  assist in controlling these risks.
                </p>
                <p>
                  Marvellous Security Services Limited, provide value and
                  competence in abundance when it comes to construction security
                  services. We have years of experience in providing Security
                  Industry Authority licenced security officers that provide the
                  following:
                </p>
                <ul className="space-y-1.5 sm:space-y-2 list-disc pl-5">
                  <li>
                    A physical and visual deterrent. A qualified first aider.
                  </li>
                  <li>Control for access and egress to and from your site.</li>
                  <li>
                    A valuable point of liaison if required, who has excellent
                    written and communication skills.
                  </li>
                  <li>
                    Someone who can conduct regular patrols if and when
                    required.
                  </li>
                </ul>
                <p>
                  Whilst we are based in Manchester, we provide our construction
                  security and commercial property security services on a
                  national scale, including locations such as Scotland, Wales,
                  London, Birmingham, Liverpool, and their respective
                  surrounding areas.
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

      {/* Get In Touch Section with ContactForm */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Contact Form Component */}
            <ContactForm />

            {/* Image */}
            <div className="reveal" style={{ transitionDelay: "200ms" }}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-500 hover:scale-105">
                {!siteLoaded && (
                  <div className="w-full h-64 sm:h-80 md:h-96 animate-pulse bg-gray-300"></div>
                )}
                <img
                  src={site}
                  alt="Construction Site"
                  className={`w-full h-auto object-cover transition-opacity duration-500 ${
                    siteLoaded ? "opacity-100" : "opacity-0"
                  }`}
                  onLoad={() => setSiteLoaded(true)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Why Choose Us
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Why Choose Marvellous Construction Security
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`group bg-gray-50 rounded-2xl p-5 sm:p-6 shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 reveal`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2 sm:mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Technology Integration Note */}
          <div className="mt-8 sm:mt-12 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 sm:p-8 text-center text-white reveal">
            <p className="text-sm sm:text-base md:text-lg leading-relaxed">
              Marvellous Construction Security leverages advanced surveillance
              technology such as CCTV cameras and remote monitoring systems.
              This integration enhances our ability to monitor the entire
              construction site in real-time and respond promptly to any
              security incidents.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Our Process
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              How Marvellous Construction Security Works
            </h2>
            <p className="text-gray-600 mt-3 sm:mt-4 text-sm sm:text-base max-w-2xl mx-auto">
              Building a Fortified Shield for Your Construction Site
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`group flex gap-4 sm:gap-6 p-5 sm:p-6 bg-white rounded-2xl hover:shadow-lg transition-all duration-500 transform hover:-translate-y-1 reveal`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-600 opacity-30">
                  {step.number}
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2 sm:mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServicesContact
        heading={"Keeping Your Site Protected 24/7 ?"}
        subHeading={"Let's build a security plan for your site."}
      />
    </main>
  );
}

export default Construction;
