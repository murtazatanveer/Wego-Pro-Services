import { useState } from "react";
import ServicesContact from "../../Components/ServicesContact";
import recep1 from "./assets/Reception.png";
import recep2 from "./assets/Reception2.png";
import WhyChooseService from "../../Components/WhyChooseService";
import Applications from "../../Components/Applications";
import ServicesPageBanner from "../../Components/ServicesPageBanner";
import ServicesOverview from "../../Components/ServicesOverview";
import ServicesGetInTouch from "../../Components/ServicesGetInTouch";

function Reception() {
  const [recep1Loaded, setRecep1Loaded] = useState(false);
  const [recep2Loaded, setRecep2Loaded] = useState(false);

  // Why Choose Us features
  const whyChooseFeatures = [
    {
      title: "Professionalism and Courtesy",
      description:
        "Wego Pro Reception and Concierge Services staff are trained to deliver consistent professionalism and courtesy while welcoming visitors, assisting occupants, and handling front desk responsibilities with a customer focused approach.",
      icon: "🤝",
    },
    {
      title: "Security Expertise",
      description:
        "Our reception and concierge personnel are trained in security awareness, access control procedures, and emergency response, ensuring a safe and well managed front desk environment at all times.",
      icon: "🛡️",
    },
    {
      title: "Access Control and Visitor Management",
      description:
        "We manage secure access control and visitor registration processes, ensuring only authorized individuals are granted entry through proper verification and monitoring procedures.",
      icon: "🔑",
    },
    {
      title: "Communication and Coordination",
      description:
        "Our team acts as a central communication point between occupants, visitors, tenants, and management to ensure smooth coordination and efficient daily operations within the premises.",
      icon: "📞",
    },
  ];

  // Services offered features
  const servicesOffered = [
    {
      title: "Greeting and Assisting Visitors",
      description:
        "Wego Pro Reception and Concierge Services ensures every visitor is welcomed professionally, guided appropriately, and supported with accurate information and assistance upon arrival.",
      icon: "👋",
    },
    {
      title: "Access Control Management",
      description:
        "We manage access control systems and monitor entry points to ensure that only authorized individuals are granted access in line with established security procedures.",
      icon: "🚪",
    },
    {
      title: "Package and Mail Handling",
      description:
        "Our front desk personnel handle incoming and outgoing mail and parcels with care, ensuring secure tracking, organized distribution, and timely delivery.",
      icon: "📦",
    },
    {
      title: "Emergency Response and Crisis Management",
      description:
        "Our reception and concierge staff are trained to respond quickly and effectively during emergencies, following established procedures to support safety and incident control.",
      icon: "🚨",
    },
  ];

  const pageDes = `Wego Pro Reception and Concierge Services redefine front desk
              operations by combining professional hospitality with robust
              security protocols. Our services create a welcoming and
              professional environment while ensuring the safety and security of
              your premises, staff, and visitors. From corporate offices and
              commercial buildings to residential complexes and managed
              facilities, we deliver a consistent standard of professionalism
              and dependable front desk security support.`;
  const overview = [
    `First impressions matter, and Wego Pro Reception and Concierge
                  Services ensure every visitor and occupant experiences
                  professionalism, hospitality, and security from the moment
                  they enter your premises.`,
    `Wego Pro Ltd provides trained reception and concierge
                  personnel who combine strong customer service skills with
                  strict security awareness. From welcoming guests and managing
                  access control to handling inquiries and supporting daily
                  front desk operations, our team ensures a smooth, secure, and
                  professional experience for everyone entering your facility.`,
    `With a focus on service quality and security excellence, Wego
                  Pro Reception and Concierge Services enhance front desk
                  operations across corporate offices, commercial buildings, and
                  managed properties, delivering reliability, professionalism,
                  and peace of mind at every interaction.`,
  ];

  return (
    <main className="bg-gray-50">
      <ServicesPageBanner
        pageDes={pageDes}
        pageLogo={recep1}
        logoLoaded={recep1Loaded}
        setLogoLoaded={setRecep1Loaded}
        name={"Reception & Concierge"}
        tag={"Professional Reception Services"}
      />
      <ServicesOverview name={"Reception & Concierge"} overview={overview} />

      <ServicesGetInTouch
        pageImg={recep2}
        pageImgLoaded={recep2Loaded}
        setPageImgLoaded={setRecep2Loaded}
        pageDes={pageDes}
      />

      {/* Why Choose Marvellous Security Services Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Why Choose Us
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Why Choose Wego Pro Security Services for Reception & Concierge
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <WhyChooseService features={whyChooseFeatures} />
        </div>
      </section>

      {/* Marvellous's Reception & Concierge Services Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Our Services
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Wego Pro Reception & Concierge Services
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <Applications services={servicesOffered} />
        </div>
      </section>

      {/* Services Contact Component */}
      <ServicesContact
        heading={"Enhance Your Guest Experience ?"}
        subHeading={"Let's create a welcoming experience for your visitors."}
      />
    </main>
  );
}

export default Reception;
