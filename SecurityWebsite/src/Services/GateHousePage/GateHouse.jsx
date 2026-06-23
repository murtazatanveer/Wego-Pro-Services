import { useState } from "react";
import ServicesContact from "../../Components/ServicesContact";
import gate1 from "./assets/GateHouse.png";
import gate2 from "./assets/GateHouse2.png";
import WhyChooseService from "../../Components/WhyChooseService";
import Applications from "../../Components/Applications";
import ServicesPageBanner from "../../Components/ServicesPageBanner";
import ServicesOverview from "../../Components/ServicesOverview";
import ServicesGetInTouch from "../../Components/ServicesGetInTouch";

function GateHouse() {
  const [gate1Loaded, setGate1Loaded] = useState(false);
  const [gate2Loaded, setGate2Loaded] = useState(false);

  // Why Choose Us features
  const whyChooseFeatures = [
    {
      title: "Vigilant Presence",
      description:
        "Wego Pro Gatehouse Security Services provides a constant and vigilant presence at entry points, ensuring all access and exit activity is closely monitored and unauthorized entry is prevented.",
      icon: "👁️",
    },
    {
      title: "Access Control Management",
      description:
        "We manage strict access control procedures at gate points, ensuring only authorized personnel, vehicles, and deliveries are allowed entry through proper verification and security checks.",
      icon: "🔑",
    },
    {
      title: "Visitor Screening",
      description:
        "Our security staff carry out detailed visitor and vehicle screening, including identity verification and checks, to maintain a secure and controlled site environment at all times.",
      icon: "🪪",
    },
    {
      title: "Emergency Response Readiness",
      description:
        "In case of incidents or emergencies, our gatehouse security personnel are trained to respond quickly and effectively while coordinating with relevant response teams when required.",
      icon: "🚨",
    },
  ];
  const gateServices = [
    {
      title: "Access Control and Verification",
      description:
        "Wego Pro Gatehouse Security Services manages strict access control procedures by verifying credentials and enforcing site security protocols to ensure only authorized entry and exit from your premises.",
      icon: "🔒",
    },
    {
      title: "Visitor Management",
      description:
        "We provide efficient visitor management services including screening registration and pass issuance to ensure secure yet smooth entry for all approved visitors.",
      icon: "📋",
    },
    {
      title: "Vehicle Control",
      description:
        "Our security personnel monitor and control all vehicle movements through access points including registration checks inspections and traffic coordination to prevent unauthorized access to restricted areas.",
      icon: "🚗",
    },
    {
      title: "Patrols and Surveillance",
      description:
        "Our gatehouse teams carry out regular patrols and continuous monitoring of entry points and surrounding areas to maintain security awareness and ensure rapid response to any suspicious activity.",
      icon: "📹",
    },
  ];

  const pageDes = `Wego Pro Gatehouse Security Services offers comprehensive access
              control solutions designed to strengthen entry point security and
              protect your premises from unauthorized access and potential
              threats. Our trained security personnel stationed at gate points
              ensure strict compliance with security procedures while
              maintaining a professional and efficient entry process for all
              authorized staff, visitors, and deliveries.`;

  const overview = [
    `Gate House Security is a vital part of controlling access and
                  maintaining a safe and secure environment for your premises.
                  Wego Pro Ltd provides professional Gate House Security
                  solutions tailored to meet the specific requirements of your
                  site and operations.`,
    `Our trained security personnel are positioned at key entry and
                  exit points to monitor access, verify credentials, and ensure
                  that only authorized individuals, vehicles, and deliveries are
                  permitted on site. Through strict adherence to security
                  procedures, strong vigilance, and effective use of monitoring
                  systems, we help prevent unauthorized access and security
                  breaches.`,
    `You can rely on Wego Pro Ltd to deliver professional,
                  efficient, and dependable gatehouse security that safeguards
                  your property, staff, and operations at all times.`,
  ];

  return (
    <main className="bg-gray-50">
      <ServicesPageBanner
        pageDes={pageDes}
        pageLogo={gate1}
        logoLoaded={gate1Loaded}
        setLogoLoaded={setGate1Loaded}
        name={"Gate House Security"}
        tag={"Professional Gate Security and Access Control"}
      />

      <ServicesOverview name={"Gate House Security"} overview={overview} />

      <ServicesGetInTouch
        pageImg={gate2}
        pageImgLoaded={gate2Loaded}
        setPageImgLoaded={setGate2Loaded}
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
              Why Choose Wego Pro Security Services for Gate House Security
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <WhyChooseService features={whyChooseFeatures} />
        </div>
      </section>

      {/* Marvellous Gate House Security Services Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Our Services
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Wego Pro Gate House Security Services
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>
          <Applications services={gateServices} />
        </div>
      </section>

      {/* Services Contact Component */}
      <ServicesContact
        heading={"Secure Access. Complete Control."}
        subHeading={"Discover our professional Gate House security services."}
      />
    </main>
  );
}

export default GateHouse;
