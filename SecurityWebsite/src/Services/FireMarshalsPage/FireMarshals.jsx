import { useState } from "react";
import ServicesContact from "../../Components/ServicesContact";
import fire from "./assets/FireMarshals.png";
import fire2 from "./assets/FireMarshals2.png";
import WhyChooseService from "../../Components/WhyChooseService";
import Applications from "../../Components/Applications";
import ServicesPageBanner from "../../Components/ServicesPageBanner";
import ServicesOverview from "../../Components/ServicesOverview";
import ServicesGetInTouch from "../../Components/ServicesGetInTouch";

function FireMarshals() {
  const [fireLoaded, setFireLoaded] = useState(false);
  const [fire2Loaded, setFire2Loaded] = useState(false);

  const whyChooseFeatures = [
    {
      title: "24/7 Vigilance",
      description:
        "Wego Pro Waking Watch and Fire Marshal Services provide continuous monitoring around the clock to identify and respond to potential fire risks at any time.",
      icon: "🕐",
    },
    {
      title: "Rapid Response",
      description:
        "Our fire marshals are trained to respond quickly and effectively to alarms and emergencies, helping to manage situations in a controlled and professional manner.",
      icon: "⚡",
    },
    {
      title: "Risk Assessment",
      description:
        "We conduct detailed fire risk assessments to identify hazards and support the development of effective fire safety measures tailored to each property.",
      icon: "📋",
    },
    {
      title: "Compliance Assurance",
      description:
        "Our services support compliance with fire safety regulations by maintaining structured monitoring and following established fire safety procedures.",
      icon: "✅",
    },
    {
      title: "Professionalism and Expertise",
      description:
        "Our fire marshals are fully trained professionals with strong knowledge of fire safety practices and emergency response procedures.",
      icon: "👨‍🚒",
    },
    {
      title: "Peace of Mind",
      description:
        "With Wego Pro Ltd, clients can be confident that their properties are under reliable fire safety supervision, ensuring safety and protection at all times.",
      icon: "😊",
    },
  ];

  const keyFeatures = [
    {
      title: "Proven Track Record",
      description:
        "Wego Pro Waking Watch and Fire Marshal Services have a strong history of delivering reliable fire safety solutions across residential, commercial, and mixed use properties.",
      icon: "🏆",
    },
    {
      title: "24/7 Availability",
      description:
        "Our fire marshal teams provide continuous monitoring and support at all times, ensuring immediate attention to fire safety risks whenever they arise.",
      icon: "🕐",
    },
    {
      title: "Customized Solutions",
      description:
        "We design tailored waking watch and fire marshal services based on the specific requirements of each property to ensure effective and compliant fire safety coverage.",
      icon: "🎯",
    },
  ];

  const pageDes = `At Wego Pro Ltd, we understand the critical importance of fire
              safety in protecting lives and property. Our Waking Watch and Fire
              Marshal services provide continuous monitoring and rapid response
              to potential fire risks, ensuring the safety of occupants and the
              protection of assets across all types of buildings.`;

  const overview = [
    `At Wego Pro Ltd, our Waking Watch and Fire Marshal services
                  are designed to provide continuous monitoring and rapid
                  response to fire risks, ensuring the safety of occupants and
                  the protection of property and assets.`,
    `Our trained fire marshals operate around the clock, carrying
                  out regular patrols and inspections to identify potential fire
                  hazards early and take proactive steps to reduce risk. With
                  specialist training in fire safety, emergency response, and
                  evacuation procedures, our team is fully prepared to manage a
                  wide range of fire related situations with confidence and
                  efficiency.`,
    `We place strong emphasis on compliance with fire safety
                  regulations and site specific requirements, carrying out risk
                  assessments and supporting tailored fire safety measures. Our
                  fire marshals maintain a visible and active presence on site,
                  helping ensure effective communication and coordination during
                  fire emergencies.`,
  ];

  return (
    <main className="bg-gray-50">
      <ServicesPageBanner
        pageDes={pageDes}
        pageLogo={fire}
        logoLoaded={fireLoaded}
        setLogoLoaded={setFireLoaded}
        name={"Waking Watch/Fire Marshals"}
        tag={"Continuous Fire Safety Monitoring"}
      />

      <ServicesOverview
        name={"Waking Watch/Fire Marshals"}
        overview={overview}
      />

      <ServicesGetInTouch
        pageImg={fire2}
        pageImgLoaded={fire2Loaded}
        setPageImgLoaded={setFire2Loaded}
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
              Why Choose Wego Pro Security Services for Waking Watch/Fire
              Marshals
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <WhyChooseService features={whyChooseFeatures} />

          {/* Technology Note */}
          <div className="mt-8 sm:mt-12 bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 sm:p-8 text-center reveal">
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              Wego Pro Waking Watch and Fire Marshal Services integrate advanced
              monitoring technology including CCTV systems, remote surveillance
              solutions, and alarm response support. This integration enhances
              real time visibility across properties and enables rapid response
              to potential fire incidents, improving overall safety and fire
              risk management.
            </p>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Our Services
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Key Features of Wego Pro Waking Watch/Fire Marshals Services
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <div className="text-center mb-6 sm:mb-8 reveal">
            <p className="text-gray-600 text-sm sm:text-base max-w-3xl mx-auto">
              We engage in community outreach and awareness initiatives to
              promote fire prevention and evacuation best practices, helping
              residents and occupants understand how to respond effectively in
              emergency situations. This approach supports a stronger culture of
              safety and preparedness across all environments we serve. Trust
              Wego Pro Ltd to deliver reliable Waking Watch and Fire Marshal
              services that provide consistent fire risk monitoring,
              professional support, and enhanced protection for your property,
              ensuring safety and peace of mind at all times.
            </p>
          </div>

          <Applications services={keyFeatures} />
        </div>
      </section>

      {/* Services Contact Component */}
      <ServicesContact
        heading={"24/7 Fire Safety You Can Trust"}
        subHeading={
          "Contact us for professional Waking Watch and Fire Marshal support."
        }
      />
    </main>
  );
}

export default FireMarshals;
