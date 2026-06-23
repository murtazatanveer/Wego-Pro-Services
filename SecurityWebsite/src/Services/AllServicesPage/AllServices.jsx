import { useState } from "react";
import { Link } from "react-router-dom";
import ServicesContact from "../../Components/ServicesContact";
import logo from "./assets/Logo.png";

import { ServicesList } from "../../Components/ServicesList";
import ServicesPageBanner from "../../Components/ServicesPageBanner";

function AllServices() {
  const [logoLoaded, setLogoLoaded] = useState(false);
  const [imagesLoaded, setImagesLoaded] = useState({});
  const [tiltValues, setTiltValues] = useState({});

  // Track image loading
  const handleImageLoad = (imageName) => {
    setImagesLoaded((prev) => ({ ...prev, [imageName]: true }));
  };

  // --- 3D TILT LOGIC ---
  const handleMouseMove = (e, id) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();

    // Calculate mouse position relative to the center of the card
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    // Convert to degrees (Maximum tilt is 8 degrees for subtle, professional feel)
    const rotateX = -(y / rect.height) * 8;
    const rotateY = (x / rect.width) * 8;

    setTiltValues((prev) => ({
      ...prev,
      [id]: { rotateX, rotateY },
    }));
  };

  const handleMouseLeave = (id) => {
    setTiltValues((prev) => ({
      ...prev,
      [id]: { rotateX: 0, rotateY: 0 },
    }));
  };

  return (
    <main className="bg-gray-50">
      <ServicesPageBanner
        pageDes={
          "We provide professional security services tailored to meet the needs of clients across various sectors."
        }
        pageLogo={logo}
        logoLoaded={logoLoaded}
        setLogoLoaded={setLogoLoaded}
        tag={"Professional Security Services"}
        name={"Our Services"}
      />

      {/* Services Grid Section */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              What We Offer
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Complete Range of Professional Security Services.
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {ServicesList.map((service, index) => {
              const tilt = tiltValues[service.id] || { rotateX: 0, rotateY: 0 };

              return (
                <div
                  key={service.id}
                  className={`group bg-gray-50 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 reveal`}
                  style={{
                    transitionDelay: `${(index % 12) * 50}ms`,
                    transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale3d(1, 1, 1)`,
                    transformStyle: "preserve-3d",
                  }}
                  onMouseMove={(e) => handleMouseMove(e, service.id)}
                  onMouseLeave={() => handleMouseLeave(service.id)}
                >
                  {/* Image Container */}
                  <div
                    className="relative aspect-[4/3] overflow-hidden bg-gray-200"
                    style={{ transform: "translateZ(20px)" }} // Pop out the image in 3D space
                  >
                    {!imagesLoaded[service.imageKey] && (
                      <div className="absolute inset-0 w-full h-full aspect-[4/3] animate-pulse bg-gray-300"></div>
                    )}
                    <img
                      src={service.image}
                      alt={service.name}
                      className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${
                        imagesLoaded[service.imageKey]
                          ? "opacity-100"
                          : "opacity-0"
                      }`}
                      onLoad={() => handleImageLoad(service.imageKey)}
                    />
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>

                  {/* Content */}
                  <div
                    className="p-5 text-center relative z-10"
                    style={{ transform: "translateZ(30px)" }} // Pop out the text in 3D space
                  >
                    <h3 className="text-lg font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                      {service.name}
                    </h3>
                    <Link
                      to={service.path}
                      className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md group/btn"
                    >
                      <span>View Service</span>
                      <svg
                        className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Contact Component */}
      <ServicesContact
        heading={"Protecting People, Property, and Peace of Mind"}
        subHeading={
          "Let us design a security plan tailored to your organization."
        }
      />
    </main>
  );
}

export default AllServices;
