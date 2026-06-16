import { useState } from "react";
import membership from "./assets/Membership3.png";
import iso from "./assets/Iso.png";
import safe from "./assets/SafeContractor.png";
import cop110 from "./assets/Cop119.png";
import iso14001 from "./assets/Iso14001.png";
import iso22301 from "./assets/Iso22301.png";
import iso27001 from "./assets/Iso27001.png";
import iso45001 from "./assets/Iso45001.png";

function Membership() {
  const [membershipLoaded, setMembershipLoaded] = useState(false);
  const [imageLoaded, setImageLoaded] = useState({});

  // Accreditation data
  const accreditations = [
    {
      id: 1,
      name: "ISO 9001",
      image: iso,
      description:
        "ISO certification is a system of Standards used by companies and businesses to show their commitment to improving practices across a range of products and services. Whether it's to illustrate quality management, reduce your carbon footprint, safeguard your information security or showcase your commitment to Health & Safety.",
      category: "Quality Management",
    },
    {
      id: 2,
      name: "ISO 14001",
      image: iso14001,
      description:
        "ISO 14001 demonstrates Wego Pro Ltd's commitment to responsible environmental management and sustainable business practices. This certification reflects our focus on reducing environmental impact, improving resource efficiency, and maintaining effective environmental controls across our operations.",
      category: "Environmental",
    },
    {
      id: 3,
      name: "ISO 22301",
      image: iso22301,
      description:
        "ISO 22301 demonstrates Wego Pro Ltd's commitment to ensuring the continuity of critical operations during disruptions or unexpected events. This certification reflects our focus on risk preparedness, operational resilience, and maintaining consistent service delivery under all circumstances.",
      category: "Business Continuity",
    },
    {
      id: 4,
      name: "ISO 27001",
      image: iso27001,
      description:
        "ISO 27001 demonstrates Wego Pro Ltd's commitment to protecting sensitive information through effective information security management practices. This certification reflects our focus on data confidentiality, integrity, and availability while ensuring risks are managed and information assets remain secure.",
      category: "Information Security",
    },
    {
      id: 5,
      name: "ISO 45001",
      image: iso45001,
      description:
        "ISO 45001 demonstrates Wego Pro Ltd's commitment to maintaining a safe and healthy working environment for employees, clients, and stakeholders. This certification reflects our focus on risk management, workplace safety, and the continuous improvement of health and safety practices across our operations.",
      category: "Health & Safety",
    },
    {
      id: 6,
      name: "SafeContractor",
      image: safe,
      description:
        "SafeContractor certification assures customers that you meet all of the standards and regulations they require. It helps you win more of the work you need to grow your business, with more than 450 hiring companies already using our platform to source supply chain partners.",
      category: "Compliance",
    },
    {
      id: 7,
      name: "COP 119",
      image: cop110,
      description:
        "COP 119 demonstrates Wego Pro Ltd's commitment to maintaining high standards of professional practice and compliance within the security industry. This certification reflects our focus on operational competence, regulatory adherence, and the delivery of consistent, reliable, and trusted security services.",
      category: "Professional Standards",
    },
  ];

  // Statistics data
  const stats = [
    { number: "100%", label: "Compliant", description: "Always audited" },
    { number: "Audited", label: "Annually", description: "Regular reviews" },
  ];

  // Track image loading
  const handleImageLoad = (id) => {
    setImageLoaded((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <main className="bg-gray-50">
      {/* Hero Section with Reduced Transparency */}
      <div className="relative h-80 md:h-96 lg:h-[500px] overflow-hidden">
        {/* Skeleton Loader */}
        {!membershipLoaded && (
          <div className="absolute inset-0 w-full h-full animate-pulse bg-gray-300"></div>
        )}

        {/* Hero Image */}
        <img
          src={membership}
          alt="Accreditation and Membership"
          className={`w-full h-full object-cover transform scale-105 animate-slow-zoom transition-opacity duration-500 ${
            membershipLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setMembershipLoaded(true)}
        />

        {/* Dark Overlay with Reduced Transparency */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/40 to-black/50"></div>

        {/* Hero Text with Animations */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-center animate-fade-in-up">
            {/* Badge */}
            <div className="mb-4 inline-block">
              <span className="bg-blue-500/20 backdrop-blur-sm text-blue-300 text-sm md:text-base font-semibold px-4 py-1 rounded-full border border-blue-400/30 animate-pulse">
                Trust & Excellence
              </span>
            </div>

            {/* Title */}
            <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-4 px-4 drop-shadow-2xl">
              Accreditation & Membership
            </h1>

            {/* Decorative Elements */}
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-16 h-0.5 bg-gradient-to-r from-transparent to-blue-500"></div>
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <div className="w-16 h-0.5 bg-gradient-to-l from-transparent to-blue-500"></div>
            </div>

            {/* Subtitle */}
            <p className="text-gray-200 text-base md:text-lg max-w-2xl mx-auto px-4">
              Recognised for excellence in security services
            </p>
          </div>
        </div>
      </div>

      {/* Introduction Section */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-4xl text-center reveal">
          <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm md:text-base">
            Our Credentials
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Commitment to Excellence
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Wego Pro Ltd is proud to be aligned with leading industry standards,
            reflecting our strong commitment to quality, safety, and
            professional excellence. These recognitions demonstrate our
            dedication to maintaining high levels of service and delivering
            trusted security and staffing solutions to our clients.
          </p>
        </div>
      </section>

      {/* Statistics Section - Light Background with Cards - Centered */}
      <section className="py-16 px-4 md:px-8 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2">
              Our Impact
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Recognition That Matters
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="flex justify-center items-center gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden reveal w-full max-w-xs ${
                  index === 0 ? "lg:w-80" : "lg:w-80"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Animated background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Decorative line */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

                <div className="relative p-8 text-center">
                  {/* Number */}
                  <div className="text-5xl md:text-6xl font-bold text-blue-600 mb-3">
                    {stat.number}
                  </div>

                  {/* Label */}
                  <div className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">
                    {stat.label}
                  </div>

                  {/* Description */}
                  <div className="text-sm text-gray-500">
                    {stat.description}
                  </div>

                  {/* Icon indicator */}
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

      {/* Accreditations Grid */}
      <section className="py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12 reveal">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
              Our Accreditations & Memberships
            </h2>
            <div className="w-16 h-0.5 bg-blue-600 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {accreditations.map((item, index) => (
              <div
                key={item.id}
                className={`group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 overflow-hidden reveal`}
                style={{ transitionDelay: `${(index % 10) * 50}ms` }}
              >
                <div className="flex flex-col">
                  {/* Logo Section */}
                  <div className="bg-gray-100 p-8 flex items-center justify-center border-b border-gray-200">
                    {!imageLoaded[item.id] && (
                      <div className="w-32 h-32 animate-pulse bg-gray-200 rounded-lg"></div>
                    )}
                    <img
                      src={item.image}
                      alt={item.name}
                      className={`w-32 h-32 object-contain transition-opacity duration-500 ${
                        imageLoaded[item.id] ? "opacity-100" : "opacity-0"
                      }`}
                      onLoad={() => handleImageLoad(item.id)}
                    />
                  </div>

                  {/* Content Section */}
                  <div className="p-6">
                    {/* Category Badge */}
                    <div className="mb-2">
                      <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                        {item.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-gray-800 mb-3">
                      {item.name}
                    </h3>

                    {/* Full Description */}
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {item.description}
                    </p>

                    {/* Certificate Button - REMOVED */}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Membership;
