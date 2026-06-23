// src/pages/services/Cleaning.jsx
import { useState } from "react";

import cleaning from "./assets/Clean.png";
import peopleCleaning from "./assets/PeopleCleaning.png";
import officeCleaning from "./assets/OfficeCleaning.png";
import domesticCleaning from "./assets/DomesticCleaning.png";
import hotelsCleaning from "./assets/HotelsCleaning.png";
import ServicesContact from "../../Components/ServicesContact";
import WhyChooseService from "../../Components/WhyChooseService";
import ServicesPageBanner from "../../Components/ServicesPageBanner";
import ServicesOverview from "../../Components/ServicesOverview";
import ServicesGetInTouch from "../../Components/ServicesGetInTouch";

function Cleaning() {
  const [cleaningLoaded, setCleaningLoaded] = useState(false);
  const [peopleCleaningLoaded, setPeopleCleaningLoaded] = useState(false);
  const [officeCleaningLoaded, setOfficeCleaningLoaded] = useState(false);
  const [domesticCleaningLoaded, setDomesticCleaningLoaded] = useState(false);
  const [hotelsCleaningLoaded, setHotelsCleaningLoaded] = useState(false);

  // Mobile accordion state
  const [openServiceIndex, setOpenServiceIndex] = useState(null);

  const pageDes = `Welcome to Wego Pro Ltd Cleaning Services, where we take pride in
              delivering high quality cleaning solutions that meet and exceed
              the highest standards of cleanliness and hygiene. Our dedicated
              team of professionals is committed to transforming spaces,
              maintaining hygiene, and creating clean and safe environments for
              our clients across all sectors.`;

  // Why Choose Us features
  const features = [
    {
      title: "Experienced Cleaning Professionals",
      description:
        "Our team consists of skilled and well trained professionals who are committed to delivering reliable and high quality cleaning services across all environments.",
      icon: "👥",
    },
    {
      title: "Customized Cleaning Plans",
      description:
        "We design tailored cleaning plans based on the specific requirements of each client ensuring efficient and effective cleaning for every space.",
      icon: "📋",
    },
    {
      title: "Eco-Friendly Cleaning Practices",
      description:
        "Wego Pro Cleaning Services follows environmentally responsible practices using safe and effective cleaning products to reduce environmental impact.",
      icon: "🌿",
    },
    {
      title: "Flexible Scheduling",
      description:
        "We offer flexible cleaning schedules designed to fit around your operational needs whether for regular maintenance or one time deep cleaning.",
      icon: "📅",
    },
    {
      title: "Quality Assurance",
      description:
        "We maintain strict quality standards to ensure every cleaning task is completed to a consistently high level of hygiene and professionalism.",
      icon: "⭐",
    },
    {
      title: "Extensive Experience",
      description:
        "Wego Pro Ltd brings strong experience in delivering professional cleaning solutions across multiple sectors with a focus on reliability and consistency.",
      icon: "🏆",
    },
  ];

  // Cleaning service categories
  const cleaningCategories = [
    {
      title: "Commercial Offices",
      description:
        "Wego Pro Cleaning Services provides professional cleaning solutions for commercial office environments tailored to your operational needs. We ensure a clean and hygienic workspace that creates a strong first impression for visitors, supports employee wellbeing, and aligns with modern health, safety, and sustainability standards.",
      image: officeCleaning,
      imageLoaded: officeCleaningLoaded,
      setImageLoaded: setOfficeCleaningLoaded,
      alt: "Office Cleaning",
    },
    {
      title: "Domestic Cleaning Services",
      description:
        "With busy lifestyles in mind, Wego Pro Cleaning Services delivers reliable domestic cleaning solutions designed to keep your home clean, organized, and comfortable. Our services include regular cleaning schedules as well as deep cleaning options such as move in and move out cleaning, end of tenancy cleaning, holiday home cleaning, and post renovation cleaning tailored to your needs.",
      image: domesticCleaning,
      imageLoaded: domesticCleaningLoaded,
      setImageLoaded: setDomesticCleaningLoaded,
      alt: "Domestic Cleaning",
    },
    {
      title: "Hotels Cleaning",
      description:
        "Wego Pro Cleaning Services understands the importance of maintaining high cleanliness standards in hotel environments. We provide efficient and discreet cleaning services that ensure guest comfort, maintain hygiene standards, and support smooth operations with minimal disruption to staff and visitors.",
      image: hotelsCleaning,
      imageLoaded: hotelsCleaningLoaded,
      setImageLoaded: setHotelsCleaningLoaded,
      alt: "Hotels Cleaning",
    },
  ];

  // Toggle handler for mobile
  const toggleServiceDetails = (index) => {
    if (openServiceIndex === index) {
      setOpenServiceIndex(null); // Close if already open
    } else {
      setOpenServiceIndex(index); // Open the clicked one
    }
  };

  const overview = [
    `Welcome to Wego Pro Ltd Cleaning Services, a trusted provider
                  of professional cleaning solutions relied upon by businesses
                  and households across the United Kingdom. We take pride in
                  delivering high quality cleaning services that consistently
                  meet and exceed the highest standards of hygiene and
                  cleanliness.`,
    `Our trained and experienced cleaning staff are committed to
                  maintaining spotless, healthy, and safe environments. With
                  strong attention to detail and professional expertise, we
                  provide a wide range of commercial and residential cleaning
                  services tailored to the specific needs of each client and
                  property.`,
    `From regular maintenance cleaning to deep cleaning solutions,
                  we ensure every area is thoroughly cleaned and refreshed. Our
                  services are designed to deliver consistent results, giving
                  clients peace of mind and a clean environment they can rely on
                  every time.`,
    `We also provide reliable end of tenancy cleaning services,
                  ensuring properties are cleaned to required standards for
                  smooth handovers between tenants and landlords. Using modern
                  equipment and industry approved cleaning materials, we deliver
                  efficient and high quality results across all types of
                  properties and facilities.`,
  ];

  return (
    <main className="bg-gray-50">
      <ServicesPageBanner
        pageDes={pageDes}
        pageLogo={cleaning}
        logoLoaded={cleaningLoaded}
        setLogoLoaded={setCleaningLoaded}
        name={"Cleaning Services"}
        tag={"Professional Facility Cleaning"}
      />
      <ServicesOverview name={"Cleaning Services"} overview={overview} />

      <ServicesGetInTouch
        pageImg={peopleCleaning}
        pageImgLoaded={peopleCleaningLoaded}
        setPageImgLoaded={setPeopleCleaningLoaded}
        pageDes={pageDes}
      />

      {/* Why Choose Us Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Why Choose Us
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Why Choose Wego Pro Cleaning Services
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <WhyChooseService features={features} />
        </div>
      </section>

      {/* Our Cleaning Services Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Specialized Solutions
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Our Cleaning Services
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          {/* Desktop View (Alternating layout) */}
          <div className="hidden md:flex flex-col space-y-8 sm:space-y-12">
            {cleaningCategories.map((category, index) => (
              <div
                key={index}
                className={`flex flex-col ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } gap-6 md:gap-8 items-center reveal`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="md:w-1/2">
                  <div className="relative rounded-2xl overflow-hidden shadow-xl transform transition-all duration-500 hover:scale-105">
                    {!category.imageLoaded && (
                      <div className="w-full h-48 sm:h-56 md:h-64 animate-pulse bg-gray-300"></div>
                    )}
                    <img
                      src={category.image}
                      alt={category.alt}
                      className={`w-full h-48 sm:h-56 md:h-64 object-cover transition-opacity duration-500 ${
                        category.imageLoaded ? "opacity-100" : "opacity-0"
                      }`}
                      onLoad={() => category.setImageLoaded(true)}
                    />
                  </div>
                </div>
                <div className="md:w-1/2">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">
                    {category.title}
                  </h3>
                  <div className="w-12 h-0.5 bg-blue-600 mb-3 sm:mb-4 rounded-full"></div>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    {category.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile View (Accordion/Interactive Stack) */}
          <div className="flex flex-col gap-6 md:hidden">
            {cleaningCategories.map((category, index) => {
              const isOpen = openServiceIndex === index;
              return (
                <div
                  key={index}
                  className="flex flex-col items-center w-full reveal"
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  {/* 1. Attractive Service Name */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xl md:text-2xl font-bold text-gray-800">
                      {category.title}
                    </span>
                    <div className="w-8 h-0.5 bg-blue-500 rounded-full mt-1"></div>
                  </div>

                  {/* 2. Image (90% width) with Glass Overlay */}
                  <div className="relative w-[90%] rounded-2xl overflow-hidden shadow-xl transition-all duration-300">
                    {/* Image */}
                    {!category.imageLoaded && (
                      <div className="w-full h-48 animate-pulse bg-gray-300"></div>
                    )}
                    <img
                      src={category.image}
                      alt={category.alt}
                      className={`w-full h-48 object-cover transition-opacity duration-500 ${
                        category.imageLoaded ? "opacity-100" : "opacity-0"
                      }`}
                      onLoad={() => category.setImageLoaded(true)}
                    />

                    {/* Glassmorphism Overlay - Extended padding at bottom for button */}
                    <div
                      className={`absolute inset-0 bg-black/40 backdrop-blur-[2px] transition-all duration-500 flex flex-col justify-center px-6 pt-6 pb-12 ${
                        isOpen ? "opacity-100 visible" : "opacity-0 invisible"
                      }`}
                    >
                      {/* Scrollable Text Area - Scrollbar hidden */}
                      <div className="text-white text-sm leading-relaxed text-center overflow-y-auto max-h-[120px] scrollbar-hide">
                        {category.description}
                      </div>
                    </div>

                    {/* Glass Details Button - Centered at the BOTTOM of the image */}
                    <button
                      onClick={() => toggleServiceDetails(index)}
                      className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 bg-white/30 backdrop-blur-md border border-white/40 rounded-full w-7 h-7 flex items-center justify-center text-white shadow-lg transition-all duration-300 hover:scale-110 active:scale-95"
                    >
                      <svg
                        className={`w-3.5 h-3.5 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ServicesContact
        heading={"Your Clean Space Starts Here"}
        subHeading={"Schedule your personalized cleaning plan today."}
      />
    </main>
  );
}

export default Cleaning;
