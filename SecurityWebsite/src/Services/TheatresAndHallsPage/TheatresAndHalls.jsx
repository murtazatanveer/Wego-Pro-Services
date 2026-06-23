import { useState } from "react";
import ServicesContact from "../../Components/ServicesContact";
import theatre from "./assets/Theatres.png";
import theatre2 from "./assets/Theatres2.png";
import WhyChooseService from "../../Components/WhyChooseService";
import Applications from "../../Components/Applications";
import ServicesPageBanner from "../../Components/ServicesPageBanner";
import ServicesOverview from "../../Components/ServicesOverview";
import ServicesGetInTouch from "../../Components/ServicesGetInTouch";

function TheatresAndHall() {
  const [theatreLoaded, setTheatreLoaded] = useState(false);
  const [theatre2Loaded, setTheatre2Loaded] = useState(false);

  const keyFeatures = [
    {
      title: "Crowd Management",
      description:
        "Wego Pro Venue Security Services ensures safe and orderly movement of audiences through professional crowd management at entry points seating areas and exit routes during events.",
      icon: "👥",
    },
    {
      title: "Access Control",
      description:
        "We implement strict access control procedures to regulate entry into theatres and halls ensuring only authorized staff performers and guests are permitted inside restricted areas.",
      icon: "🔑",
    },
    {
      title: "Asset Protection",
      description:
        "Our security teams help protect valuable venue assets including stage equipment lighting sound systems and other technical resources from damage or unauthorized access.",
      icon: "🎭",
    },
    {
      title: "Emergency Preparedness",
      description:
        "Our personnel are trained to respond quickly to emergencies including medical incidents disturbances or evacuations ensuring safety and maintaining control of the situation.",
      icon: "🚨",
    },
    {
      title: "Customer Service",
      description:
        "Wego Pro Ltd combines strong security presence with professional customer service to ensure a safe and positive experience for all venue visitors and staff.",
      icon: "⭐",
    },
    {
      title: "VIP Protection Services",
      description:
        "We provide discreet and reliable VIP protection services for high profile guests ensuring their safety privacy and comfort throughout the event.",
      icon: "👑",
    },
  ];
  const whyChooseFeatures = [
    {
      title: "Specialized Expertise",
      description:
        "Wego Pro Venue Security Services brings extensive experience in securing theatres halls and entertainment venues, allowing us to effectively manage the unique risks and operational challenges of these environments.",
      icon: "🎯",
    },
    {
      title: "Professionalism and Reliability",
      description:
        "We maintain consistently high standards of professionalism and reliability across all venue security operations, ensuring dependable service delivery at every event.",
      icon: "🤝",
    },
    {
      title: "Tailored Solutions",
      description:
        "We design venue specific security plans based on the unique layout audience type and operational needs of each theatre or hall to ensure effective and practical protection.",
      icon: "📋",
    },
  ];

  const pageDes = `Regular testing and maintenance of fire alarm systems are
              essential to ensure the safety and well being of occupants and
              assets within your property. At Wego Pro Ltd, we provide
              comprehensive venue security solutions designed to support the
              safety and smooth operation of theatres, halls, and other public
              venues by ensuring critical safety systems and security measures
              remain effective and reliable.`;
  const overview = [
    `At Wego Pro Ltd, our commitment to venue safety extends beyond
                  the delivery of security services. We provide ongoing support,
                  professional guidance, and practical assistance to ensure
                  theatres, halls, and event venues remain secure and well
                  managed at all times.`,
    `Whether you need advice on security procedures, support in
                  understanding risk assessments, or assistance during urgent
                  situations, our team is available to provide reliable help
                  whenever required, ensuring smooth and safe venue operations.`,
    `As part of our comprehensive venue security solutions, Wego
                  Pro Ltd also supports the development and implementation of
                  effective emergency response plans. These plans help staff and
                  occupants respond in a structured and coordinated way during
                  incidents, ensuring safety, reducing risk, and maintaining
                  control in critical situations.`,
  ];
  return (
    <main className="bg-gray-50">
      <ServicesPageBanner
        pageDes={pageDes}
        pageLogo={theatre}
        logoLoaded={theatreLoaded}
        setLogoLoaded={setTheatreLoaded}
        name={"Theatres and Halls Security"}
        tag={"Professional Venue Security Servicess"}
      />
      <ServicesOverview
        name={"Theatres and Halls Security"}
        overview={overview}
      />

      <ServicesGetInTouch
        pageImg={theatre2}
        pageImgLoaded={theatre2Loaded}
        setPageImgLoaded={setTheatre2Loaded}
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
              Key Features Wego Pro Theatres and Halls Security Services
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <WhyChooseService features={keyFeatures} />

          {/* Trust Message */}
          <div className="mt-8 sm:mt-12 bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 sm:p-8 text-center reveal">
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              Trust Wego Pro Ltd to deliver reliable and effective security
              solutions for theatres and halls. Contact us today to learn more
              about our services and how we can support the safety and security
              requirements of your venue.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Why Choose Us
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Why Choose Wego Pro Security Services for Theatres and Halls
              Security
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <Applications services={whyChooseFeatures} />
        </div>
      </section>

      {/* Services Contact Component */}
      <ServicesContact
        heading={"Ready to Secure Your Theatre or Event Venue?"}
        subHeading={
          "Protect your audience, staff, and facilities with confidence"
        }
      />
    </main>
  );
}

export default TheatresAndHall;
