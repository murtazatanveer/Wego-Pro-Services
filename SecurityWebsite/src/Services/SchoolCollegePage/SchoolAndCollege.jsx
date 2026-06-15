import { useState } from "react";
import ContactForm from "../../Components/ContactForm";
import ServicesSidebar from "../../Components/ServicesSidebar";
import ServicesContact from "../../Components/ServicesContact";
import CallNow from "../../Components/CallNow";
import school from "./assets/Schools.png";
import school2 from "./assets/Schools2.png";

function SchoolAndCollege() {
  const [schoolLoaded, setSchoolLoaded] = useState(false);
  const [school2Loaded, setSchool2Loaded] = useState(false);

  // Why Choose Us features
  const whyChooseFeatures = [
    {
      title: "Expertise in Educational Environments",
      description:
        "Wego Pro School and College Security Services understand the unique requirements of educational institutions, delivering safety focused solutions that protect students, staff, and visitors.",
      icon: "🎓",
    },
    {
      title: "Dedicated Security Officers",
      description:
        "Our security personnel are trained to maintain a safe and disciplined campus environment while ensuring a respectful and supportive atmosphere for students and staff.",
      icon: "👮",
    },
    {
      title: "24 7 Protection",
      description:
        "We provide continuous security coverage for educational facilities, ensuring protection during school hours, events, and after hours operations.",
      icon: "🕐",
    },
    {
      title: "Collaboration with School Administration",
      description:
        "We work closely with school and college management to integrate effective security strategies into daily operations without disrupting the learning environment.",
      icon: "🤝",
    },
    {
      title: "Proactive Risk Management",
      description:
        "Our approach focuses on identifying and addressing potential security risks early to prevent incidents and maintain a safe campus environment.",
      icon: "⚠️",
    },
    {
      title: "Emergency Preparedness and Response",
      description:
        "We support institutions in developing and implementing emergency response plans to ensure staff and students are prepared for any critical situation.",
      icon: "🚨",
    },
  ];

  const approachFeatures = [
    {
      title: "Tailored Security Solutions",
      description:
        "Wego Pro School and College Security Services design customized security strategies based on the specific needs of each educational institution including size location and student population.",
      icon: "🎯",
    },
    {
      title: "Trained Security Personnel",
      description:
        "Our security officers are trained to maintain a safe and disciplined campus environment while acting as a visible deterrent to potential threats without disrupting daily academic activities.",
      icon: "👨‍🏫",
    },
    {
      title: "Access Control and Visitor Management",
      description:
        "We implement strict access control and visitor management systems to ensure only authorized individuals can enter the premises while maintaining a safe learning environment.",
      icon: "🔑",
    },
    {
      title: "CCTV Monitoring and Surveillance",
      description:
        "We provide reliable CCTV monitoring solutions to enhance campus security by ensuring continuous surveillance of key areas and quick detection of unusual activity.",
      icon: "📹",
    },
  ];

  return (
    <main className="bg-gray-50">
      {/* Hero Section - Optimized for Mobile */}
      <div className="relative h-[500px] sm:h-[500px] md:h-[550px] lg:h-[600px] overflow-hidden">
        {/* Skeleton Loader */}
        {!schoolLoaded && (
          <div className="absolute inset-0 w-full h-full animate-pulse bg-gray-300"></div>
        )}

        {/* Hero Image */}
        <img
          src={school}
          alt="School and College Security"
          className={`w-full h-full object-cover transform scale-105 animate-slow-zoom transition-opacity duration-500 ${
            schoolLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setSchoolLoaded(true)}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/60 to-black/70"></div>

        {/* Hero Content - Mobile Optimized */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            {/* Badge */}
            <div className="mb-3 sm:mb-4 inline-block">
              <span className="bg-blue-500/20 backdrop-blur-sm text-blue-300 text-xs sm:text-sm md:text-base font-semibold px-3 sm:px-4 py-1 rounded-full border border-blue-400/30 animate-pulse">
                Professional Education Security Services
              </span>
            </div>

            {/* Title */}
            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 drop-shadow-2xl px-2">
              School and College Security
            </h1>

            {/* Decorative Elements */}
            <div className="hidden sm:flex items-center justify-center gap-3 mb-6">
              <div className="w-12 sm:w-16 h-0.5 bg-linear-to-r from-transparent to-blue-500"></div>
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <div className="w-12 sm:w-16 h-0.5 bg-linear-to-l from-transparent to-blue-500"></div>
            </div>

            {/* Description - REMOVED ON MOBILE */}
            <p className="hidden md:block text-gray-200 text-base md:text-lg mb-6 md:mb-8 leading-relaxed max-w-3xl mx-auto">
              At Wego Pro Ltd, we specialize in providing comprehensive security
              solutions tailored for the education sector, including schools,
              colleges, and training institutions. Understanding the unique
              needs of educational environments, our team is dedicated to
              ensuring a safe and secure campus for students, teachers, and
              staff.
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
                School and College Security
              </h2>
              <div className="w-16 h-1 bg-blue-600 mb-5 sm:mb-6 rounded-full"></div>

              <div className="space-y-3 sm:space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed">
                <p>
                  At Wego Pro Ltd, we offer a wide range of security solutions
                  for educational institutions, including advanced surveillance
                  systems, access control, emergency response planning, and on
                  site security personnel.
                </p>

                <p>
                  Our experienced security professionals are trained to manage
                  potential risks with efficiency and professionalism, ensuring
                  a safe and controlled environment for students, teachers, and
                  staff across the campus.
                </p>

                <p>
                  We aim to create a secure learning environment that allows
                  educational communities to focus on growth and development
                  without concerns for safety and security.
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
                {!school2Loaded && (
                  <div className="w-full h-64 sm:h-80 md:h-96 animate-pulse bg-gray-300"></div>
                )}
                <img
                  src={school2}
                  alt="School Security"
                  className={`w-full h-auto object-cover transition-opacity duration-500 ${
                    school2Loaded ? "opacity-100" : "opacity-0"
                  }`}
                  onLoad={() => setSchool2Loaded(true)}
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
              Why Choose Us for School and College Security?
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

          {/* Commitment Message */}
          <div className="mt-8 sm:mt-12 bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 sm:p-8 text-center reveal">
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              At Marvellous Security Services, we are committed to providing
              reliable, professional, and tailored security solutions for
              schools and colleges. Our goal is to create a secure environment
              where students can learn, grow, and achieve their full potential
              without worrying about safety.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Our Methodology
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Our Approach to School and College Security
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {approachFeatures.map((feature, index) => (
              <div
                key={index}
                className={`group bg-white rounded-2xl p-5 sm:p-6 shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 reveal`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-3xl sm:text-4xl">{feature.icon}</div>
                  <h3 className="text-base sm:text-lg font-bold text-gray-800">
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
        heading={"Safe Campuses, Secure Learning Environments"}
        subHeading={
          "Reliable security services designed for educational institutions."
        }
      />
    </main>
  );
}

export default SchoolAndCollege;
