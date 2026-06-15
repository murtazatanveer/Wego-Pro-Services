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
        "Our experienced technicians conduct thorough meter readings for various utility meters, including electricity, gas, water, and heat.",
      icon: "📊",
    },
    {
      title: "Regular Monitoring",
      description:
        "Marvellous Security Services offers regular monitoring schedules tailored to the specific needs and preferences of each property.",
      icon: "🕐",
    },
    {
      title: "Data Analysis and Reporting",
      description:
        "Upon completing meter readings, we provide comprehensive reports detailing utility consumption data, trends, and analysis.",
      icon: "📋",
    },
    {
      title: "Utility Billing Support",
      description:
        "We offer utility billing support services to assist property owners and managers in accurately billing tenants for their utility usage.",
      icon: "💰",
    },
    {
      title: "Customer Satisfaction",
      description:
        "We prioritize customer satisfaction and strive to deliver exceptional service at every step of the meter reading process.",
      icon: "⭐",
    },
    {
      title: "Cost-Effective Security",
      description:
        "By accurately tracking utility usage and identifying areas for improvement, our services help optimize energy efficiency and reduce costs.",
      icon: "💡",
    },
  ];

  // Benefits features
  const benefitsFeatures = [
    {
      title: "Accuracy and Reliability",
      description:
        "Our meter reading services ensure accurate and reliable monitoring of utility consumption, providing property owners and managers with valuable data for decision-making and cost management.",
      icon: "🎯",
    },
    {
      title: "Convenience and Efficiency",
      description:
        "Outsourcing meter reading to Marvellous Security Services saves time and resources for property owners and managers, allowing them to focus on core responsibilities.",
      icon: "⚡",
    },
    {
      title: "Peace of Mind",
      description:
        "With Marvellous Security Services managing meter readings for your property, you can have peace of mind knowing that your utility consumption is being monitored accurately and efficiently.",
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
              Marvellous Security Services offers professional meter reading
              services designed to provide accurate and efficient monitoring of
              utility consumption for residential, commercial, and industrial
              properties. Our dedicated team of trained professionals ensures
              precise meter readings, allowing property owners and managers to
              manage utility usage effectively.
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
                  Marvellous Security Services offers comprehensive Meter
                  Reading solutions designed to provide accurate and efficient
                  monitoring of utility consumption for residential, commercial,
                  and industrial properties.
                </p>
                <p>
                  Our dedicated team of trained professionals utilizes advanced
                  equipment and techniques to collect precise meter readings for
                  electricity, gas, water, and heat. We deliver timely reports
                  containing detailed consumption data and analysis, empowering
                  property owners and managers to track usage trends, identify
                  inefficiencies, and make informed decisions to optimize energy
                  consumption and reduce costs.
                </p>
                <p>
                  With customized solutions, expert guidance, and ongoing
                  support, Marvellous Security Services ensures accuracy,
                  reliability, and efficiency in utility management, ultimately
                  helping clients enhance operational efficiency, minimize
                  waste, and achieve cost savings.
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
              Key Features of Our Meter Reading Services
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
              Furthermore, Marvellous Security Services can provide ongoing
              monitoring and analysis of utility data to identify opportunities
              for improvement and cost savings. Our team conducts regular
              reviews of meter readings, consumption patterns, and billing
              statements to identify discrepancies or anomalies that may
              indicate issues such as leaks, malfunctions, or unauthorized
              usage.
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
              Benefits of Choosing Marvellous Security Services for Meter
              Reading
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
