import { useState, useEffect } from "react";
import about from "./assets/About.png";
import logo from "./assets/Logo.png";
import vision from "./assets/Vision.png";
import clients from "./assets/Clients.png";

function AboutPage() {
  const [aboutLoaded, setAboutLoaded] = useState(false);
  const [logoLoaded, setLogoLoaded] = useState(false);
  const [visionLoaded, setVisionLoaded] = useState(false);
  const [clientsLoaded, setClientsLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState("mission");

  // Scroll animation observer
  useEffect(() => {
    const handleScroll = () => {
      const reveals = document.querySelectorAll(".reveal");
      reveals.forEach((element) => {
        const windowHeight = window.innerHeight;
        const revealTop = element.getBoundingClientRect().top;
        const revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
          element.classList.add("active");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Tab content
  const tabContent = {
    mission: {
      title: "Our Mission",
      description:
        "The mission of Marvellous Security Services Ltd is to provide high-quality, affordable security solutions through our team of professional and well-trained experts. We aim to meet our clients' specific needs, ensuring their safety and satisfaction with innovative approaches. As a trusted provider, we are committed to excellence, continuously improving our services and the industry standard. Our goal is to empower our staff, exceed customer expectations, and uphold our responsibilities to the community and environment, making us the first choice for security services.",
      image: logo,
      imageAlt: "Our Mission",
    },
    vision: {
      title: "Our Vision",
      subSections: [
        {
          heading: "Our Vision",
          content:
            "Our vision is to be the industry leader in security services, recognized by both our clients and employees. By setting new benchmarks for security, we aspire to become the preferred provider for businesses and individuals seeking reliable, effective protection. This vision is grounded in core values that define every aspect of our operations and interactions with clients.",
        },
        {
          heading: "Our Values",
          content:
            "At Marvellous Security Services Ltd, our values define who we are and how we serve. We bring passion and expertise to every project, with skilled professionals dedicated to client success and continuous growth. We foster a friendly, collaborative, and inclusive environment where every client feels respected, and every employee feels valued. Our flexible, innovative approach adapts to the unique needs of those we protect, and our commitment to making a positive impact extends beyond security. These principles drive us to deliver exceptional service, set industry standards, and make a lasting difference in our communities.",
        },
      ],
      image: vision,
      imageAlt: "Vision & Values",
    },
    clients: {
      title: "Our Clients",
      description:
        "At Marvellous Security Services Ltd, our clients are at the heart of everything we do. We proudly serve a diverse range of sectors, providing tailored security solutions to meet the unique needs of each client, from large corporations and government organizations to small businesses and private individuals. Our clients rely on us to ensure the safety and security of their people, assets, and facilities, and we are committed to delivering the highest level of service to earn and maintain their trust.",
      image: clients,
      imageAlt: "Our Clients",
    },
  };

  return (
    <main className="bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-80 md:h-96 lg:h-[450px] overflow-hidden">
        {/* Skeleton Loader */}
        {!aboutLoaded && (
          <div className="absolute inset-0 w-full h-full animate-pulse bg-gray-300"></div>
        )}

        {/* Hero Image */}
        <img
          src={about}
          alt="About Us"
          className={`w-full h-full object-cover transform scale-105 animate-slow-zoom transition-opacity duration-500 ${
            aboutLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setAboutLoaded(true)}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/50 to-black/60"></div>

        {/* Hero Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-center animate-fade-in-up">
            {/* Badge */}
            <div className="mb-4 inline-block">
              <span className="bg-blue-500/20 backdrop-blur-sm text-blue-300 text-sm md:text-base font-semibold px-4 py-1 rounded-full border border-blue-400/30 animate-pulse">
                Our Story
              </span>
            </div>

            {/* Title */}
            <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-4 px-4 drop-shadow-2xl">
              About Us
            </h1>

            {/* Decorative Elements */}
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-16 h-0.5 bg-gradient-to-r from-transparent to-blue-500"></div>
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <div className="w-16 h-0.5 bg-gradient-to-l from-transparent to-blue-500"></div>
            </div>

            {/* Subtitle */}
            <p className="text-gray-200 text-base md:text-lg max-w-2xl mx-auto px-4">
              Securing Your World Since 1999
            </p>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <section className="py-8 px-4 md:px-8 bg-white border-b border-gray-200">
        <div className="container mx-auto max-w-4xl">
          <div className="flex flex-wrap justify-center gap-4 reveal">
            <button
              onClick={() => setActiveTab("mission")}
              className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                activeTab === "mission"
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Our Mission
            </button>
            <button
              onClick={() => setActiveTab("vision")}
              className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                activeTab === "vision"
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Vision & Values
            </button>
            <button
              onClick={() => setActiveTab("clients")}
              className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                activeTab === "clients"
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Our Clients
            </button>
          </div>
        </div>
      </section>

      {/* Tab Content Section */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Text Content */}
            <div className="reveal">
              {activeTab === "mission" && (
                <>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                    {tabContent.mission.title}
                  </h2>
                  <div className="w-16 h-1 bg-blue-600 mb-6 rounded-full"></div>
                  <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                    {tabContent.mission.description}
                  </p>
                </>
              )}

              {activeTab === "vision" && (
                <>
                  {tabContent.vision.subSections.map((section, idx) => (
                    <div key={idx} className={idx === 0 ? "mb-8" : ""}>
                      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                        {section.heading}
                      </h2>
                      <div className="w-16 h-1 bg-blue-600 mb-6 rounded-full"></div>
                      <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                        {section.content}
                      </p>
                    </div>
                  ))}
                </>
              )}

              {activeTab === "clients" && (
                <>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                    {tabContent.clients.title}
                  </h2>
                  <div className="w-16 h-1 bg-blue-600 mb-6 rounded-full"></div>
                  <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                    {tabContent.clients.description}
                  </p>
                </>
              )}
            </div>

            {/* Image Content - No filters, original as is */}
            <div className="reveal" style={{ transitionDelay: "200ms" }}>
              <div className="relative">
                {activeTab === "mission" && (
                  <>
                    {!logoLoaded && (
                      <div className="w-full h-96 animate-pulse bg-gray-300 rounded-2xl"></div>
                    )}
                    <img
                      src={tabContent.mission.image}
                      alt={tabContent.mission.imageAlt}
                      className={`w-full h-auto rounded-2xl shadow-lg transition-opacity duration-500 ${
                        logoLoaded ? "opacity-100" : "opacity-0"
                      }`}
                      style={{ filter: "none", brightness: "1", contrast: "1" }}
                      onLoad={() => setLogoLoaded(true)}
                    />
                  </>
                )}

                {activeTab === "vision" && (
                  <>
                    {!visionLoaded && (
                      <div className="w-full h-96 animate-pulse bg-gray-300 rounded-2xl"></div>
                    )}
                    <img
                      src={tabContent.vision.image}
                      alt={tabContent.vision.imageAlt}
                      className={`w-full h-auto rounded-2xl shadow-lg transition-opacity duration-500 ${
                        visionLoaded ? "opacity-100" : "opacity-0"
                      }`}
                      style={{ filter: "none", brightness: "1", contrast: "1" }}
                      onLoad={() => setVisionLoaded(true)}
                    />
                  </>
                )}

                {activeTab === "clients" && (
                  <>
                    {!clientsLoaded && (
                      <div className="w-full h-96 animate-pulse bg-gray-300 rounded-2xl"></div>
                    )}
                    <img
                      src={tabContent.clients.image}
                      alt={tabContent.clients.imageAlt}
                      className={`w-full h-auto rounded-2xl shadow-lg transition-opacity duration-500 ${
                        clientsLoaded ? "opacity-100" : "opacity-0"
                      }`}
                      style={{ filter: "none", brightness: "1", contrast: "1" }}
                      onLoad={() => setClientsLoaded(true)}
                    />
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics / Trust Indicators Section */}
      <section className="py-16 px-4 md:px-8 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2">
              Our Impact
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Our Performance Metrics
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                number: "25+",
                label: "Years of Experience",
                description: "Industry leaders since 1999",
              },
              {
                number: "500+",
                label: "Happy Clients",
                description: "Trusted businesses & individuals",
              },
              {
                number: "24/7",
                label: "Support Available",
                description: "Round the clock protection",
              },
            ].map((stat, index) => (
              <div
                key={index}
                className={`group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden reveal`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                <div className="relative p-6 text-center">
                  <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                    {stat.label}
                  </div>
                  <div className="text-sm text-gray-500">
                    {stat.description}
                  </div>
                  <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg
                      className="w-5 h-5 mx-auto text-blue-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-8 md:p-12 reveal">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
              Secure Your Business with Confidence
            </h2>
            <p className="text-gray-600 mb-6">
              Join hundreds of satisfied clients who trust us for their security
              needs
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 inline-flex items-center gap-2">
              <span>Contact Us</span>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default AboutPage;
