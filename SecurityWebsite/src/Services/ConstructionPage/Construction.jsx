// src/pages/services/Construction.jsx
import { useState } from "react";
import cons from "./assets/Construction.png";
import site from "./assets/Site.png";
import ServicesSidebar from "../../Components/ServicesSidebar";
import ServicesContact from "../../Components/ServicesContact";
import WhyChooseService from "../../Components/WhyChooseService";
import ServicesPageBanner from "../../Components/ServicesPageBanner";
import ServicesGetInTouch from "../../Components/ServicesGetInTouch";

function Construction() {
  const [consLoaded, setConsLoaded] = useState(false);
  const [siteLoaded, setSiteLoaded] = useState(false);

  const features = [
    {
      title: "Comprehensive Site Assessment",
      description:
        "We assess security risks access points and vulnerabilities on your construction site to design a tailored protection plan suited to local project conditions and requirements.",
      icon: "🔍",
    },
    {
      title: "Strategic Security Planning",
      description:
        "Based on a detailed site evaluation we develop a structured security plan covering guard deployment surveillance support access control and operational procedures aligned with project needs.",
      icon: "📋",
    },
    {
      title: "Manned Guarding Services",
      description:
        "Our trained security officers provide a visible presence on site monitoring entry points conducting patrols and helping ensure safety of workers equipment and materials.",
      icon: "👮",
    },
    {
      title: "Access Control Solutions",
      description:
        "We implement strict access control systems to regulate entry verify identity and prevent unauthorized access to your construction site.",
      icon: "🚪",
    },
    {
      title: "Equipment and Asset Protection",
      description:
        "We protect valuable machinery tools and materials through proactive monitoring and site supervision to reduce risks of theft and damage.",
      icon: "🏗️",
    },
    {
      title: "Tailored Security Solutions",
      description:
        "Every construction project is different so we design flexible security solutions that match the size location and operational requirements of your site.",
      icon: "🎯",
    },
  ];

  // How it works steps
  const steps = [
    {
      title: "Comprehensive Site Assessment",
      description:
        "We begin with a detailed assessment of your construction site to identify risks access points and operational vulnerabilities, ensuring a clear understanding of site specific security requirements.",
      number: "01",
    },
    {
      title: "Tailored Security Plan Development",
      description:
        "Based on the site assessment we design a customized security plan that aligns with your project size timeline and operational needs while ensuring effective protection of people and assets.",
      number: "02",
    },
    {
      title: "Emergency Response Readiness",
      description:
        "Our security personnel are trained to respond quickly and effectively to incidents ensuring rapid action to protect workers equipment and site operations in any situation.",
      number: "03",
    },
    {
      title: "Continuous Adaptation",
      description:
        "As construction projects progress we continuously review and adjust security measures to match changing site conditions and maintain consistent protection throughout the project lifecycle.",
      number: "04",
    },
  ];
  const pageDes = `Construction sites are dynamic environments with unique security
              challenges. Wego Pro Ltd is your trusted partner in safeguarding
              construction projects of all sizes. We understand the complexities
              of construction site security and provide tailored staffing and
              security solutions to protect your assets equipment and personnel
              throughout the entire project lifecycle.`;
  return (
    <main className="bg-gray-50">
      <ServicesPageBanner
        pageDes={pageDes}
        pageLogo={cons}
        logoLoaded={consLoaded}
        setLogoLoaded={setConsLoaded}
        name={"Construction Security"}
        tag={"Construction Site Protection"}
      />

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
                Construction Security
              </h2>
              <div className="w-16 h-1 bg-blue-600 mb-5 sm:mb-6 rounded-full"></div>

              <div className="space-y-3 sm:space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed">
                <p>
                  Construction sites can be extremely dangerous places and can
                  also contain very expensive plant and equipment. Obviously,
                  when you mix these two variables, it can be a place that could
                  attract thieves and also cause serious harm and injury if
                  there isn't a suitable and sufficient presence on-site to
                  assist in controlling these risks.
                </p>
                <p>
                  Wego Pro Services Limited, provide value and competence in
                  abundance when it comes to construction security services. We
                  have years of experience in providing Security Industry
                  Authority licenced security officers that provide the
                  following:
                </p>
                <ul className="space-y-1.5 sm:space-y-2 list-disc pl-5">
                  <li>
                    A physical and visual deterrent. A qualified first aider.
                  </li>
                  <li>Control for access and egress to and from your site.</li>
                  <li>
                    A valuable point of liaison if required, who has excellent
                    written and communication skills.
                  </li>
                  <li>
                    Someone who can conduct regular patrols if and when
                    required.
                  </li>
                </ul>
                <p>
                  We provide our construction security and commercial property
                  security services on a national scale.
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

      <ServicesGetInTouch
        pageImg={site}
        pageImgLoaded={siteLoaded}
        setPageImgLoaded={setSiteLoaded}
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
              Why Choose Wego Pro Construction Security
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <WhyChooseService features={features} />

          {/* Technology Integration Note */}

          <div className="mt-8 sm:mt-12 bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 sm:p-8 text-center reveal">
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              Wego Pro Ltd leverages advanced surveillance technology including
              CCTV systems and remote monitoring solutions. This integration
              enhances real time visibility across construction sites and
              enables quick response to any security incidents, helping maintain
              a safe and controlled working environment throughout the project.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Our Process
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              How Wego Pro Construction Security Works
            </h2>
            <p className="text-gray-600 mt-3 sm:mt-4 text-sm sm:text-base max-w-2xl mx-auto">
              Building a Fortified Shield for Your Construction Site
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`group flex gap-4 sm:gap-6 p-5 sm:p-6 bg-white rounded-2xl hover:shadow-lg transition-all duration-500 transform hover:-translate-y-1 reveal`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-600 opacity-30">
                  {step.number}
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2 sm:mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServicesContact
        heading={"Keeping Your Site Protected 24/7 ?"}
        subHeading={"Let's build a security plan for your site."}
      />
    </main>
  );
}

export default Construction;
