import { useState } from "react";
import ServicesContact from "../../Components/ServicesContact";
import cctv from "../../Context/assets/cctv.png";
import cctvFootage from "./assets/cctvFootage.png";
import WhyChooseService from "../../Components/WhyChooseService";
import Applications from "../../Components/Applications";
import ServicesPageBanner from "../../Components/ServicesPageBanner";
import ServicesOverview from "../../Components/ServicesOverview";
import ServicesGetInTouch from "../../Components/ServicesGetInTouch";

function CctvSolarTower() {
  const [cctvLoaded, setCctvLoaded] = useState(false);
  const [cctvFootageLoaded, setCctvFootageLoaded] = useState(false);

  // Key Features
  const keyFeatures = [
    {
      title: "Remote Monitoring",
      description:
        "Wego Pro CCTV Solar Tower systems provide high definition surveillance with remote access capabilities, enabling real time monitoring of critical areas from any location.",
      icon: "📡",
    },
    {
      title: "Solar Powered Operation",
      description:
        "Our CCTV Solar Towers operate using renewable solar energy, offering a sustainable and independent power solution without reliance on grid electricity or fuel based generators.",
      icon: "☀️",
    },
    {
      title: "Rapid Deployment",
      description:
        "Wego Pro Ltd CCTV Solar Towers are designed for fast setup and relocation, making them ideal for temporary sites, emergency coverage, and changing security requirements.",
      icon: "⚡",
    },
    {
      title: "360 Degree Coverage",
      description:
        "Each tower is equipped with advanced PTZ cameras providing full area coverage to ensure no blind spots and complete situational awareness.",
      icon: "🔄",
    },
    {
      title: "Cost Efficiency",
      description:
        "By combining solar power and mobile deployment, our CCTV Solar Towers reduce installation and operational costs while delivering effective security coverage.",
      icon: "💰",
    },
    {
      title: "Reliability and Performance",
      description:
        "Our systems are built to operate reliably in challenging weather and environmental conditions, ensuring consistent surveillance performance at all times.",
      icon: "🔧",
    },
  ];

  // Applications
  const applications = [
    {
      title: "Construction Sites",
      description:
        "Wego Pro CCTV Solar Tower systems provide continuous surveillance for construction sites, helping deter theft, vandalism, and unauthorized access while supporting overall site safety.",
      icon: "🏗️",
    },
    {
      title: "Event Security",
      description:
        "We deliver temporary and flexible surveillance solutions for events such as festivals, concerts, and exhibitions, improving crowd safety and supporting effective security management.",
      icon: "🎪",
    },
    {
      title: "Remote Locations",
      description:
        "Our CCTV Solar Towers protect remote and off grid locations including agricultural land, utility sites, and rural properties by providing reliable and independent security monitoring.",
      icon: "🏔️",
    },
  ];

  const pageDes = `Wego Pro Ltd provides advanced CCTV Solar Tower solutions designed
              to deliver mobile surveillance across a wide range of security
              applications. Our solar powered CCTV towers combine modern
              surveillance technology with independent solar energy systems,
              offering flexible, reliable, and cost effective security coverage
              for diverse environments and operational needs.`;

  const overview = [
    `Wego Pro CCTV Solar Tower solutions provide a comprehensive
                  approach to enhancing security across a wide range of
                  environments and applications. From construction sites and
                  event venues to remote locations and critical infrastructure,
                  our mobile surveillance towers deliver reliable protection and
                  continuous monitoring against security threats.`,
    `Our CCTV Solar Towers are built for durability and
                  reliability, featuring robust construction and weather
                  resistant design to perform effectively in harsh and changing
                  environmental conditions. Whether deployed in urban, rural, or
                  industrial settings, they are engineered to deliver consistent
                  surveillance performance in any location.`,
    `In addition, Wego Pro Ltd provides ongoing support and
                  maintenance for our CCTV Solar Tower systems, ensuring
                  continuous operation and optimal performance. We deliver
                  dependable and advanced security solutions tailored to meet
                  client requirements and enhance site safety.`,
  ];

  return (
    <main className="bg-gray-50">
      <ServicesPageBanner
        pageDes={pageDes}
        pageLogo={cctv}
        logoLoaded={cctvLoaded}
        setLogoLoaded={setCctvLoaded}
        name={"CCTV Solar Tower"}
        tag={"Continuous Solar CCTV Protection"}
      />
      <ServicesOverview name={"CCTV Solar Tower"} overview={overview} />

      <ServicesGetInTouch
        pageImg={cctvFootage}
        pageImgLoaded={cctvFootageLoaded}
        setPageImgLoaded={setCctvFootageLoaded}
        pageDes={pageDes}
      />

      {/* Key Features Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Advanced Technology
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Key Features of Wego Pro CCTV Solar Tower Solutions
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <WhyChooseService features={keyFeatures} />
        </div>
      </section>

      {/* Applications Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Versatile Solutions
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Applications of CCTV Solar Towers
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <Applications services={applications} />
        </div>
      </section>

      {/* Services Contact Component */}
      <ServicesContact
        heading={"24/7 Solar-Powered CCTV Protection for Any Location"}
        subHeading={"Let us design your security system"}
      />
    </main>
  );
}

export default CctvSolarTower;
