import { useState } from "react";
import contact from "./assets/Contact.png";
import ContactForm from "../Components/ContactForm";

function Contact() {
  const [contactLoaded, setContactLoaded] = useState(false);

  // Contact information cards
  const contactInfo = [
    {
      icon: "📞",
      title: "Phone",
      details: ["0330 056 2268", "07453530324 (24hrs)"],
    },
    {
      icon: "✉️",
      title: "Email",
      details: [
        "info@marvelloussecurityservices.co.uk",
        "sales@marvelloussecurityservices.co.uk",
      ],
    },
    {
      icon: "📍",
      title: "Manchester Office",
      details: [
        "Suite 1 Ashfield House, Cheadle,",
        "Greater Manchester SK8 1BB",
      ],
    },
    {
      icon: "🏢",
      title: "Glasgow Office",
      details: [
        "Office 14, floor 2, Unite 24,",
        "279 Abercromby St, Bridgeton,",
        "Glasgow G40 2DD",
      ],
    },
  ];

  return (
    <main className="bg-gray-50">
      {/* Hero Section - Full Image Display */}
      <div className="relative h-auto md:h-[500px] lg:h-[600px] w-full overflow-hidden">
        {/* Skeleton Loader */}
        {!contactLoaded && (
          <div className="absolute inset-0 w-full h-full animate-pulse bg-gray-300"></div>
        )}

        {/* Hero Image - Full image without cropping */}
        <img
          src={contact}
          alt="Contact Us"
          className={`w-full h-full object-contain md:object-cover transition-opacity duration-500 ${
            contactLoaded ? "opacity-100" : "opacity-0"
          }`}
          style={{ objectPosition: "center" }}
          onLoad={() => setContactLoaded(true)}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/50 to-black/60"></div>

        {/* Hero Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-center animate-fade-in-up">
            {/* Badge */}
            <div className="mb-4 inline-block">
              <span className="bg-blue-500/20 backdrop-blur-sm text-blue-300 text-sm md:text-base font-semibold px-4 py-1 rounded-full border border-blue-400/30 animate-pulse">
                Get in Touch
              </span>
            </div>

            {/* Title */}
            <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-4 px-4 drop-shadow-2xl">
              Contact Us
            </h1>

            {/* Decorative Elements */}
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-16 h-0.5 bg-gradient-to-r from-transparent to-blue-500"></div>
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <div className="w-16 h-0.5 bg-gradient-to-l from-transparent to-blue-500"></div>
            </div>

            {/* Subtitle */}
            <p className="text-gray-200 text-base md:text-lg max-w-2xl mx-auto px-4">
              We're here to help 24/7
            </p>
          </div>
        </div>
      </div>

      {/* Contact Information Cards - Redesigned like Coverage/Membership */}
      <section className="py-16 px-4 md:px-8 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12 reveal">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Contact Information
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((item, index) => (
              <div
                key={index}
                className={`group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden reveal`}
              >
                {/* Animated background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Decorative line */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

                <div className="relative p-6 text-center">
                  {/* Icon - Light Blue */}
                  <div className="text-4xl mb-4 text-blue-400">{item.icon}</div>

                  {/* Title */}
                  <div className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                    {item.title}
                  </div>

                  {/* Details */}
                  <div className="text-sm text-gray-600 space-y-1">
                    {item.details.map((detail, idx) => (
                      <p key={idx}>{detail}</p>
                    ))}
                  </div>

                  {/* Icon indicator */}
                  <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg
                      className="w-5 h-5 mx-auto text-blue-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-4xl text-center reveal">
          <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm md:text-base">
            Contact Us
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Get in Touch with ABC Security
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Thank you for considering Marvellous Security Services Limited as
            your trusted security partner. We are committed to delivering
            top-tier security solutions for your peace of mind. Whether you have
            inquiries, require a customized security plan, or want to discuss
            your specific security needs, our dedicated team is ready to assist
            you.
          </p>
        </div>
      </section>

      {/* Form and Emergency Support Row */}
      <section className="py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Form */}
            <ContactForm />

            {/* Emergency Support Column */}
            <div
              className="reveal space-y-6"
              style={{ transitionDelay: "200ms" }}
            >
              {/* Emergency Contact Card */}
              <a
                href="tel:447424370084"
                className="block bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-6 text-center shadow-lg transform hover:scale-102 transition-all duration-500 hover:shadow-xl cursor-pointer"
              >
                <div className="text-4xl mb-3">🚨</div>
                <h3 className="text-xl font-bold text-white mb-2">
                  24/7 Emergency Support
                </h3>
                <p className="text-red-100 text-sm mb-3">
                  Available around the clock for urgent matters
                </p>
                <div className="text-2xl font-bold text-white">
                  +44 7424 370084
                </div>
                <p className="text-red-100 text-xs mt-2">
                  Immediate response for emergencies
                </p>
              </a>

              {/* Business Hours */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <span>🕐</span> Business Hours
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Monday - Friday:</span>
                    <span className="text-gray-800 font-semibold">
                      9:00 AM - 6:00 PM
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Saturday:</span>
                    <span className="text-gray-800 font-semibold">
                      10:00 AM - 4:00 PM
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sunday:</span>
                    <span className="text-gray-800 font-semibold">Closed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section - After Form and Emergency Support */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 reveal">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
              Our Location
            </h2>
            <div className="w-16 h-0.5 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="reveal">
            <div className="bg-gray-100 rounded-2xl overflow-hidden shadow-lg">
              <div className="h-96 w-full">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d589.5320588487874!2d-4.124999968150148!3d55.87357055228882!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4888421b992c6551%3A0x7c669d8a7f54d4bc!2s22%20Balcurvie%20Rd%2C%20Glasgow%20G34%209QJ%2C%20UK!5e0!3m2!1sen!2s!4v1781450713975!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office Location Map"
                  className="w-full h-full"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
