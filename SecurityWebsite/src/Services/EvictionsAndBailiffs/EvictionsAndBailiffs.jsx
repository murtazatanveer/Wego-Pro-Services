import { useState } from "react";
import ServicesContact from "../../Components/ServicesContact";
import eviction from "./assets/Eviction.png";
import eviction2 from "./assets/Eviction2.png";
import WhyChooseService from "../../Components/WhyChooseService";
import Applications from "../../Components/Applications";
import ServicesPageBanner from "../../Components/ServicesPageBanner";
import ServicesOverview from "../../Components/ServicesOverview";
import ServicesGetInTouch from "../../Components/ServicesGetInTouch";

function EvictionsAndBailiffs() {
  const [evictionLoaded, setEvictionLoaded] = useState(false);
  const [eviction2Loaded, setEviction2Loaded] = useState(false);

  // Why Choose Us features
  const whyChooseFeatures = [
    {
      title: "Legal Compliance",
      description:
        "Wego Pro Evictions and Bailiffs Support Services operate in full compliance with applicable laws and court procedures, ensuring all actions are carried out lawfully and responsibly.",
      icon: "⚖️",
    },
    {
      title: "Professionalism and Integrity",
      description:
        "We handle every eviction case with professionalism and integrity, maintaining high standards of conduct while managing sensitive situations with care and respect.",
      icon: "🤝",
    },
    {
      title: "Safety and Security",
      description:
        "The safety of all individuals involved is our top priority. Our teams are trained to manage risks effectively and ensure evictions are conducted in a controlled and secure manner.",
      icon: "🛡️",
    },
    {
      title: "Discretion and Sensitivity",
      description:
        "We approach every case with discretion and sensitivity, understanding the complexity of eviction situations and ensuring respectful handling of all parties involved.",
      icon: "💙",
    },
  ];

  // Eviction Services features
  const evictionServices = [
    {
      title: "Court-Ordered Evictions",
      description:
        "Wego Pro Evictions and Bailiffs Support Services assist landlords and property managers in carrying out court ordered evictions in a lawful, controlled, and professional manner while ensuring compliance with all required procedures.",
      icon: "🏛️",
    },
    {
      title: "Serving Legal Notices",
      description:
        "Our trained personnel support the proper delivery of legal notices including possession orders and other official documents, ensuring accurate and timely service in accordance with legal requirements.",
      icon: "📋",
    },
    {
      title: "Enforcing Repossession Orders",
      description:
        "We provide structured support in the enforcement of repossession orders, helping facilitate the lawful recovery of property while maintaining safety, professionalism, and respect for all parties involved.",
      icon: "🔑",
    },
  ];

  const pageDes = `Wego Pro Evictions and Bailiffs Support Services understand that
              eviction and legal property processes require careful handling
              with professionalism, precision, and respect. Our services are
              designed to support landlords, property managers, and legal
              professionals during court ordered evictions, property
              repossession, and enforcement procedures while maintaining order,
              safety, and compliance throughout the process.`;

  const overview = [
    `When legal property matters require swift and professional
                  support, Wego Pro Evictions and Bailiffs Services act as a
                  trusted partner for landlords, property managers, and legal
                  professionals. Our trained teams handle sensitive situations
                  with professionalism, respect, and full compliance with legal
                  procedures.`,
    `Whether assisting with court ordered evictions, serving legal
                  notices, or supporting property repossession processes, we
                  prioritise safety, compliance, and dignity for all parties
                  involved. Our structured and controlled approach helps ensure
                  that legal processes are carried out smoothly, lawfully, and
                  with minimal disruption.`,
    `We also provide vacant property security services to help
                  protect unoccupied sites from trespassing, theft, vandalism,
                  and unauthorized activity. Through regular monitoring, access
                  control support, and risk awareness measures, Wego Pro Ltd
                  helps keep vacant properties secure and well protected at all
                  times.`,
  ];

  return (
    <main className="bg-gray-50">
      <ServicesPageBanner
        pageDes={pageDes}
        pageLogo={eviction}
        logoLoaded={evictionLoaded}
        setLogoLoaded={setEvictionLoaded}
        name={"Evictions & Bailiffs"}
        tag={"Professional Eviction Support Services"}
      />

      <ServicesOverview
        name={"Evictions & Bailiffs Services"}
        overview={overview}
      />

      <ServicesGetInTouch
        pageImg={eviction2}
        pageImgLoaded={eviction2Loaded}
        setPageImgLoaded={setEviction2Loaded}
        pageDes={pageDes}
      />

      {/* Why Choose Marvellous Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Why Choose Us
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Why Choose Wego Pro Evictions & Bailiffs
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <WhyChooseService features={whyChooseFeatures} />
        </div>
      </section>

      {/* Marvellous Eviction and Bailiffs Services Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Our Services
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Wego Pro Eviction and Bailiffs Services
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <Applications services={evictionServices} />
        </div>
      </section>

      {/* Services Contact Component */}
      <ServicesContact
        heading={"Professional Support for Evictions and Repossessions"}
        subHeading={
          "Ensuring every operation is carried out safely, legally, and professionally."
        }
      />
    </main>
  );
}

export default EvictionsAndBailiffs;
