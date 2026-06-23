import { useState } from "react";
import event from "./assets/Event.png";
import event2 from "./assets/EventBelow.png";
import ServicesContact from "../../Components/ServicesContact";
import WhyChooseService from "../../Components/WhyChooseService";
import ServicesPageBanner from "../../Components/ServicesPageBanner";
import ServicesOverview from "../../Components/ServicesOverview";
import ServicesGetInTouch from "../../Components/ServicesGetInTouch";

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

  const pageDes = `At Wego Pro Ltd, we understand that hosting a successful event
              requires more than careful planning it demands reliable and
              effective security measures. Our Event Security services are
              designed to ensure the safety of guests, staff, and venues while
              supporting a smooth and well managed event experience.`;

  const overview = [
    `Wego Pro Ltd specialises in delivering professional security
                  solutions for a wide range of events across the United
                  Kingdom. Our experienced event security teams are trained to
                  manage different types of gatherings including corporate
                  events, private functions, weddings, concerts, exhibitions,
                  and large scale public events, ensuring a safe and well
                  controlled environment at all times.`,
    `From initial planning through to event execution, Wego Pro
                  Event Security Services provides tailored security packages
                  designed to meet your exact requirements. We focus on
                  effective crowd management, access control, and guest safety,
                  delivering reliable event protection that ensures smooth
                  operations and a secure experience for all attendees.`,
  ];

  return (
    <main className="bg-gray-50">
      <ServicesPageBanner
        pageDes={pageDes}
        pageLogo={event}
        logoLoaded={eventLoaded}
        setLogoLoaded={setEventLoaded}
        name={"Event Security"}
        tag={"Professional Event Protection"}
      />

      <ServicesOverview name={"Event Security"} overview={overview} />

      <ServicesGetInTouch
        pageImg={event2}
        pageImgLoaded={event2Loaded}
        setPageImgLoaded={setEvent2Loaded}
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
