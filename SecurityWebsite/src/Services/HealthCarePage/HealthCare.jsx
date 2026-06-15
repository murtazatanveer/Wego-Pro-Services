import { useState } from "react";
import ServicesSidebar from "../../Components/ServicesSidebar";
import ContactForm from "../../Components/ContactForm";
import ServicesContact from "../../Components/ServicesContact";
import health from "./assets/Health.png";
import health2 from "./assets/Health2.png";
import CallNow from "../../Components/CallNow";

function HealthCare() {
  const [healthLoaded, setHealthLoaded] = useState(false);
  const [health2Loaded, setHealth2Loaded] = useState(false);

  // Why Choose Us features
  const whyChooseFeatures = [
    {
      title: "Expertise in Healthcare Environments",
      description:
        "We have extensive experience in providing security services to hospitals and healthcare facilities, understanding the unique challenges and requirements of the sector.",
      icon: "🏥",
    },
    {
      title: "Compassionate and Professional Staff",
      description:
        "Our security personnel are trained to interact professionally and compassionately with patients, visitors, and healthcare staff.",
      icon: "🤝",
    },
    {
      title: "24/7 Security Coverage",
      description:
        "Our security services are available around the clock, providing continuous monitoring and response to any incidents that may arise at any time.",
      icon: "🕐",
    },
    {
      title: "Collaboration with Healthcare Teams",
      description:
        "We work closely with hospital administration and medical staff to create integrated security solutions that align with patient care goals and operational needs.",
      icon: "👥",
    },
    {
      title: "Compliance with Healthcare Regulations",
      description:
        "Our services comply with all relevant healthcare regulations and standards, ensuring that patient safety and confidentiality are maintained at all times.",
      icon: "📋",
    },
    {
      title: "Surveillance and Monitoring",
      description:
        "Our state-of-the-art CCTV systems provide comprehensive surveillance coverage throughout the facility. Continuous monitoring allows for quick detection of any suspicious activity.",
      icon: "📹",
    },
  ];

  // Approach to Healthcare Security features
  const approachFeatures = [
    {
      title: "Tailored Security Solutions",
      description:
        "We understand that each healthcare facility has its own set of security needs. Our team conducts thorough assessments to develop customized security plans.",
      icon: "🎯",
    },
    {
      title: "Highly Trained Security Personnel",
      description:
        "Our security officers are not only trained in security protocols but are also skilled in handling the sensitive nature of healthcare environments.",
      icon: "👮",
    },
    {
      title: "Access Control",
      description:
        "Controlling access to sensitive areas is critical in healthcare settings. We implement robust access control measures to regulate entry to restricted zones.",
      icon: "🔑",
    },
    {
      title: "Surveillance and Monitoring",
      description:
        "Our state-of-the-art CCTV systems provide comprehensive surveillance coverage throughout the facility, ensuring rapid detection of any suspicious activity.",
      icon: "📷",
    },
  ];

  return (
    <main className="bg-gray-50">
      {/* Hero Section - Optimized for Mobile */}
      <div className="relative h-[500px] sm:h-[500px] md:h-[550px] lg:h-[600px] overflow-hidden">
        {/* Skeleton Loader */}
        {!healthLoaded && (
          <div className="absolute inset-0 w-full h-full animate-pulse bg-gray-300"></div>
        )}

        {/* Hero Image */}
        <img
          src={health}
          alt="Healthcare Security"
          className={`w-full h-full object-cover transform scale-105 animate-slow-zoom transition-opacity duration-500 ${
            healthLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setHealthLoaded(true)}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-black/70"></div>

        {/* Hero Content - Mobile Optimized */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            {/* Badge - Slightly larger on mobile */}
            <div className="mb-3 sm:mb-4 inline-block">
              <span className="bg-blue-500/20 backdrop-blur-sm text-blue-300 text-xs sm:text-sm md:text-base font-semibold px-3 sm:px-4 py-1 rounded-full border border-blue-400/30 animate-pulse">
                Specialized Healthcare Protection
              </span>
            </div>

            {/* Title - Larger on mobile with proper spacing */}
            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 drop-shadow-2xl px-2">
              Healthcare Security
            </h1>

            {/* Decorative Elements - Hidden on very small screens, visible on tablet+ */}
            <div className="hidden sm:flex items-center justify-center gap-3 mb-6">
              <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-r from-transparent to-blue-500"></div>
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-l from-transparent to-blue-500"></div>
            </div>

            {/* Description - REMOVED ON MOBILE, visible on tablet+ */}
            <p className="hidden md:block text-gray-200 text-base md:text-lg mb-6 md:mb-8 leading-relaxed max-w-3xl mx-auto">
              At Marvellous Security Services, we are committed to delivering
              exceptional security solutions tailored specifically for the
              healthcare sector, including hospitals and similar facilities. Our
              comprehensive approach ensures the safety of patients, staff, and
              visitors while maintaining a welcoming environment.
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
                Healthcare Security
              </h2>
              <div className="w-16 h-1 bg-blue-600 mb-5 sm:mb-6 rounded-full"></div>

              <div className="space-y-3 sm:space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed">
                <p>
                  At Marvellous Security Services, we recognize that the safety
                  of patients, staff, and visitors is paramount in healthcare
                  settings. Our comprehensive services include key holding,
                  alarm response, bed watch, and manned guarding, ensuring all
                  your security needs are met with precision.
                </p>
                <p>
                  What sets us apart is our team of highly trained guards, each
                  certified and trained through Maybo, renowned for its
                  excellence in security training. This ensures our personnel
                  are equipped with the skills and knowledge to handle any
                  situation professionally and efficiently.
                </p>
                <p>
                  We prioritize creating a safe and secure environment, allowing
                  healthcare professionals to focus on patient care with peace
                  of mind. Trust Marvellous Security Services to provide
                  vigilant, effective, and reliable protection for your
                  healthcare facility.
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
                {!health2Loaded && (
                  <div className="w-full h-64 sm:h-80 md:h-96 animate-pulse bg-gray-300"></div>
                )}
                <img
                  src={health2}
                  alt="Healthcare Security"
                  className={`w-full h-auto object-cover transition-opacity duration-500 ${
                    health2Loaded ? "opacity-100" : "opacity-0"
                  }`}
                  onLoad={() => setHealth2Loaded(true)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Marvellous Healthcare Security Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Why Choose Us
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Why Choose Marvellous Healthcare Security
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
                <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                  <div className="text-2xl sm:text-3xl">{feature.icon}</div>
                  <h3 className="text-sm sm:text-lg font-bold text-gray-800">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach to Healthcare Security Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Our Methodology
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Our Approach to Healthcare Security
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <div className="text-center mb-6 sm:mb-10 reveal">
            <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-3xl mx-auto">
              At Marvellous Security Services, we are committed to providing
              effective, professional, and compassionate security solutions for
              hospitals and healthcare facilities. Our goal is to create a safe
              environment that allows healthcare providers to focus on
              delivering high-quality care to their patients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {approachFeatures.map((feature, index) => (
              <div
                key={index}
                className={`group bg-white rounded-2xl p-5 sm:p-6 shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 reveal`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                  <div className="text-2xl sm:text-3xl">{feature.icon}</div>
                  <h3 className="text-sm sm:text-lg font-bold text-gray-800">
                    {feature.title}
                  </h3>
                </div>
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
        heading={"Ready to Secure Your Healthcare Facility?"}
        subHeading={"Contact us today for tailored healthcare security plan."}
      />
    </main>
  );
}

export default HealthCare;
