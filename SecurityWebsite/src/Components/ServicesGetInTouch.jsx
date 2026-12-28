import { useState } from "react";
import ContactForm from "./ContactForm";

function ServicesGetInTouch({
  pageImg,
  pageImgLoaded,
  setPageImgLoaded,
  pageDes,
  imageAlt = "Wego Pro Security Services",
}) {
  // Mobile accordion state
  const [isOpen, setIsOpen] = useState(false);

  const toggleDetails = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Get In Touch & Image Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Contact Form Component */}
            <ContactForm />

            {/* Image - With Mobile Accordion */}
            <div className="reveal" style={{ transitionDelay: "200ms" }}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-500 hover:scale-105">
                {!pageImgLoaded && (
                  <div className="w-full h-64 sm:h-80 md:h-96 animate-pulse bg-gray-300"></div>
                )}
                <img
                  src={pageImg}
                  alt={imageAlt}
                  className={`w-full h-auto object-cover transition-opacity duration-500 ${
                    pageImgLoaded ? "opacity-100" : "opacity-0"
                  }`}
                  onLoad={() => setPageImgLoaded(true)}
                />

                {/* ============================================ */}
                {/* MOBILE ACCORDION OVERLAY (Hidden on md+) */}
                {/* ============================================ */}
                <div className="md:hidden">
                  {/* Glass Overlay (Shown when isOpen is true) */}
                  <div
                    className={`absolute inset-0 bg-black/40 backdrop-blur-[2px] transition-all duration-500 flex flex-col justify-center px-6 pt-6 pb-12 ${
                      isOpen ? "opacity-100 visible" : "opacity-0 invisible"
                    }`}
                  >
                    {/* Scrollable Text (Invisible scrollbar) */}
                    <div className="text-white text-sm leading-relaxed text-center overflow-y-auto max-h-[120px] hide-scrollbar">
                      {pageDes}
                    </div>
                  </div>

                  {/* Glass Details Button - Centered at bottom */}
                  <button
                    onClick={toggleDetails}
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 bg-white/30 backdrop-blur-md border border-white/40 rounded-full w-7 h-7 flex items-center justify-center text-white shadow-lg transition-all duration-300 hover:scale-110 active:scale-95"
                  >
                    <svg
                      className={`w-3.5 h-3.5 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ServicesGetInTouch;
