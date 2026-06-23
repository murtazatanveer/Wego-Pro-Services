import { useState } from "react";
import ServicesContact from "../../Components/ServicesContact";
import meter from "./assets/Meter.png";
import meter2 from "./assets/Meter2.png";
import WhyChooseService from "../../Components/WhyChooseService";
import Applications from "../../Components/Applications";
import ServicesPageBanner from "../../Components/ServicesPageBanner";
import ServicesOverview from "../../Components/ServicesOverview";
import ServicesGetInTouch from "../../Components/ServicesGetInTouch";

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

  const pageDes = `Wego Pro Meter Reading Services provide professional and reliable
              solutions for accurate monitoring of utility consumption across
              residential, commercial, and industrial properties. Our trained
              personnel ensure precise meter readings, enabling property owners
              and managers to effectively track usage, improve efficiency, and
              maintain clear and reliable consumption records.`;
  const overview = [
    `Wego Pro Meter Reading Services provide professional and
                  reliable solutions for accurate monitoring of utility
                  consumption across residential, commercial, and industrial
                  properties.`,
    `Our trained professionals use reliable methods and equipment
                  to record precise meter readings for electricity, gas, and
                  water utilities. We deliver clear and timely consumption data
                  that helps property owners and managers track usage patterns,
                  identify inefficiencies, and make informed decisions to
                  improve resource management and control costs.`,
    `With tailored solutions, consistent reporting, and dependable
                  support, Wego Pro Ltd ensures accuracy, transparency, and
                  efficiency in utility monitoring, helping clients improve
                  operational performance and reduce unnecessary waste.`,
  ];

  return (
    <main className="bg-gray-50">
      <ServicesPageBanner
        pageDes={pageDes}
        pageLogo={meter}
        logoLoaded={meterLoaded}
        setLogoLoaded={setMeterLoaded}
        name={"Meter Reading for Properties"}
        tag={"Accurate Utility Monitoring"}
      />
      <ServicesOverview
        name={"Meter Reading for Properties"}
        overview={overview}
      />

      <ServicesGetInTouch
        pageImg={meter2}
        pageImgLoaded={meter2Loaded}
        setPageImgLoaded={setMeter2Loaded}
        pageDes={pageDes}
      />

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

          <WhyChooseService features={keyFeatures} />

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

          <Applications services={benefitsFeatures} />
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
