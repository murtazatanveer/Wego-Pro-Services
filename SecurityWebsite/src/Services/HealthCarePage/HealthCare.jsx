import { useState } from "react";
import ServicesContact from "../../Components/ServicesContact";
import health from "./assets/Health.png";
import health2 from "./assets/Health2.png";
import WhyChooseService from "../../Components/WhyChooseService";
import Applications from "../../Components/Applications";
import ServicesPageBanner from "../../Components/ServicesPageBanner";
import ServicesOverview from "../../Components/ServicesOverview";
import ServicesGetInTouch from "../../Components/ServicesGetInTouch";

function HealthCare() {
  const [healthLoaded, setHealthLoaded] = useState(false);
  const [health2Loaded, setHealth2Loaded] = useState(false);

  // Why Choose Us features
  const whyChooseFeatures = [
    {
      title: "Expertise in Healthcare Environments",
      description:
        "Wego Pro Healthcare Security Services bring extensive experience in hospitals and medical facilities, allowing us to understand and manage the unique risks and operational needs of healthcare environments.",
      icon: "🏥",
    },
    {
      title: "Compassionate and Professional Staff",
      description:
        "Our security personnel are trained to interact with patients, visitors, and healthcare staff in a respectful, calm, and professional manner while maintaining strong security awareness.",
      icon: "🤝",
    },
    {
      title: "24/7 Security Coverage",
      description:
        "We provide continuous security coverage around the clock, ensuring immediate response to incidents and maintaining a safe environment at all times.",
      icon: "🕐",
    },
    {
      title: "Collaboration with Healthcare Teams",
      description:
        "We work closely with hospital management and medical teams to ensure security measures are aligned with patient care priorities and operational workflows.",
      icon: "👥",
    },
    {
      title: "Compliance with Healthcare Regulations",
      description:
        "Our services are delivered in line with healthcare regulations and standards to ensure patient safety, confidentiality, and secure facility operations.",
      icon: "📋",
    },
    {
      title: "Surveillance and Monitoring",
      description:
        "We support comprehensive CCTV monitoring across healthcare facilities to enhance situational awareness and enable fast identification of potential security concerns.",
      icon: "📹",
    },
  ];

  // Approach to Healthcare Security features
  const approachFeatures = [
    {
      title: "Tailored Security Solutions",
      description:
        "Wego Pro Healthcare Security Services design customized security strategies based on detailed assessments of each healthcare facility to ensure effective protection and operational suitability.",
      icon: "🎯",
    },
    {
      title: "Highly Trained Security Personnel",
      description:
        "Our security officers are trained to operate within sensitive healthcare environments, combining strong security skills with professional conduct and awareness of patient care settings.",
      icon: "👮",
    },
    {
      title: "Access Control",
      description:
        "We implement strict access control systems to regulate entry into restricted and sensitive areas, helping maintain safety and protect patients, staff, and critical facilities.",
      icon: "🔑",
    },
    {
      title: "Surveillance and Monitoring",
      description:
        "We support continuous surveillance through advanced CCTV systems to enhance visibility across healthcare premises and enable quick identification of security concerns.",
      icon: "📷",
    },
  ];

  const pageDes = `At Wego Pro Ltd, we are committed to delivering specialized
              security solutions tailored for the healthcare sector, including
              hospitals, clinics, and similar medical facilities. Our
              comprehensive approach ensures the safety of patients, staff, and
              visitors while maintaining a secure and professional environment
              throughout the premises.`;

  const overview = [
    `At Wego Pro Ltd, we recognize that the safety of patients,
                  staff, and visitors is essential within healthcare
                  environments. Our healthcare security services include key
                  holding, alarm response, patient watch, and manned guarding,
                  ensuring comprehensive protection across medical facilities.`,
    `What sets us apart is our team of highly trained security
                  personnel who are equipped with the skills and awareness
                  required to operate effectively in sensitive healthcare
                  settings. They are prepared to manage a wide range of
                  situations professionally while maintaining a calm and
                  supportive presence.`,
    `We focus on creating a safe and secure environment that allows
                  healthcare professionals to concentrate on delivering patient
                  care with confidence. Wego Pro Ltd provides reliable and
                  responsive security support designed specifically for
                  hospitals, clinics, and healthcare facilities.`,
  ];

  return (
    <main className="bg-gray-50">
      <ServicesPageBanner
        pageDes={pageDes}
        pageLogo={health}
        logoLoaded={healthLoaded}
        setLogoLoaded={setHealthLoaded}
        name={"Healthcare Security"}
        tag={"Specialized Healthcare Protection"}
      />
      <ServicesOverview name={"Healthcare Security"} overview={overview} />

      <ServicesGetInTouch
        pageImg={health2}
        pageImgLoaded={health2Loaded}
        setPageImgLoaded={setHealth2Loaded}
        pageDes={pageDes}
      />

      {/* Why Choose Marvellous Healthcare Security Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Why Choose Us
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Why Choose Wego Pro Healthcare Security
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <WhyChooseService features={whyChooseFeatures} />
        </div>
      </section>

      {/* Our Approach to Healthcare Security Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Our Methodology
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Our Approach to Healthcare Security
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <div className="text-center mb-6 sm:mb-10 reveal">
            <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-3xl mx-auto">
              At Wego Pro Ltd, we are committed to providing effective,
              professional, and compassionate security solutions for hospitals
              and healthcare facilities. Our goal is to create a safe and
              controlled environment that allows healthcare professionals to
              focus on delivering high quality patient care with confidence and
              peace of mind.
            </p>
          </div>

          <Applications services={approachFeatures} />
        </div>
      </section>

      {/* Services Contact Component */}
      <ServicesContact
        heading={"Ready to Secure Your Healthcare Facility?"}
        subHeading={"Contact us today for tailored healthcare security plan."}
      />
    </main>
  );
}

export default HealthCare;
