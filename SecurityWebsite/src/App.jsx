import "./App.css";
import { useState, useEffect, useRef } from "react";
import homePageImg from "./assets/HomePage.png";
import logo from "./assets/Logo.png";
import construction from "./assets/Construction.png";
import event from "./assets/Event.png";
import cctv from "./assets/cctv.png";
import guard from "./assets/SecurityGuard.png";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll animation observer
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Reveal animations on scroll
      const reveals = document.querySelectorAll(".reveal");
      reveals.forEach((element) => {
        const windowHeight = window.innerHeight;
        const revealTop = element.getBoundingClientRect().top;
        const revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
          element.classList.add("active");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-gray-50">
      <main className="overflow-hidden">
        <header
          className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
            scrolled
              ? "bg-gray-900/95 backdrop-blur-md shadow-2xl py-2"
              : "bg-gray-900/90 backdrop-blur-sm py-4"
          }`}
        >
          <div className="container mx-auto px-4 md:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {/* Logo */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center shadow-lg transform transition-transform hover:scale-105 ring-2 ring-blue-400/50">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-6 h-6 text-white"
                  >
                    <path d="M12.516 2.17a.75.75 0 00-1.032 0 11.209 11.209 0 01-7.877 3.08.75.75 0 00-.722.515A12.74 12.74 0 002.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 00.374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 00-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.08z" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-white font-bold text-lg leading-tight">
                    ABC SECURITY
                    <br />
                    <span className="text-xs font-normal text-blue-300 tracking-wider">
                      SERVICES LIMITED
                    </span>
                  </h1>
                </div>
              </div>

              {/* Contact Info Desktop - Redesigned */}
              <div className="hidden lg:flex items-center gap-4">
                {/* Email Card */}
                <div className="group relative overflow-hidden bg-white/10 backdrop-blur-md rounded-2xl px-5 py-2.5 border border-white/20 hover:border-blue-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-md">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] text-blue-300 font-semibold uppercase tracking-wider">
                        Email Us
                      </span>
                      <span className="text-white text-sm font-medium hover:text-blue-300 transition-colors">
                        sales@abcsecurityservices.co.uk
                      </span>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-blue-600/0 to-blue-600/20 group-hover:translate-x-full transition-transform duration-500"></div>
                </div>

                {/* Phone Card */}
                <div className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl px-5 py-2.5 shadow-lg hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] text-blue-200 font-semibold uppercase tracking-wider">
                        24/7 Emergency
                      </span>
                      <span className="text-white text-base font-bold tracking-wide">
                        0330 056 2268
                      </span>
                    </div>
                  </div>
                  {/* Animated pulse effect */}
                  <div className="absolute inset-0 rounded-2xl animate-ping-slow opacity-30 bg-blue-400"></div>
                </div>
              </div>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden text-white bg-white/10 backdrop-blur-md p-2 rounded-lg hover:bg-white/20 transition-all duration-300"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {isMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>

            {/* Navigation Section - Redesigned with Dark Theme */}
            <div
              className={`${isMenuOpen ? "block" : "hidden"} md:block transition-all duration-300`}
            >
              <div className="flex flex-col md:flex-row items-center justify-between mt-4 md:mt-6 pt-4 border-t border-white/10">
                {/* Navigation Links */}
                <nav className="flex flex-col md:flex-row items-center gap-2 md:gap-1">
                  {[
                    "Home",
                    "About Us",
                    "Social Values",
                    "Services",
                    "Coverage",
                    "Contact Us",
                  ].map((item, index) => (
                    <a
                      key={item}
                      href="#"
                      className="relative group px-4 py-2 text-gray-300 hover:text-white font-medium transition-all duration-300 rounded-lg hover:bg-white/10"
                    >
                      <span className="relative z-10">{item}</span>

                      {/* Animated background effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-blue-600/0 to-blue-600/0 group-hover:from-blue-600/20 group-hover:via-blue-500/20 group-hover:to-blue-600/20 rounded-lg transition-all duration-500"></div>

                      {/* Bottom border animation */}
                      <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-blue-600 group-hover:w-full group-hover:left-0 transition-all duration-300"></span>

                      {/* Glow effect on hover */}
                      <span className="absolute inset-0 opacity-0 group-hover:opacity-100 blur-md bg-blue-500/20 rounded-lg transition-opacity duration-300"></span>
                    </a>
                  ))}
                </nav>

                {/* Social Links - Enhanced (Removed 24/7 Live Support) */}
                <div className="flex items-center gap-3 mt-4 md:mt-0">
                  {/* Social Icons with Glass Morphism */}
                  {[
                    {
                      name: "facebook",
                      icon: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
                      color: "hover:bg-blue-600",
                    },
                    {
                      name: "twitter",
                      icon: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
                      color: "hover:bg-sky-500",
                    },
                    {
                      name: "instagram",
                      icon: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
                      color: "hover:bg-pink-600",
                    },
                    {
                      name: "youtube",
                      icon: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
                      color: "hover:bg-red-600",
                    },
                  ].map((social) => (
                    <a
                      key={social.name}
                      href="#"
                      className={`group relative w-9 h-9 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center ${social.color} transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/30 border border-white/20`}
                    >
                      <svg
                        className="w-4 h-4 text-white transition-transform duration-300 group-hover:scale-110"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d={social.icon} />
                      </svg>

                      {/* Tooltip */}
                      <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
                        {social.name.charAt(0).toUpperCase() +
                          social.name.slice(1)}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Section with Parallax Effect - Fixed margin/padding */}
        <div className="relative min-h-screen pt-20 md:pt-24 overflow-hidden">
          <img
            src={homePageImg}
            alt="Security"
            className="absolute inset-0 w-full h-full object-cover transform scale-105 animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70"></div>

          <div className="relative h-full flex items-center justify-center px-4 min-h-screen">
            <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
              <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Your Protection Is Our
                <span className="text-blue-400 block mt-2">Commitment</span>
              </h1>
              <p className="text-gray-200 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
                Security Without Compromise. ABC Security Services, Protecting
                People, Property, and Peace of Mind.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
                  Get Free Consultation
                </button>
                <button className="border-2 border-white hover:bg-white hover:text-gray-900 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300">
                  Contact Us
                </button>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white rounded-full mt-2 animate-scroll-down"></div>
            </div>
          </div>
        </div>

        {/* About Section with Scroll Reveal */}
        <section className="py-20 px-4 md:px-8 bg-white">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 reveal">
                <p className="text-blue-600 font-semibold tracking-wide">
                  ABOUT ABC
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                  We Supply <span className="text-blue-600">Protection</span>
                </h2>
                <p className="text-xl text-gray-600 font-medium">
                  Committed team with rapid response for complete protection
                </p>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    Having successfully attained Approved Contractor status with
                    the Security Industry Authority (SIA) in 2020, ABC Security
                    Services experienced considerable growth, and our services,
                    including security guard services UK, particularly
                    supporting some of the world and UK's largest security
                    providers, became very much sought after.
                  </p>
                  <p>
                    In 2022, a second office in Glasgow was opened in order to
                    deal with the increased demand and also to enhance our
                    operational options nationally, including warehouse security
                    services.
                  </p>
                  <p>
                    Marvellous Security Services Limited are constantly striving
                    to raise standards within the security industry and as a
                    business, delivering corporate security services while
                    always looking at new ways to be innovative and creative to
                    help us remain competitive within a very fast-paced sector.
                  </p>
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
                  Learn More About Us
                </button>
              </div>

              <div className="relative reveal animation-delay-200">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-500 hover:scale-105">
                  <img
                    src={logo}
                    alt="Security Guard"
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>

                {/* Experience Badge */}
                <div className="absolute -top-6 -right-6 bg-gradient-to-br from-yellow-400 to-yellow-600 text-white p-6 rounded-2xl shadow-2xl transform rotate-6 hover:rotate-0 transition-all duration-300">
                  <div className="flex flex-col items-center">
                    <span className="text-4xl md:text-5xl font-bold">25+</span>
                    <span className="text-sm md:text-base font-light mt-1">
                      Years of Experience
                    </span>
                  </div>
                </div>

                {/* Emergency Call Badge */}
                <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-blue-600 to-blue-800 text-white p-5 rounded-2xl shadow-2xl transform -rotate-6 hover:rotate-0 transition-all duration-300">
                  <div className="flex items-center gap-3">
                    <div className="bg-white p-2 rounded-lg">
                      <svg
                        className="w-6 h-6 text-blue-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <div>
                      <span className="text-xs font-medium">
                        Emergency Call 24/7
                      </span>
                      <span className="text-lg md:text-xl font-bold block">
                        0330 056 2268
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 px-4 md:px-8 bg-gray-50">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12 reveal">
              <p className="text-blue-600 font-semibold tracking-wide mb-2">
                THE SERVICES
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                We are fully dedicated to your safety and protection
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Construction Security */}
              <div className="group relative overflow-hidden rounded-2xl shadow-lg reveal animation-delay-100">
                <img
                  src={construction}
                  alt="Construction"
                  className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-0 group-hover:-translate-y-2 transition-transform duration-300">
                  <p className="text-white text-2xl font-bold text-center">
                    Construction Security
                  </p>
                  <p className="text-gray-300 text-center text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    24/7 Site Protection
                  </p>
                </div>
              </div>

              {/* Event Security */}
              <div className="group relative overflow-hidden rounded-2xl shadow-lg reveal animation-delay-200">
                <img
                  src={event}
                  alt="Event"
                  className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-0 group-hover:-translate-y-2 transition-transform duration-300">
                  <p className="text-white text-2xl font-bold text-center">
                    Event Security
                  </p>
                  <p className="text-gray-300 text-center text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Crowd Management
                  </p>
                </div>
              </div>

              {/* CCTV Solar Tower */}
              <div className="group relative overflow-hidden rounded-2xl shadow-lg reveal animation-delay-300">
                <img
                  src={cctv}
                  alt="CCTV"
                  className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-0 group-hover:-translate-y-2 transition-transform duration-300">
                  <p className="text-white text-2xl font-bold text-center">
                    CCTV Solar Tower
                  </p>
                  <p className="text-gray-300 text-center text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Advanced Surveillance
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Security Guard Banner - Redesigned with New Content */}
        <article className="relative py-24 md:py-32 overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={guard}
              alt="Security Guard"
              className="w-full h-full object-cover object-center"
            />
            {/* Dark Gradient Overlay for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/50"></div>
            {/* Subtle pattern overlay */}
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}
            ></div>
          </div>

          <div className="relative container mx-auto px-4 md:px-8">
            <div className="max-w-4xl mx-auto">
              {/* 24/7 Service Badge - Floating Animation */}
              <div className="flex justify-center mb-8 animate-bounce-slow">
                <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white px-6 py-3 rounded-full inline-flex items-center gap-3 shadow-2xl">
                  <svg
                    className="w-6 h-6 animate-pulse"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="font-semibold">On-Call Service 24/7</span>
                  <span className="text-2xl font-bold tracking-wider">|</span>
                  <span className="text-2xl font-bold">0330 056 2268</span>
                </div>
              </div>

              {/* Main Title with Animation */}
              <div className="text-center reveal">
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                  Our protection is always there
                  <span className="text-blue-400 block mt-2">24 hours</span>
                </h2>

                {/* Description Text */}
                <p className="text-gray-200 text-base md:text-lg lg:text-xl max-w-3xl mx-auto mb-8 leading-relaxed">
                  Contact us today to learn more about our services and how we
                  can enhance your security posture. Your safety and peace of
                  mind are our top priorities. Welcome to Marvellous Security
                  Services Limited, where security meets excellence.
                </p>

                {/* CTA Buttons with Hover Effects */}
                <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
                  <button className="group relative bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl overflow-hidden">
                    <span className="relative z-10 flex items-center gap-2">
                      Get Started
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
                          d="M13 7l5 5m0 0l-5 5m5-5H6"
                        />
                      </svg>
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-800 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  </button>

                  <button className="group border-2 border-white hover:bg-white text-white hover:text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
                    Learn More
                  </button>
                </div>

                {/* Trust Indicators */}
                <div className="flex flex-wrap justify-center gap-6 mt-12 pt-8 border-t border-white/20">
                  <div className="flex items-center gap-2 text-gray-300">
                    <svg
                      className="w-5 h-5 text-green-500"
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
                    <span>Fully Licensed</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <svg
                      className="w-5 h-5 text-green-500"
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
                    <span>24/7 Support</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <svg
                      className="w-5 h-5 text-green-500"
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
                    <span>500+ Clients</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <svg
                      className="w-5 h-5 text-green-500"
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
                    <span>SIA Approved</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-300 py-12 px-4 md:px-8">
          <div className="container mx-auto max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Column 1: Logo & About */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-5 h-5 text-white"
                    >
                      <path d="M12.516 2.17a.75.75 0 00-1.032 0 11.209 11.209 0 01-7.877 3.08.75.75 0 00-.722.515A12.74 12.74 0 002.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 00.374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 00-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.08z" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-white font-bold text-lg leading-tight">
                      ABC SECURITY
                      <br />
                      <span className="text-xs font-normal tracking-wider">
                        SERVICES LIMITED
                      </span>
                    </h2>
                  </div>
                </div>
                <p className="text-sm leading-relaxed">
                  ABC Security Services Limited is dedicated to ensuring your
                  safety and security across the United Kingdom and Ireland.
                </p>
                <div className="flex gap-3 pt-2">
                  {["facebook", "twitter", "instagram", "youtube"].map(
                    (social) => (
                      <a
                        key={social}
                        href="#"
                        className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-all duration-300 hover:scale-110"
                      >
                        <svg
                          className="w-4 h-4 text-white"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          {social === "facebook" && (
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                          )}
                          {social === "twitter" && (
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                          )}
                          {social === "instagram" && (
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                          )}
                          {social === "youtube" && (
                            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                          )}
                        </svg>
                      </a>
                    ),
                  )}
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h3 className="text-white font-bold text-lg mb-4">
                  Quick Links
                </h3>
                <ul className="space-y-2 text-sm">
                  {[
                    "Quality Policy Statement",
                    "Health, Safety & Wellbeing Policy",
                    "Social Values",
                    "Carbon Reduction Plan (CRP)",
                    "Corporate Social Responsibility Policy",
                    "Slavery Policy",
                    "Privacy Policy",
                  ].map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="hover:text-blue-400 transition-colors duration-300"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="#"
                      className="text-blue-400 hover:text-blue-300 transition-colors duration-300 font-medium"
                    >
                      Threat Level
                    </a>
                  </li>
                </ul>
              </div>

              {/* Contact Info */}
              <div>
                <h3 className="text-white font-bold text-lg mb-4">
                  Contact Us
                </h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <svg
                      className="w-4 h-4 text-blue-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                    <span>0330 056 2268, 0745533024 (24hrs)</span>
                  </li>
                  <li>
                    <a
                      href="mailto:sales@abcsecurityservices.co.uk"
                      className="hover:text-blue-400 transition-colors"
                    >
                      sales@abcsecurityservices.co.uk
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:info@abcsecurityservices.co.uk"
                      className="hover:text-blue-400 transition-colors"
                    >
                      info@abcsecurityservices.co.uk
                    </a>
                  </li>
                </ul>
              </div>

              {/* Office Locations */}
              <div>
                <h3 className="text-white font-bold text-lg mb-4">
                  Office Locations
                </h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex gap-2">
                    <svg
                      className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <span>
                      Manchester Office: Suite 1 Ashfield House, Cheadle,
                      Greater Manchester SK8 1BB
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
              <p>
                &copy; 2024 ABC Security Services Limited. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
