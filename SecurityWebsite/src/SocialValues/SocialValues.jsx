import { useState } from "react";
import social from "./assets/social.png";
import sustainability from "./assets/Sustainability.png";
import forest from "./assets/Forest.png";
import wage from "./assets/Wage.png";
import mind from "./assets/Mind.png";
import children from "./assets/Children.png";
import foodBank from "./assets/FoodBank.png";
import heart from "./assets/HeartFoundation.png";

function SocialValues() {
  const [socialLoaded, setSocialLoaded] = useState(false);
  const [sustainabilityLoaded, setSustainabilityLoaded] = useState(false);
  const [forestLoaded, setForestLoaded] = useState(false);
  const [wageLoaded, setWageLoaded] = useState(false);
  const [imagesLoaded, setImagesLoaded] = useState({
    mind: false,
    children: false,
    foodBank: false,
    heart: false,
  });

  // Handle charitable partner images load
  const handlePartnerImageLoad = (key) => {
    setImagesLoaded((prev) => ({ ...prev, [key]: true }));
  };

  // Charitable partners data
  const charitablePartners = [
    { id: 1, name: "Mind", image: mind, alt: "Mind Charity", key: "mind" },
    {
      id: 2,
      name: "Food Bank",
      image: foodBank,
      alt: "Food Bank Charity",
      key: "foodBank",
    },
    {
      id: 3,
      name: "Heart Foundation",
      image: heart,
      alt: "Heart Foundation",
      key: "heart",
    },
    {
      id: 4,
      name: "Children's Charity",
      image: children,
      alt: "Children's Charity",
      key: "children",
    },
  ];

  return (
    <main className="bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-80 md:h-96 lg:h-[450px] overflow-hidden">
        {/* Skeleton Loader */}
        {!socialLoaded && (
          <div className="absolute inset-0 w-full h-full animate-pulse bg-gray-300"></div>
        )}

        {/* Hero Image */}
        <img
          src={social}
          alt="Social Values"
          className={`w-full h-full object-cover transform scale-105 animate-slow-zoom transition-opacity duration-500 ${
            socialLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setSocialLoaded(true)}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/50 to-black/60"></div>

        {/* Hero Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-center animate-fade-in-up">
            {/* Badge */}
            <div className="mb-4 inline-block">
              <span className="bg-blue-500/20 backdrop-blur-sm text-blue-300 text-sm md:text-base font-semibold px-4 py-1 rounded-full border border-blue-400/30 animate-pulse">
                Making a Difference
              </span>
            </div>

            {/* Title */}
            <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-4 px-4 drop-shadow-2xl">
              Social Values
            </h1>

            {/* Decorative Elements */}
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-16 h-0.5 bg-gradient-to-r from-transparent to-blue-500"></div>
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <div className="w-16 h-0.5 bg-gradient-to-l from-transparent to-blue-500"></div>
            </div>

            {/* Subtitle */}
            <p className="text-gray-200 text-base md:text-lg max-w-2xl mx-auto px-4">
              Committed to ethical and socially responsible practices
            </p>
          </div>
        </div>
      </div>

      {/* Introduction Section */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-4xl text-center reveal">
          <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm md:text-base">
            Our Commitment
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Our Social Values
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed text-justify">
            At Wego Pro Ltd, our commitment goes beyond delivering professional
            staffing and security solutions. We focus on creating a positive
            impact by supporting safer and more secure environments for the
            communities and clients we serve. Our values are rooted in ethical
            conduct, responsibility, and integrity, guiding every aspect of our
            operations. We are dedicated to acting in a socially responsible
            manner while contributing to stronger and more secure workplaces and
            communities.
          </p>
        </div>
      </section>

      {/* Sustainability Policy Section */}
      <section className="py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="reveal">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Sustainability Policy
              </h2>
              <div className="w-16 h-1 bg-blue-600 mb-6 rounded-full"></div>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed text-justify">
                At Wego Pro Ltd, effective management of health and safety,
                quality, environment, and responsible sourcing is central to our
                long term success. We maintain a clear sustainability policy
                that is regularly reviewed and communicated across our
                management, staff, contractors, stakeholders, and supply chain
                to encourage responsible practices. We fully comply with all
                applicable legal and regulatory requirements, and adherence to
                these standards is expected across all areas of our operations.
                Environmental responsibility is a core part of our ethos, and we
                are committed to supporting sustainable practices within the
                security and staffing industry while helping our clients adopt
                more responsible operational approaches.
              </p>
            </div>

            {/* Image */}
            <div className="reveal" style={{ transitionDelay: "200ms" }}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-500 hover:scale-105">
                {!sustainabilityLoaded && (
                  <div className="w-full h-96 animate-pulse bg-gray-300"></div>
                )}
                <img
                  src={sustainability}
                  alt="Sustainability"
                  className={`w-full h-auto object-cover transition-opacity duration-500 ${
                    sustainabilityLoaded ? "opacity-100" : "opacity-0"
                  }`}
                  onLoad={() => setSustainabilityLoaded(true)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journey to Net Zero Section */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="reveal order-2 md:order-1">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-500 hover:scale-105">
                {!forestLoaded && (
                  <div className="w-full h-96 animate-pulse bg-gray-300"></div>
                )}
                <img
                  src={forest}
                  alt="Forest"
                  className={`w-full h-auto object-cover transition-opacity duration-500 ${
                    forestLoaded ? "opacity-100" : "opacity-0"
                  }`}
                  onLoad={() => setForestLoaded(true)}
                />
              </div>
            </div>

            {/* Text Content */}
            <div
              className="reveal order-1 md:order-2"
              style={{ transitionDelay: "200ms" }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Our Journey to Net Zero
              </h2>
              <div className="w-16 h-1 bg-blue-600 mb-6 rounded-full"></div>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed text-justify">
                At Wego Pro Ltd, we are committed to reducing our environmental
                impact and supporting a more sustainable future with the long
                term aim of achieving net zero carbon operations and
                significantly lowering our overall carbon footprint. We are
                actively implementing practical measures across our business
                including using video conferencing to reduce travel, improving
                the efficiency of necessary journeys, introducing hybrid and
                electric vehicles into our fleet, increasing recycling across
                our offices, working with suppliers to reduce single use
                plastics, and upgrading to energy efficient equipment and
                lighting to reduce energy consumption while maintaining high
                standards of service delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Real Living Wage Section - SHADOW REMOVED FROM WAGE IMAGE */}
      <section className="py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="reveal">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Real Living Wage
              </h2>
              <div className="w-16 h-1 bg-blue-600 mb-6 rounded-full"></div>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed text-justify">
                At Wego Pro Ltd, we are proud supporters of the Living Wage
                Foundation. We understand the challenges faced by people on low
                to middle incomes and recognise the positive difference a fair
                living wage can make to their lives. We value the work the
                Foundation does in promoting best practice and providing
                guidance and support to employers who choose to adopt the living
                wage. We strongly support the wider adoption of fair pay
                practices across industries and remain committed to contributing
                to ethical and responsible employment standards.
              </p>
            </div>

            {/* Image - NO SHADOW, NO HOVER EFFECT */}
            <div className="reveal" style={{ transitionDelay: "200ms" }}>
              <div className="relative">
                {!wageLoaded && (
                  <div className="w-full h-96 animate-pulse bg-gray-300 rounded-2xl"></div>
                )}
                <img
                  src={wage}
                  alt="Living Wage"
                  className={`w-full h-auto rounded-2xl transition-opacity duration-500 ${
                    wageLoaded ? "opacity-100" : "opacity-0"
                  }`}
                  onLoad={() => setWageLoaded(true)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Charitable Partners Section - No animations on images */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12 reveal">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Charitable Partners
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full"></div>
            <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto text-justify">
              At Wego Pro Ltd, we believe in giving back to the community and
              supporting initiatives that create meaningful positive change. We
              are proud to collaborate with charitable and community focused
              organizations that work to improve lives and strengthen society.
              Through these partnerships, we aim to contribute to safer,
              stronger, and more supportive communities.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {charitablePartners.map((partner) => (
              <div key={partner.id} className="text-center reveal">
                <div className="bg-gray-50 rounded-2xl p-6 shadow-md transition-all duration-300 hover:shadow-lg">
                  {!imagesLoaded[partner.key] && (
                    <div className="w-full h-32 animate-pulse bg-gray-200 rounded-lg"></div>
                  )}
                  <img
                    src={partner.image}
                    alt={partner.alt}
                    className={`w-full h-32 object-contain transition-opacity duration-500 ${
                      imagesLoaded[partner.key] ? "opacity-100" : "opacity-0"
                    }`}
                    onLoad={() => handlePartnerImageLoad(partner.key)}
                  />
                  {/* Removed the text heading below the logo */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default SocialValues;
