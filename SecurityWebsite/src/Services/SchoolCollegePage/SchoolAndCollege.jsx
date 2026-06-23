import { useState } from "react";
import ServicesContact from "../../Components/ServicesContact";
import school from "./assets/Schools.png";
import school2 from "./assets/Schools2.png";
import WhyChooseService from "../../Components/WhyChooseService";
import Applications from "../../Components/Applications";
import ServicesPageBanner from "../../Components/ServicesPageBanner";
import ServicesOverview from "../../Components/ServicesOverview";
import ServicesGetInTouch from "../../Components/ServicesGetInTouch";

function SchoolAndCollege() {
  const [schoolLoaded, setSchoolLoaded] = useState(false);
  const [school2Loaded, setSchool2Loaded] = useState(false);

  // Why Choose Us features
  const whyChooseFeatures = [
    {
      title: "Expertise in Educational Environments",
      description:
        "Wego Pro School and College Security Services understand the unique requirements of educational institutions, delivering safety focused solutions that protect students, staff, and visitors.",
      icon: "🎓",
    },
    {
      title: "Dedicated Security Officers",
      description:
        "Our security personnel are trained to maintain a safe and disciplined campus environment while ensuring a respectful and supportive atmosphere for students and staff.",
      icon: "👮",
    },
    {
      title: "24 7 Protection",
      description:
        "We provide continuous security coverage for educational facilities, ensuring protection during school hours, events, and after hours operations.",
      icon: "🕐",
    },
    {
      title: "Collaboration with School Administration",
      description:
        "We work closely with school and college management to integrate effective security strategies into daily operations without disrupting the learning environment.",
      icon: "🤝",
    },
    {
      title: "Proactive Risk Management",
      description:
        "Our approach focuses on identifying and addressing potential security risks early to prevent incidents and maintain a safe campus environment.",
      icon: "⚠️",
    },
    {
      title: "Emergency Preparedness and Response",
      description:
        "We support institutions in developing and implementing emergency response plans to ensure staff and students are prepared for any critical situation.",
      icon: "🚨",
    },
  ];

  const approachFeatures = [
    {
      title: "Tailored Security Solutions",
      description:
        "Wego Pro School and College Security Services design customized security strategies based on the specific needs of each educational institution including size location and student population.",
      icon: "🎯",
    },
    {
      title: "Trained Security Personnel",
      description:
        "Our security officers are trained to maintain a safe and disciplined campus environment while acting as a visible deterrent to potential threats without disrupting daily academic activities.",
      icon: "👨‍🏫",
    },
    {
      title: "Access Control and Visitor Management",
      description:
        "We implement strict access control and visitor management systems to ensure only authorized individuals can enter the premises while maintaining a safe learning environment.",
      icon: "🔑",
    },
    {
      title: "CCTV Monitoring and Surveillance",
      description:
        "We provide reliable CCTV monitoring solutions to enhance campus security by ensuring continuous surveillance of key areas and quick detection of unusual activity.",
      icon: "📹",
    },
  ];

  const pageDes = `At Wego Pro Ltd, we specialize in providing comprehensive security
              solutions tailored for the education sector, including schools,
              colleges, and training institutions. Understanding the unique
              needs of educational environments, our team is dedicated to
              ensuring a safe and secure campus for students, teachers, and
              staff.`;
  const overview = [
    `At Wego Pro Ltd, we offer a wide range of security solutions
                  for educational institutions, including advanced surveillance
                  systems, access control, emergency response planning, and on
                  site security personnel.`,
    `Our experienced security professionals are trained to manage
                  potential risks with efficiency and professionalism, ensuring
                  a safe and controlled environment for students, teachers, and
                  staff across the campus.`,
    `We aim to create a secure learning environment that allows
                  educational communities to focus on growth and development
                  without concerns for safety and security.`,
  ];
  return (
    <main className="bg-gray-50">
      <ServicesPageBanner
        pageDes={pageDes}
        pageLogo={school}
        logoLoaded={schoolLoaded}
        setLogoLoaded={setSchoolLoaded}
        name={"School and College Security"}
        tag={"Professional Education Security Services"}
      />
      <ServicesOverview
        name={"School and College Security"}
        overview={overview}
      />

      <ServicesGetInTouch
        pageImg={school2}
        pageImgLoaded={school2Loaded}
        setPageImgLoaded={setSchool2Loaded}
        pageDes={pageDes}
      />

      {/* Why Choose Us Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Why Choose Us
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Why Choose Us for School and College Security?
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <WhyChooseService features={whyChooseFeatures} />

          {/* Commitment Message */}
          <div className="mt-8 sm:mt-12 bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 sm:p-8 text-center reveal">
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              At Marvellous Security Services, we are committed to providing
              reliable, professional, and tailored security solutions for
              schools and colleges. Our goal is to create a secure environment
              where students can learn, grow, and achieve their full potential
              without worrying about safety.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Our Methodology
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Our Approach to School and College Security
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <Applications services={approachFeatures} />
        </div>
      </section>

      {/* Services Contact Component */}
      <ServicesContact
        heading={"Safe Campuses, Secure Learning Environments"}
        subHeading={
          "Reliable security services designed for educational institutions."
        }
      />
    </main>
  );
}

export default SchoolAndCollege;
