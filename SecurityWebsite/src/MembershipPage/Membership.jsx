import { useState, useEffect } from "react";
import membership from "./assets/Membership3.png";
import sia from "./assets/Sia.png";
import british from "./assets/British.png";
import nasdu from "./assets/Nasdu.png";
import cb from "./assets/Cb.png";
import disability from "./assets/Disability.png";
import iso from "./assets/Iso.png";
import nahs from "./assets/Nahs.png";
import bicsc from "./assets/Bicsc.png";
import safe from "./assets/SafeContractor.png";
import nsi from "./assets/Nsi.png";

function Membership() {
  const [membershipLoaded, setMembershipLoaded] = useState(false);
  const [imageLoaded, setImageLoaded] = useState({});

  // Accreditation data
  const accreditations = [
    {
      id: 1,
      name: "SIA Approved Contractor",
      image: sia,
      description:
        "The Approved Contractor Scheme (ACS) has been designed by the Security Industry Authority (SIA) in consultation with representatives from across the industry, its objective is to assist and raise performance standards in the Guarding Services sector and the company will be audited annually on regular basis.",
      category: "Government",
    },
    {
      id: 2,
      name: "CHAS",
      image: british,
      description:
        "CHAS is the UK's leading provider of compliance and risk management solutions which helps contractors (suppliers) and clients (buyers) ensure supply chain compliance, mitigate risks and support efficient supply chain management.",
      category: "Compliance",
    },
    {
      id: 3,
      name: "NASDU",
      image: nasdu,
      description:
        "The NASDU (Level 2) dog handler course covers the basic skills and knowledge required to work as a general-purpose Security Dog Handler. During the course you will learn how to be a professional dog handler and how to look after, guide and use the skills of a trained dog the Dog Handler Training Course.",
      category: "Training",
    },
    {
      id: 4,
      name: "Cyber Essentials",
      image: cb,
      description:
        "Cyber Essentials is an effective, Government backed scheme that will help you to protect your organisation, whatever its size, against a whole range of the most common cyber attacks. Cyber attacks come in many shapes and sizes, but the vast majority are very basic in nature, carried out by relatively unskilled individuals.",
      category: "Security",
    },
    {
      id: 5,
      name: "Disability Confident",
      image: disability,
      description:
        "Disability Confident is creating a movement of change, encouraging employers to think differently about disability and take action to improve how they recruit, retain and develop disabled people. Being Disability Confident is a unique opportunity to lead the way in your community, and you might just discover someone your business cannot do without.",
      category: "Diversity",
    },
    {
      id: 6,
      name: "ISO Certified",
      image: iso,
      description:
        "ISO certification is a system of Standards used by companies and businesses to show their commitment to improving practices across a range of products and services. Whether it's to illustrate quality management, reduce your carbon footprint, safeguard your information security or showcase your commitment to Health & Safety.",
      category: "Standards",
    },
    {
      id: 7,
      name: "NAHS",
      image: nahs,
      description:
        "The National Association for Healthcare Security (NAHS) is 'the professional body representing healthcare security'. NAHS is a free-to-join, not-for-profit organisation, managed by a Board of Directors (NAHS Ltd Company Registration 13242341) and an Executive Team.",
      category: "Healthcare",
    },
    {
      id: 8,
      name: "BICSc",
      image: bicsc,
      description:
        "Licence to Practice is the first step into the Cleaning Professional's Skills Suite (CPSS). It provides the key information for an operative's health and safety and teaches best practice methodologies. This should be the minimum standard operatives are trained to.",
      category: "Standards",
    },
    {
      id: 9,
      name: "SafeContractor",
      image: safe,
      description:
        "SafeContractor certification assures customers that you meet all of the standards and regulations they require. It helps you win more of the work you need to grow your business, with more than 450 hiring companies already using our platform to source supply chain partners.",
      category: "Compliance",
    },
    {
      id: 10,
      name: "NSI",
      image: nsi,
      description:
        "The National Security Inspectorate (NSI) is the UK's leading UKAS-accredited certification body for the security and fire safety sectors. Accredited companies undergo rigorous annual audits to ensure high standards in operations, staff competency and service delivery. This gives clients confidence that their security provider is reputable, reliable and committed to best-practice across guarding, key-holding, CCTV, alarm systems and fire safety solutions.",
      category: "Security",
    },
  ];

  // Statistics data
  const stats = [
    {
      number: "10+",
      label: "Accreditations",
      description: "Industry recognized",
    },
    { number: "15+", label: "Years Certified", description: "Since 2009" },
    { number: "100%", label: "Compliant", description: "Always audited" },
    { number: "Audited", label: "Annually", description: "Regular reviews" },
  ];

  // Track image loading
  const handleImageLoad = (id) => {
    setImageLoaded((prev) => ({ ...prev, [id]: true }));
  };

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
            ABC Security Services is proud to be accredited by leading industry
            bodies, demonstrating our unwavering commitment to quality, safety,
            and professional excellence. Our accreditations reflect the highest
            standards in security services.
          </p>
        </div>
      </section>

      {/* Statistics Section - Light Background with Cards */}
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden reveal animation-delay-${index * 100}`}
              >
                {/* Animated background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Decorative line */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

                <div className="relative p-6 text-center">
                  {/* Number */}
                  <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                    {stat.number}
                  </div>

                  {/* Label */}
                  <div className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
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

          <div className="grid md:grid-cols-2 gap-6">
            {accreditations.map((item, index) => (
              <div
                key={item.id}
                className={`group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 overflow-hidden reveal`}
                style={{ transitionDelay: `${(index % 10) * 50}ms` }}
              >
                <div className="flex flex-col md:flex-row">
                  {/* Logo Section */}
                  <div className="md:w-1/3 bg-gray-100 p-6 flex items-center justify-center border-b md:border-b-0 md:border-r border-gray-200">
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
                  <div className="md:w-2/3 p-6">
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

                    {/* Full Description - No truncation */}
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {item.description}
                    </p>

                    {/* Certificate Button - Blue Background */}
                    <button className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-lg text-sm transition-all duration-300 transform hover:scale-105 shadow-md group/btn">
                      <span>View Certificate</span>
                      <svg
                        className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300"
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
                    </button>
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
