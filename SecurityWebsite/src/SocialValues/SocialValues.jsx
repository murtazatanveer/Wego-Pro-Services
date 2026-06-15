import { useState } from "react";
import social from "./assets/social.png";
import sustainability from "./assets/Sustainability.png";
import forest from "./assets/Forest.png";
import wage from "./assets/Wage.png";
import mind from "./assets/Mind.png";
import children from "./assets/Children.png";
import foodBank from "./assets/FoodBank.png";
import heart from "./assets/HeartFoundation.png";

function SocialValues() {
  const [socialLoaded, setSocialLoaded] = useState(false);
  const [sustainabilityLoaded, setSustainabilityLoaded] = useState(false);
  const [forestLoaded, setForestLoaded] = useState(false);
  const [wageLoaded, setWageLoaded] = useState(false);
  const [imagesLoaded, setImagesLoaded] = useState({
    mind: false,
    children: false,
    foodBank: false,
    heart: false,
  });

  // Handle charitable partner images load
  const handlePartnerImageLoad = (key) => {
    setImagesLoaded((prev) => ({ ...prev, [key]: true }));
  };

  // Charitable partners data
  const charitablePartners = [
    { id: 1, name: "Mind", image: mind, alt: "Mind Charity", key: "mind" },
    {
      id: 2,
      name: "Food Bank",
      image: foodBank,
      alt: "Food Bank Charity",
      key: "foodBank",
    },
    {
      id: 3,
      name: "Heart Foundation",
      image: heart,
      alt: "Heart Foundation",
      key: "heart",
    },
    {
      id: 4,
      name: "Children's Charity",
      image: children,
      alt: "Children's Charity",
      key: "children",
    },
  ];

  return (
    <main className="bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-80 md:h-96 lg:h-[450px] overflow-hidden">
        {/* Skeleton Loader */}
        {!socialLoaded && (
          <div className="absolute inset-0 w-full h-full animate-pulse bg-gray-300"></div>
        )}

        {/* Hero Image */}
        <img
          src={social}
          alt="Social Values"
          className={`w-full h-full object-cover transform scale-105 animate-slow-zoom transition-opacity duration-500 ${
            socialLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setSocialLoaded(true)}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/50 to-black/60"></div>

        {/* Hero Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-center animate-fade-in-up">
            {/* Badge */}
            <div className="mb-4 inline-block">
              <span className="bg-blue-500/20 backdrop-blur-sm text-blue-300 text-sm md:text-base font-semibold px-4 py-1 rounded-full border border-blue-400/30 animate-pulse">
                Making a Difference
              </span>
            </div>

            {/* Title */}
            <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-4 px-4 drop-shadow-2xl">
              Social Values
            </h1>

            {/* Decorative Elements */}
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-16 h-0.5 bg-gradient-to-r from-transparent to-blue-500"></div>
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <div className="w-16 h-0.5 bg-gradient-to-l from-transparent to-blue-500"></div>
            </div>

            {/* Subtitle */}
            <p className="text-gray-200 text-base md:text-lg max-w-2xl mx-auto px-4">
              Committed to ethical and socially responsible practices
            </p>
          </div>
        </div>
      </div>

      {/* Introduction Section */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-4xl text-center reveal">
          <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm md:text-base">
            Our Commitment
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Our Social Values
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed text-justify">
            At Marvellous Security Services Limited, our commitment extends
            beyond providing exceptional security solutions; it encompasses
            fostering positive social impact and contributing to the well-being
            of the communities we serve. Our social values are at the core of
            everything we do, reflecting our dedication to creating a safer,
            stronger, and more united community. We are committed to operating
            in an ethical and socially responsible manner.
          </p>
        </div>
      </section>

      {/* Sustainability Policy Section */}
      <section className="py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="reveal">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Sustainability Policy
              </h2>
              <div className="w-16 h-1 bg-blue-600 mb-6 rounded-full"></div>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed text-justify">
                Effective management of safety, health, environment, quality,
                energy, carbon reduction and responsible supplier sourcing is of
                key importance to the sustained success of Marvellous Security
                Services Limited (MSSL). We have a single Sustainability Policy
                which is regularly reviewed and communicated to management,
                colleagues, contractors, key stakeholders, and the supply chain
                of MSSL to inform and promote the wider adoption of responsible
                practices. MSSL comply with all applicable legal and regulatory
                requirements. Cooperation and acceptance in the effective
                implementation of the policy is a condition of employment,
                partnership, and supply. Concern for the environment lies at the
                core of our company's ethos. We recognise our role in promoting
                a broader sustainability agenda in the security sector and
                empowering our customers to incorporate sustainable approaches
                into their processes.
              </p>
            </div>

            {/* Image */}
            <div className="reveal" style={{ transitionDelay: "200ms" }}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-500 hover:scale-105">
                {!sustainabilityLoaded && (
                  <div className="w-full h-96 animate-pulse bg-gray-300"></div>
                )}
                <img
                  src={sustainability}
                  alt="Sustainability"
                  className={`w-full h-auto object-cover transition-opacity duration-500 ${
                    sustainabilityLoaded ? "opacity-100" : "opacity-0"
                  }`}
                  onLoad={() => setSustainabilityLoaded(true)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journey to Net Zero Section */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="reveal order-2 md:order-1">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-500 hover:scale-105">
                {!forestLoaded && (
                  <div className="w-full h-96 animate-pulse bg-gray-300"></div>
                )}
                <img
                  src={forest}
                  alt="Forest"
                  className={`w-full h-auto object-cover transition-opacity duration-500 ${
                    forestLoaded ? "opacity-100" : "opacity-0"
                  }`}
                  onLoad={() => setForestLoaded(true)}
                />
              </div>
            </div>

            {/* Text Content */}
            <div
              className="reveal order-1 md:order-2"
              style={{ transitionDelay: "200ms" }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Our Journey to Net Zero
              </h2>
              <div className="w-16 h-1 bg-blue-600 mb-6 rounded-full"></div>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed text-justify">
                At a macro level MSSL accept the challenge to be Net Zero carbon
                neutral by 2050 and are confident they will halve their carbon
                footprint by 2030. The action plan is at its early stage so
                actual measurements using the proposed Government formula to
                calculate those numbers has not yet been adopted. The focus is
                on those areas we have already identified and in the process of
                implementing which are: Using video conferencing in lieu of
                physical meetings. Using methods to make company travel journeys
                as efficient as possible. Introducing hybrid / electric vehicles
                into the company fleet. Recycling 95% of our Head Office waste.
                Incorporating biodegradable plastics across our supply chain to
                minimise waste sent to landfill. Upgrading to energy efficient
                equipment and lighting across our office buildings to reduce
                electricity consumption by 14%.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Real Living Wage Section - SHADOW REMOVED FROM WAGE IMAGE */}
      <section className="py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="reveal">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Real Living Wage
              </h2>
              <div className="w-16 h-1 bg-blue-600 mb-6 rounded-full"></div>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed text-justify">
                We are proud supporters of the Living Wage Foundation. As
                experts in understanding the challenges faced by those with low
                to middle incomes, we recognize the significant impact that the
                living wage can have on people's lives. We are delighted that
                the Foundation is actively promoting best practices and
                providing guidance and support to employers who choose to
                implement a living wage. We hope that this initiative will lead
                to increased adoption across various industries. We are proud
                supporters of the Living Wage Foundation. As experts on the
                challenges faced by those in work and on low to middle incomes,
                we're aware of the difference the living wage can make to
                people's lives. We're delighted that the Foundation will spread
                best practice and provide advice and support to those employers
                who do choose to implement a living wage, and we hope it take up
                spreads as a result.
              </p>
            </div>

            {/* Image - NO SHADOW, NO HOVER EFFECT */}
            <div className="reveal" style={{ transitionDelay: "200ms" }}>
              <div className="relative">
                {!wageLoaded && (
                  <div className="w-full h-96 animate-pulse bg-gray-300 rounded-2xl"></div>
                )}
                <img
                  src={wage}
                  alt="Living Wage"
                  className={`w-full h-auto rounded-2xl transition-opacity duration-500 ${
                    wageLoaded ? "opacity-100" : "opacity-0"
                  }`}
                  onLoad={() => setWageLoaded(true)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Charitable Partners Section - No animations on images */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12 reveal">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Charitable Partners
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full"></div>
            <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto text-justify">
              At Marvellous Security Services, we believe in giving back to the
              community and supporting initiatives that create positive change.
              We are proud to partner with the following charitable
              organizations, each dedicated to improving lives and fostering a
              better society.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {charitablePartners.map((partner) => (
              <div key={partner.id} className="text-center reveal">
                <div className="bg-gray-50 rounded-2xl p-6 shadow-md transition-all duration-300 hover:shadow-lg">
                  {!imagesLoaded[partner.key] && (
                    <div className="w-full h-32 animate-pulse bg-gray-200 rounded-lg"></div>
                  )}
                  <img
                    src={partner.image}
                    alt={partner.alt}
                    className={`w-full h-32 object-contain transition-opacity duration-500 ${
                      imagesLoaded[partner.key] ? "opacity-100" : "opacity-0"
                    }`}
                    onLoad={() => handlePartnerImageLoad(partner.key)}
                  />
                  {/* Removed the text heading below the logo */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default SocialValues;
