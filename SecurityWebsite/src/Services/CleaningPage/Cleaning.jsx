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
        "Our team comprises experienced and highly trained cleaning professionals with a commitment to delivering exceptional service.",
      icon: "👥",
    },
    {
      title: "Customized Cleaning Plans",
      description:
        "We understand that every space has unique cleaning needs. Our customized cleaning plans ensure that your specific requirements are met with precision.",
      icon: "📋",
    },
    {
      title: "Eco-Friendly Cleaning Practices",
      description:
        "Marvellous Cleaning Services prioritizes environmental sustainability. We use eco-friendly cleaning agents and practices to minimize our ecological footprint.",
      icon: "🌿",
    },
    {
      title: "Flexible Scheduling",
      description:
        "We work around your schedule. Whether you need regular cleaning services or one-time deep cleaning, our flexible scheduling ensures your convenience.",
      icon: "📅",
    },
    {
      title: "Quality Assurance",
      description:
        "Our commitment to excellence is reflected in the quality of our cleaning services. We ensure every space meets the highest standards of cleanliness.",
      icon: "⭐",
    },
    {
      title: "Extensive Experience",
      description:
        "Marvellous Cleaning Services takes pride in offering exceptional cleaning services across a diverse range of locations with unwavering commitment to excellence.",
      icon: "🏆",
    },
  ];

  // Cleaning service categories
  const cleaningCategories = [
    {
      title: "Commercial Offices",
      description:
        "We provide personalized cleaning services for large commercial offices. We adopt your individual needs and ensure: Your office creates the right first impression, your cleaning service plays its part in diversity and sustainability practices, your office leaves your employees in a safe and clean working environment.",
      image: officeCleaning,
      imageLoaded: officeCleaningLoaded,
      setImageLoaded: setOfficeCleaningLoaded,
      alt: "Office Cleaning",
    },
    {
      title: "Domestic Cleaning Services",
      description:
        "With your busy lifestyle and our professional domestic cleaning services, your house will no longer be about mess or clutter. Here at Marvellous, we offer a range of domestic cleaning services that include frequencies of weekly, fortnightly, monthly, and quarterly cleans. Some of our services include: Holiday home cleans, Building works/construction cleans, In-depth cleans, House moves in/out cleans, Tenancy cleans.",
      image: domesticCleaning,
      imageLoaded: domesticCleaningLoaded,
      setImageLoaded: setDomesticCleaningLoaded,
      alt: "Domestic Cleaning",
    },
    {
      title: "Hotels Cleaning",
      description:
        "We understand the imperative nature of a clean hotel and that staff and guests feel safe in a clean environment. We do this by ensuring: That we use no harmful chemicals that would irritate individuals, seamless ways of working to avoid disruption, time sensitive rotas to adhere to the check in and out of hotel guests.",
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
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-black/70"></div>

        {/* Hero Content - Mobile Optimized */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            {/* Badge - Slightly larger on mobile */}
            <div className="mb-3 sm:mb-4 inline-block">
              <span className="bg-blue-500/20 backdrop-blur-sm text-blue-300 text-xs sm:text-sm md:text-base font-semibold px-3 sm:px-4 py-1 rounded-full border border-blue-400/30 animate-pulse">
                Professional Cleaning Solutions
              </span>
            </div>

            {/* Title - Larger on mobile with proper spacing */}
            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 drop-shadow-2xl px-2">
              Cleaning Services
            </h1>

            {/* Decorative Elements - Hidden on very small screens, visible on tablet+ */}
            <div className="hidden sm:flex items-center justify-center gap-3 mb-6">
              <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-r from-transparent to-blue-500"></div>
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-l from-transparent to-blue-500"></div>
            </div>

            {/* Description - REMOVED ON MOBILE, visible on tablet+ */}
            <p className="hidden md:block text-gray-200 text-base md:text-lg mb-6 md:mb-8 leading-relaxed max-w-3xl mx-auto">
              Welcome to Marvellous Cleaning Services Manchester, where we take
              pride in delivering impeccable cleaning solutions that not only
              meet but exceed the highest cleanliness standards. Our team of
              dedicated cleaning professionals is committed to transforming
              spaces, ensuring hygiene, and creating a pristine environment for
              our clients.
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
                  Welcome to Marvellous Cleaning Services, the reputable
                  supplier of superior cleaning services that Manchester
                  businesses and households depend on. We take great
                  satisfaction in providing outstanding cleaning solutions that
                  not only satisfy but also surpass the highest standards of
                  hygiene and cleanliness.
                </p>
                <p>
                  Our staff of skilled cleaners in Manchester is committed to
                  making spaces pristine and healthy. They have received
                  extensive training and experience as professional cleaners
                  Manchester. We provide a wide selection of domestic cleaning
                  services in the UK that are customized to meet the demands of
                  each family.
                </p>
                <p>
                  Our cleaners guarantee that every area of your house is
                  completely cleaned and revitalized, from standard maintenance
                  to expert deep cleaning services. Our UK residential cleaning
                  services are intended to give homeowners consistency, peace of
                  mind, and exceptional outcomes each and every time.
                </p>
                <p>
                  Our dependable end of tenancy cleaning service ensures
                  hassle-free handovers and seamless move-ins for both landlords
                  and tenants by helping homes satisfy inventory and letting
                  standards. We also provide expert house cleaning services in
                  the UK throughout the United Kingdom, utilizing cutting-edge
                  machinery and supplies that have been authorized by the
                  industry to provide outstanding outcomes.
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
              Why Choose Marvellous Cleaning Services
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
