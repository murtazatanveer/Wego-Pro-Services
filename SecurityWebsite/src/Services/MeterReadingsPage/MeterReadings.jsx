import { useState } from "react";
import ServicesSidebar from "../../Components/ServicesSidebar";
import ContactForm from "../../Components/ContactForm";
import ServicesContact from "../../Components/ServicesContact";
import CallNow from "../../Components/CallNow";
import meter from "./assets/Meter.png";
import meter2 from "./assets/Meter2.png";

function MeterReadings() {
  const [meterLoaded, setMeterLoaded] = useState(false);
  const [meter2Loaded, setMeter2Loaded] = useState(false);
  // Key Features
  const keyFeatures = [
    {
      title: "Comprehensive Meter Reading",
      description:
        "Wego Pro Meter Reading Services provide accurate readings across electricity gas and water meters, ensuring reliable data collection for all types of properties.",
      icon: "📊",
    },
    {
      title: "Regular Monitoring",
      description:
        "We offer scheduled meter reading services tailored to client requirements, ensuring consistent monitoring and up to date utility consumption records.",
      icon: "🕐",
    },
    {
      title: "Data Analysis and Reporting",
      description:
        "Our team delivers clear and structured reports based on meter readings, helping clients understand usage patterns and manage utilities more effectively.",
      icon: "📋",
    },
    {
      title: "Utility Billing Support",
      description:
        "We support property managers and owners by providing accurate data that assists in fair and transparent utility billing for tenants and occupants.",
      icon: "💰",
    },
    {
      title: "Customer Satisfaction",
      description:
        "We focus on delivering reliable and accurate services that meet client expectations and ensure smooth utility management processes.",
      icon: "⭐",
    },
    {
      title: "Cost-Effective Service",
      description:
        "By improving accuracy in utility tracking, we help clients identify inefficiencies and reduce unnecessary consumption and operational costs.",
      icon: "💡",
    },
  ];

  // Benefits features
  const benefitsFeatures = [
    {
      title: "Accuracy and Reliability",
      description:
        "Wego Pro Meter Reading Services deliver precise and dependable utility data collection, enabling property owners and managers to make informed decisions and maintain effective cost control.",
      icon: "🎯",
    },
    {
      title: "Convenience and Efficiency",
      description:
        "By outsourcing meter reading to Wego Pro Ltd, clients save time and operational effort while ensuring consistent and efficient management of utility monitoring tasks.",
      icon: "⚡",
    },
    {
      title: "Peace of Mind",
      description:
        "With Wego Pro Ltd handling meter reading services, clients can rely on accurate tracking and reporting of utility usage, ensuring confidence in their property management processes.",
      icon: "😊",
    },
  ];

  return (
    <main className="bg-gray-50">
      {/* Hero Section - Optimized for Mobile */}
      <div className="relative h-[500px] sm:h-[500px] md:h-[550px] lg:h-[600px] overflow-hidden">
        {/* Skeleton Loader */}
        {!meterLoaded && (
          <div className="absolute inset-0 w-full h-full animate-pulse bg-gray-300"></div>
        )}

        {/* Hero Image */}
        <img
          src={meter}
          alt="Meter Reading Services"
          className={`w-full h-full object-cover transform scale-105 animate-slow-zoom transition-opacity duration-500 ${
            meterLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setMeterLoaded(true)}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-black/70"></div>

        {/* Hero Content - Mobile Optimized */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            {/* Badge */}
            <div className="mb-3 sm:mb-4 inline-block">
              <span className="bg-blue-500/20 backdrop-blur-sm text-blue-300 text-xs sm:text-sm md:text-base font-semibold px-3 sm:px-4 py-1 rounded-full border border-blue-400/30 animate-pulse">
                Accurate Utility Monitoring
              </span>
            </div>

            {/* Title */}
            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 drop-shadow-2xl px-2">
              Meter Reading for Properties
            </h1>

            {/* Decorative Elements */}
            <div className="hidden sm:flex items-center justify-center gap-3 mb-6">
              <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-r from-transparent to-blue-500"></div>
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-l from-transparent to-blue-500"></div>
            </div>

            {/* Description - REMOVED ON MOBILE */}
            <p className="hidden md:block text-gray-200 text-base md:text-lg mb-6 md:mb-8 leading-relaxed max-w-3xl mx-auto">
              Wego Pro Meter Reading Services provide professional and reliable
              solutions for accurate monitoring of utility consumption across
              residential, commercial, and industrial properties. Our trained
              personnel ensure precise meter readings, enabling property owners
              and managers to effectively track usage, improve efficiency, and
              maintain clear and reliable consumption records.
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
                Meter Reading for Properties
              </h2>
              <div className="w-16 h-1 bg-blue-600 mb-5 sm:mb-6 rounded-full"></div>

              <div className="space-y-3 sm:space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed">
                <p>
                  Wego Pro Meter Reading Services provide professional and
                  reliable solutions for accurate monitoring of utility
                  consumption across residential, commercial, and industrial
                  properties.
                </p>

                <p>
                  Our trained professionals use reliable methods and equipment
                  to record precise meter readings for electricity, gas, and
                  water utilities. We deliver clear and timely consumption data
                  that helps property owners and managers track usage patterns,
                  identify inefficiencies, and make informed decisions to
                  improve resource management and control costs.
                </p>

                <p>
                  With tailored solutions, consistent reporting, and dependable
                  support, Wego Pro Ltd ensures accuracy, transparency, and
                  efficiency in utility monitoring, helping clients improve
                  operational performance and reduce unnecessary waste.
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
            <ContactForm />

            {/* Image */}
            <div className="reveal" style={{ transitionDelay: "200ms" }}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-500 hover:scale-105">
                {!meter2Loaded && (
                  <div className="w-full h-64 sm:h-80 md:h-96 animate-pulse bg-gray-300"></div>
                )}
                <img
                  src={meter2}
                  alt="Meter Reading Services"
                  className={`w-full h-auto object-cover transition-opacity duration-500 ${
                    meter2Loaded ? "opacity-100" : "opacity-0"
                  }`}
                  onLoad={() => setMeter2Loaded(true)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Our Services
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Key Features of Wego Pro Meter Reading Services
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {keyFeatures.map((feature, index) => (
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

          {/* Additional Information Note */}
          <div className="mt-8 sm:mt-12 bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 sm:p-8 text-center reveal">
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              Furthermore, Wego Pro Ltd provides ongoing monitoring and analysis
              of utility data to identify opportunities for improved efficiency
              and cost savings. Our team regularly reviews meter readings and
              consumption patterns to detect discrepancies or unusual activity
              that may indicate issues such as leaks, system faults, or
              unauthorized usage, helping clients maintain accurate and
              efficient utility management.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Why Choose Us
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Benefits of Choosing Wego Pro Security Services for Meter Reading
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {benefitsFeatures.map((benefit, index) => (
              <div
                key={index}
                className={`group bg-white rounded-2xl p-5 sm:p-6 shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 text-center reveal`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-2 sm:mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Contact Component */}
      <ServicesContact
        heading={"Simplify Your Property Meter Management"}
        subHeading={"Need accurate and timely meter readings?"}
      />
    </main>
  );
}

export default MeterReadings;
