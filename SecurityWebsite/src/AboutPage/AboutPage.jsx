import { useState } from "react";
import about from "./assets/About.png";
import logo from "./assets/Logo.png";
import vision from "./assets/Vision.png";
import clients from "./assets/Clients.png";
import ServicesContact from "../Components/ServicesContact";

function AboutPage() {
  const [aboutLoaded, setAboutLoaded] = useState(false);
  const [logoLoaded, setLogoLoaded] = useState(false);
  const [visionLoaded, setVisionLoaded] = useState(false);
  const [clientsLoaded, setClientsLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState("mission");
  // Tab content
  const tabContent = {
    mission: {
      title: "Our Mission",
      description:
        "The mission of Wego Pro Ltd is to deliver high quality and reliable staffing and security solutions through a team of professional and well trained personnel. We focus on meeting the specific needs of our clients by providing tailored services that ensure safety, efficiency, and complete satisfaction. As a trusted security partner, we are committed to continuous improvement, operational excellence, and maintaining high industry standards. Our goal is to empower our workforce, exceed client expectations, and contribute positively to the safety of the communities and environments we serve.",
      image: logo,
      imageAlt: "Our Mission",
    },
    vision: {
      title: "Our Vision",
      subSections: [
        {
          heading: "Our Vision",
          content:
            "Our vision at Wego Pro Ltd is to be a leading provider of staffing and security solutions, recognized for reliability and excellence. We aim to set high industry standards and become the preferred choice for organizations seeking trusted and effective protection, guided by strong core values in everything we do.",
        },
        {
          heading: "Our Values",
          content:
            "At Wego Pro Ltd, our values define how we work and serve. We are committed to professionalism, reliability, and client satisfaction. Our team delivers flexible and high quality security solutions while maintaining respect, integrity, and a strong focus on safety and continuous improvement.",
        },
      ],
      image: vision,
      imageAlt: "Vision & Values",
    },
    clients: {
      title: "Our Clients",
      description:
        "At Wego Pro Ltd, our clients are at the center of everything we do. We serve a wide range of sectors including businesses, events, construction sites, retail environments, and corporate facilities, providing tailored staffing and security solutions to meet their specific needs. Our clients depend on us to protect their people, assets, and operations, and we are committed to delivering consistent, reliable service that builds long term trust and confidence.",
      image: clients,
      imageAlt: "Our Clients",
    },
  };

  return (
    <div className="bg-gray-50">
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
                Our Purpose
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
              Securing Your World
            </p>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <section className="py-8 px-4 md:px-8 bg-white border-b border-gray-200">
        <div className="container mx-auto max-w-4xl">
          <div
            role="tablist"
            aria-label="About Wego Pro LTD"
            className="flex flex-wrap justify-center gap-4 reveal"
          >
            <button
              type="button"
              id="tab-mission"
              role="tab"
              aria-selected={activeTab === "mission"}
              aria-controls="panel-mission"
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
              type="button"
              id="tab-vision"
              role="tab"
              aria-selected={activeTab === "vision"}
              aria-controls="panel-vision"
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
              type="button"
              id="tab-clients"
              role="tab"
              aria-selected={activeTab === "clients"}
              aria-controls="panel-clients"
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
        <div className="container mx-auto max-w-6xl reveal">
          {/* Mission Panel */}
          <div
            id="panel-mission"
            role="tabpanel"
            aria-labelledby="tab-mission"
            className={
              activeTab === "mission"
                ? "grid md:grid-cols-2 gap-12 items-start"
                : "hidden"
            }
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                {tabContent.mission.title}
              </h2>
              <div className="w-16 h-1 bg-blue-600 mb-6 rounded-full"></div>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed text-justify">
                {tabContent.mission.description}
              </p>
            </div>
            <div className="relative">
              {!logoLoaded && (
                <div className="w-full h-96 animate-pulse bg-gray-300 rounded-2xl"></div>
              )}
              <img
                src={tabContent.mission.image}
                alt={tabContent.mission.imageAlt}
                className={`w-full h-auto rounded-2xl transition-opacity duration-500 ${
                  logoLoaded ? "opacity-100" : "opacity-0"
                }`}
                style={{ filter: "none" }}
                onLoad={() => setLogoLoaded(true)}
              />
            </div>
          </div>

          {/* Vision & Values Panel */}
          <div
            id="panel-vision"
            role="tabpanel"
            aria-labelledby="tab-vision"
            className={
              activeTab === "vision"
                ? "grid md:grid-cols-2 gap-12 items-start"
                : "hidden"
            }
          >
            <div>
              {tabContent.vision.subSections.map((section, idx) => (
                <div key={idx} className={idx === 0 ? "mb-8" : ""}>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                    {section.heading}
                  </h2>
                  <div className="w-16 h-1 bg-blue-600 mb-6 rounded-full"></div>
                  <p className="text-gray-600 text-base md:text-lg leading-relaxed text-justify">
                    {section.content}
                  </p>
                </div>
              ))}
            </div>
            <div className="relative">
              {!visionLoaded && (
                <div className="w-full h-96 animate-pulse bg-gray-300 rounded-2xl"></div>
              )}
              <img
                src={tabContent.vision.image}
                alt={tabContent.vision.imageAlt}
                className={`w-full h-auto rounded-2xl transition-opacity duration-500 ${
                  visionLoaded ? "opacity-100" : "opacity-0"
                }`}
                style={{ filter: "none" }}
                onLoad={() => setVisionLoaded(true)}
              />
            </div>
          </div>

          {/* Clients Panel */}
          <div
            id="panel-clients"
            role="tabpanel"
            aria-labelledby="tab-clients"
            className={
              activeTab === "clients"
                ? "grid md:grid-cols-2 gap-12 items-start"
                : "hidden"
            }
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                {tabContent.clients.title}
              </h2>
              <div className="w-16 h-1 bg-blue-600 mb-6 rounded-full"></div>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed text-justify">
                {tabContent.clients.description}
              </p>
            </div>
            <div className="relative">
              {!clientsLoaded && (
                <div className="w-full h-96 animate-pulse bg-gray-300 rounded-2xl"></div>
              )}
              <img
                src={tabContent.clients.image}
                alt={tabContent.clients.imageAlt}
                className={`w-full h-auto rounded-2xl transition-opacity duration-500 ${
                  clientsLoaded ? "opacity-100" : "opacity-0"
                }`}
                style={{ filter: "none" }}
                onLoad={() => setClientsLoaded(true)}
              />
            </div>
          </div>
        </div>
      </section>

      <ServicesContact
        heading={"Secure Your Business with Confidence"}
        subHeading={
          "Join satisfied clients who trust us for their security needs"
        }
      />
    </div>
  );
}

export default AboutPage;
