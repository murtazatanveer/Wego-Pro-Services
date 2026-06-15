// src/pages/services/Cleaning.jsx
import { useState } from "react";

import cleaning from "./assets/Clean.png";
import peopleCleaning from "./assets/PeopleCleaning.png";
import officeCleaning from "./assets/OfficeCleaning.png";
import domesticCleaning from "./assets/DomesticCleaning.png";
import hotelsCleaning from "./assets/HotelsCleaning.png";
import ServicesSidebar from "../../Components/ServicesSidebar";
import ContactForm from "../../Components/ContactForm";
import ServicesContact from "../../Components/ServicesContact";
import CallNow from "../../Components/CallNow";

function Cleaning() {
  const [cleaningLoaded, setCleaningLoaded] = useState(false);
  const [peopleCleaningLoaded, setPeopleCleaningLoaded] = useState(false);
  const [officeCleaningLoaded, setOfficeCleaningLoaded] = useState(false);
  const [domesticCleaningLoaded, setDomesticCleaningLoaded] = useState(false);
  const [hotelsCleaningLoaded, setHotelsCleaningLoaded] = useState(false);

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

  return (
    <main className="bg-gray-50">
      {/* Hero Section - Optimized for Mobile */}
      <div className="relative h-[500px] sm:h-[500px] md:h-[550px] lg:h-[600px] overflow-hidden">
        {/* Skeleton Loader */}
        {!cleaningLoaded && (
          <div className="absolute inset-0 w-full h-full animate-pulse bg-gray-300"></div>
        )}

        {/* Hero Image */}
        <img
          src={cleaning}
          alt="Cleaning Services"
          className={`w-full h-full object-cover transform scale-105 animate-slow-zoom transition-opacity duration-500 ${
            cleaningLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setCleaningLoaded(true)}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/60 to-black/70"></div>

        {/* Hero Content - Mobile Optimized */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            {/* Badge - Slightly larger on mobile */}
            <div className="mb-3 sm:mb-4 inline-block">
              <span className="bg-blue-500/20 backdrop-blur-sm text-blue-300 text-xs sm:text-sm md:text-base font-semibold px-3 sm:px-4 py-1 rounded-full border border-blue-400/30 animate-pulse">
                Professional Facility Cleaning
              </span>
            </div>

            {/* Title - Larger on mobile with proper spacing */}
            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 drop-shadow-2xl px-2">
              Cleaning Services
            </h1>

            {/* Decorative Elements - Hidden on very small screens, visible on tablet+ */}
            <div className="hidden sm:flex items-center justify-center gap-3 mb-6">
              <div className="w-12 sm:w-16 h-0.5 bg-linear-to-r from-transparent to-blue-500"></div>
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <div className="w-12 sm:w-16 h-0.5 bg-linear-to-l from-transparent to-blue-500"></div>
            </div>

            {/* Description - REMOVED ON MOBILE, visible on tablet+ */}
            <p className="hidden md:block text-gray-200 text-base md:text-lg mb-6 md:mb-8 leading-relaxed max-w-3xl mx-auto">
              Welcome to Wego Pro Ltd Cleaning Services, where we take pride in
              delivering high quality cleaning solutions that meet and exceed
              the highest standards of cleanliness and hygiene. Our dedicated
              team of professionals is committed to transforming spaces,
              maintaining hygiene, and creating clean and safe environments for
              our clients across all sectors.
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
                Cleaning Services
              </h2>
              <div className="w-16 h-1 bg-blue-600 mb-5 sm:mb-6 rounded-full"></div>

              <div className="space-y-3 sm:space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed">
                <p>
                  Welcome to Wego Pro Ltd Cleaning Services, a trusted provider
                  of professional cleaning solutions relied upon by businesses
                  and households across the United Kingdom. We take pride in
                  delivering high quality cleaning services that consistently
                  meet and exceed the highest standards of hygiene and
                  cleanliness.
                </p>
                <p>
                  Our trained and experienced cleaning staff are committed to
                  maintaining spotless, healthy, and safe environments. With
                  strong attention to detail and professional expertise, we
                  provide a wide range of commercial and residential cleaning
                  services tailored to the specific needs of each client and
                  property.
                </p>
                <p>
                  From regular maintenance cleaning to deep cleaning solutions,
                  we ensure every area is thoroughly cleaned and refreshed. Our
                  services are designed to deliver consistent results, giving
                  clients peace of mind and a clean environment they can rely on
                  every time.
                </p>
                <p>
                  We also provide reliable end of tenancy cleaning services,
                  ensuring properties are cleaned to required standards for
                  smooth handovers between tenants and landlords. Using modern
                  equipment and industry approved cleaning materials, we deliver
                  efficient and high quality results across all types of
                  properties and facilities.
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
                {!peopleCleaningLoaded && (
                  <div className="w-full h-64 sm:h-80 md:h-96 animate-pulse bg-gray-300"></div>
                )}
                <img
                  src={peopleCleaning}
                  alt="Professional Cleaners"
                  className={`w-full h-auto object-cover transition-opacity duration-500 ${
                    peopleCleaningLoaded ? "opacity-100" : "opacity-0"
                  }`}
                  onLoad={() => setPeopleCleaningLoaded(true)}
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
              Why Choose Wego Pro Cleaning Services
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

          <div className="space-y-8 sm:space-y-12">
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
