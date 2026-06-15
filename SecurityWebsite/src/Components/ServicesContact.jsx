import { useNavigate } from "react-router-dom";
import "./ServicesContact.css";

function ServicesContact({ heading, subHeading }) {
  const navigate = useNavigate();
  return (
    <>
      {/* Call to Action Section - White Background */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="reveal">
            {/* Decorative Line */}
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full"></div>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {heading}
            </h2>
            <p className="text-gray-600 text-lg mb-8">{subHeading}</p>

            {/* Animated Border Button */}
            <div className="relative inline-block group">
              {/* Animated border effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 rounded-lg blur opacity-75 group-hover:opacity-100 animate-border-pulse"></div>

              {/* Button */}
              <button
                onClick={() => {
                  navigate("/contact-us");
                }}
                className="cursor-pointer relative bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 inline-flex items-center gap-2 shadow-lg"
              >
                <span>Contact Us</span>
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ServicesContact;
