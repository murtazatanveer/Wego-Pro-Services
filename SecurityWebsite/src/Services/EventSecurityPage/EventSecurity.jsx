import { useState } from "react";
import ContactForm from "../../Components/ContactForm";
import ServicesSidebar from "../../Components/ServicesSidebar";
import event from "./assets/Event.png";
import event2 from "./assets/EventBelow.png";
import ServicesContact from "../../Components/ServicesContact";
import CallNow from "../../Components/CallNow";
import WhyChooseService from "../../Components/WhyChooseService";
import "./event.css";

function EventSecurity() {
  const [eventLoaded, setEventLoaded] = useState(false);
  const [event2Loaded, setEvent2Loaded] = useState(false);

  // Why Choose Us features
  const features = [
    {
      title: "Proactive Risk Management",
      description:
        "Wego Pro Event Security Services adopts a proactive approach to identifying and managing risks before they escalate, ensuring a safe and well controlled environment for all attendees.",
      icon: "⚠️",
    },
    {
      title: "Customized Security Plans",
      description:
        "We design tailored security strategies for each event based on its size nature and requirements, ensuring complete protection and smooth event operations.",
      icon: "📋",
    },
    {
      title: "Expertise in Crowd Management",
      description:
        "Our trained security personnel specialize in crowd control and flow management, ensuring the safety and comfort of guests throughout the event.",
      icon: "👥",
    },
    {
      title: "24 7 Vigilance",
      description:
        "Our event security teams provide continuous monitoring and support throughout the event, ensuring a constant and reliable security presence.",
      icon: "🕐",
    },
    {
      title: "Post Event Security Evaluation",
      description:
        "After each event we review security performance and assess outcomes to continuously improve service quality and operational effectiveness.",
      icon: "📊",
    },
    {
      title: "Trusted by Industry Professionals",
      description:
        "Wego Pro Ltd is trusted by clients across multiple sectors for delivering reliable and professional event security services that ensure safety and peace of mind.",
      icon: "🏆",
    },
  ];

  // Data for the Marquee
  const eventTypes = [
    "Music Festivals",
    "Concerts",
    "Sporting Events",
    "Corporate Events",
    "Weddings",
    "Private Parties",
    "Exhibitions",
    "Trade Shows",
  ];

  return (
    <main className="bg-gray-50">
      {/* Hero Section - Optimized for Mobile */}
      <div className="relative h-[500px] sm:h-[500px] md:h-[550px] lg:h-[600px] overflow-hidden">
        {/* Skeleton Loader */}
        {!eventLoaded && (
          <div className="absolute inset-0 w-full h-full animate-pulse bg-gray-300"></div>
        )}

        {/* Hero Image */}
        <img
          src={event}
          alt="Event Security"
          className={`w-full h-full object-cover transform scale-105 animate-slow-zoom transition-opacity duration-500 ${
            eventLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setEventLoaded(true)}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-black/70"></div>

        {/* Hero Content - Mobile Optimized */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            {/* Badge - Slightly larger on mobile */}
            <div className="mb-3 sm:mb-4 inline-block">
              <span className="bg-blue-500/20 backdrop-blur-sm text-blue-300 text-xs sm:text-sm md:text-base font-semibold px-3 sm:px-4 py-1 rounded-full border border-blue-400/30 animate-pulse">
                Professional Event Protection
              </span>
            </div>

            {/* Title - Larger on mobile with proper spacing */}
            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 drop-shadow-2xl px-2">
              Event Security
            </h1>

            {/* Decorative Elements - Hidden on very small screens, visible on tablet+ */}
            <div className="hidden sm:flex items-center justify-center gap-3 mb-6">
              <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-r from-transparent to-blue-500"></div>
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-l from-transparent to-blue-500"></div>
            </div>

            {/* Description - REMOVED ON MOBILE, visible on tablet+ */}
            <p className="hidden md:block text-gray-200 text-base md:text-lg mb-6 md:mb-8 leading-relaxed max-w-3xl mx-auto">
              At Wego Pro Ltd, we understand that hosting a successful event
              requires more than careful planning it demands reliable and
              effective security measures. Our Event Security services are
              designed to ensure the safety of guests, staff, and venues while
              supporting a smooth and well managed event experience.
            </p>

            <CallNow />
          </div>
        </div>
      </div>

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
                Event Security
              </h2>
              <div className="w-16 h-1 bg-blue-600 mb-5 sm:mb-6 rounded-full"></div>

              <div className="space-y-3 sm:space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed">
                <p>
                  Wego Pro Ltd specialises in delivering professional security
                  solutions for a wide range of events across the United
                  Kingdom. Our experienced event security teams are trained to
                  manage different types of gatherings including corporate
                  events, private functions, weddings, concerts, exhibitions,
                  and large scale public events, ensuring a safe and well
                  controlled environment at all times.
                </p>

                <p>
                  From initial planning through to event execution, Wego Pro
                  Event Security Services provides tailored security packages
                  designed to meet your exact requirements. We focus on
                  effective crowd management, access control, and guest safety,
                  delivering reliable event protection that ensures smooth
                  operations and a secure experience for all attendees.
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

      {/* Get In Touch & Image Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Contact Form Component */}
            <ContactForm />

            {/* Image */}
            <div className="reveal" style={{ transitionDelay: "200ms" }}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-500 hover:scale-105">
                {!event2Loaded && (
                  <div className="w-full h-64 sm:h-80 md:h-96 animate-pulse bg-gray-300"></div>
                )}
                <img
                  src={event2}
                  alt="Event Security"
                  className={`w-full h-auto object-cover transition-opacity duration-500 ${
                    event2Loaded ? "opacity-100" : "opacity-0"
                  }`}
                  onLoad={() => setEvent2Loaded(true)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              Why Choose Us
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Why Choose Wego Pro Event Security
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <WhyChooseService features={features} />
        </div>
      </section>

      {/* Event Types Covered Section - WITH MARQUEE EFFECT */}
      <section className="py-12 sm:py-16 px-4 md:px-8 bg-gray-50 overflow-hidden">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12 reveal">
            <p className="text-blue-600 font-semibold tracking-wide mb-2 text-sm sm:text-base">
              We Cover All Events
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Events We Secure
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          {/* Marquee Wrapper */}
          <div className="relative w-full overflow-hidden">
            <div className="flex gap-4 animate-marquee-horizontal hover:pause">
              {/* First Iteration of Event Types */}
              {eventTypes.map((eventType, index) => (
                <div
                  key={`list1-${index}`}
                  className="flex-shrink-0 bg-white rounded-xl p-4 text-center shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                  style={{ width: "160px" }} // Fixed width for consistency
                >
                  <div className="text-2xl mb-2">
                    {eventType === "Music Festivals" && "🎵"}
                    {eventType === "Concerts" && "🎤"}
                    {eventType === "Sporting Events" && "⚽"}
                    {eventType === "Corporate Events" && "💼"}
                    {eventType === "Weddings" && "💒"}
                    {eventType === "Private Parties" && "🎉"}
                    {eventType === "Exhibitions" && "🖼️"}
                    {eventType === "Trade Shows" && "🏢"}
                  </div>
                  <h3 className="text-gray-800 font-semibold text-sm md:text-base">
                    {eventType}
                  </h3>
                </div>
              ))}

              {/* Second Iteration (Duplicate) - Required for the infinite loop illusion */}
              {eventTypes.map((eventType, index) => (
                <div
                  key={`list2-${index}`}
                  className="flex-shrink-0 bg-white rounded-xl p-4 text-center shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                  style={{ width: "160px" }}
                >
                  <div className="text-2xl mb-2">
                    {eventType === "Music Festivals" && "🎵"}
                    {eventType === "Concerts" && "🎤"}
                    {eventType === "Sporting Events" && "⚽"}
                    {eventType === "Corporate Events" && "💼"}
                    {eventType === "Weddings" && "💒"}
                    {eventType === "Private Parties" && "🎉"}
                    {eventType === "Exhibitions" && "🖼️"}
                    {eventType === "Trade Shows" && "🏢"}
                  </div>
                  <h3 className="text-gray-800 font-semibold text-sm md:text-base">
                    {eventType}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ServicesContact
        heading={"Planning an Event?"}
        subHeading={
          "Let us help you create a safe and secure environment for your guests"
        }
      />
    </main>
  );
}

export default EventSecurity;
