import { useState, useEffect, useRef } from "react";
import { useAppContext } from "../Context/AppContext";
import { Link, useLocation } from "react-router-dom";
import { ServicesList } from "./ServicesList";

function Header() {
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const { isMenuOpen, setMenuOpen, logo, logoImageLoaded, setImageLoaded } =
    useAppContext();
  const location = useLocation();
  const navRef = useRef(null);

  // Close dropdowns on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsAboutDropdownOpen(false);
        setIsServicesDropdownOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsAboutDropdownOpen(false);
        setIsServicesDropdownOpen(false);
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [setMenuOpen]);

  const getPath = (itemName) => {
    switch (itemName) {
      case "Social Values":
        return "/social-values";
      case "Services":
        return "/services";
      case "Coverage":
        return "/coverage";
      case "Contact Us":
        return "/contact-us";
      default:
        return "/";
    }
  };

  // Function to check if a link is active
  const isActive = (path) => {
    if (path === "/" || path === "/home") {
      return location.pathname === "/" || location.pathname === "/home";
    }
    return location.pathname === path;
  };

  // Function to check if About Us dropdown is active
  const isAboutActive = () => {
    return (
      location.pathname === "/about-us" ||
      location.pathname === "/accreditation-and-membership"
    );
  };

  // Function to check if Services dropdown is active
  const isServicesActive = () => {
    return (
      location.pathname === "/services" ||
      ServicesList.some((service) => service.path === location.pathname)
    );
  };

  // Function to toggle menu
  const toggleMenu = () => {
    setMenuOpen(!isMenuOpen);
  };

  // Function to close menu and dropdowns
  const closeMenu = () => {
    setMenuOpen(false);
    setIsAboutDropdownOpen(false);
    setIsServicesDropdownOpen(false);
  };

  // Function to toggle About Us dropdown on click
  const toggleAboutDropdown = () => {
    setIsAboutDropdownOpen(!isAboutDropdownOpen);
    setIsServicesDropdownOpen(false);
  };

  // Function to toggle Services dropdown on click
  const toggleServicesDropdown = () => {
    setIsServicesDropdownOpen(!isServicesDropdownOpen);
    setIsAboutDropdownOpen(false);
  };

  // Function to close About Us dropdown
  const closeAboutDropdown = () => {
    setIsAboutDropdownOpen(false);
  };

  // Function to close Services dropdown
  const closeServicesDropdown = () => {
    setIsServicesDropdownOpen(false);
  };

  return (
    <>
      <header className="w-full bg-gray-900/90 backdrop-blur-sm py-4 relative z-10">
        <div className="container mx-auto px-4 md:px-8">
          {/* ✅ UPDATED MOBILE VIEW ONLY */}
          <div className="flex flex-row justify-between items-center gap-2 md:hidden">
            {/* Logo - Now on the LEFT side */}
            <Link
              to="/"
              className="flex items-center gap-3"
              onClick={closeMenu}
            >
              {!logoImageLoaded && (
                <div className="w-12 h-12 rounded-full animate-pulse bg-gray-600"></div>
              )}
              <img
                src={logo}
                alt="Wego Pro Logo"
                className={`w-12 h-12 object-cover rounded-full shadow-lg transform transition-transform hover:scale-105 ring-2 ring-blue-400/50 transition-opacity duration-500 ${
                  logoImageLoaded ? "opacity-100" : "opacity-0"
                }`}
                onLoad={() => setImageLoaded("logoImageLoaded")}
              />
              <div>
                <span className="block text-white font-bold text-lg leading-tight">
                  Wego Pro
                  <br />
                  <span className="text-xs font-normal text-blue-300 tracking-wider">
                    LTD
                  </span>
                </span>
              </div>
            </Link>

            {/* Right Side: Contact Icon + Hamburger */}
            <div className="flex items-center gap-4">
              {" "}
              {/* 👈 Changed from gap-2 to gap-4 */}
              {/* ✅ NEW: Mobile Contact Icon (Blue) */}
              <a
                href="tel:+44 7424 370084"
                className="group relative flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full shadow-lg hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105"
              >
                <svg
                  className="w-5 h-5 text-white transition-transform duration-300 group-hover:scale-110"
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
              </a>
              {/* Hamburger Menu Button */}
              <button
                title="menu"
                className="text-white bg-white/10 backdrop-blur-md p-2 rounded-lg hover:bg-white/20 transition-all duration-300"
                onClick={toggleMenu}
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
          </div>

          {/* ============================================ */}
          {/* Desktop View (UNTOUCHED) */}
          {/* ============================================ */}
          <div className="hidden md:flex flex-row items-center justify-between gap-4">
            {/* Logo with Image from Context */}
            <Link
              to="/"
              className="flex items-center gap-3"
              onClick={closeMenu}
            >
              {!logoImageLoaded && (
                <div className="w-12 h-12 rounded-full animate-pulse bg-gray-600"></div>
              )}
              <img
                src={logo}
                alt="Wego Pro Logo"
                className={`w-12 h-12 object-cover rounded-full shadow-lg transform transition-transform hover:scale-105 ring-2 ring-blue-400/50 transition-opacity duration-500 ${
                  logoImageLoaded ? "opacity-100" : "opacity-0"
                }`}
                onLoad={() => setImageLoaded("logoImageLoaded")}
              />
              <div>
                <span className="block text-white font-bold text-lg leading-tight">
                  Wego Pro
                  <br />
                  <span className="text-xs font-normal text-blue-300 tracking-wider">
                    LTD
                  </span>
                </span>
              </div>
            </Link>

            {/* Contact Info Desktop */}
            <div className="flex items-center gap-4">
              {/* Email Card */}
              <a
                href="mailto:info@wegoproltd.co.uk"
                className=" cursor-pointer group relative overflow-hidden bg-white/10 backdrop-blur-md rounded-2xl px-5 py-2.5 border border-white/20 hover:border-blue-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20"
              >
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
                      info@wegoproltd.co.uk
                    </span>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-blue-600/0 to-blue-600/20 group-hover:translate-x-full transition-transform duration-500"></div>
              </a>

              {/* Phone Card */}
              <a
                href="tel:+44 7424 370084"
                className=" cursor-pointer group relative overflow-hidden bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl px-5 py-2.5 shadow-lg hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300"
              >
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
                      24/7 Available
                    </span>
                    <span className="text-white text-base font-bold tracking-wide">
                      +44 7424 370084
                    </span>
                  </div>
                </div>
                <div className="absolute inset-0 rounded-2xl animate-ping-slow opacity-30 bg-blue-400"></div>
              </a>
            </div>
          </div>

          {/* Navigation Section - Mobile Menu */}
          <div
            className={`md:block transition-all duration-300 ease-in-out ${
              isMenuOpen ? "block" : "hidden"
            }`}
          >
            <div className="flex flex-col md:flex-row items-center justify-between mt-4 md:mt-6 pt-4 border-t border-white/10">
              {/* Navigation Links */}
              <nav
                ref={navRef}
                className="flex flex-col md:flex-row items-center gap-2 md:gap-1 w-full md:w-auto"
              >
                <Link
                  to="/"
                  className={`relative group px-4 py-2 font-medium transition-all duration-300 rounded-lg w-full md:w-auto text-center cursor-pointer ${
                    isActive("/home")
                      ? "text-white bg-white/10"
                      : "text-gray-300 hover:text-white hover:bg-white/10"
                  }`}
                  onClick={closeMenu}
                >
                  <span className="relative z-10">Home</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-blue-600/0 to-blue-600/0 group-hover:from-blue-600/20 group-hover:via-blue-500/20 group-hover:to-blue-600/20 rounded-lg transition-all duration-500"></div>
                  <span className="absolute inset-0 opacity-0 group-hover:opacity-100 blur-md bg-blue-500/20 rounded-lg transition-opacity duration-300"></span>
                </Link>

                {/* About Us with Click Dropdown */}
                <div className="relative w-full md:w-auto">
                  <button
                    onClick={toggleAboutDropdown}
                    className={`relative group px-4 py-2 font-medium transition-all duration-300 rounded-lg hover:bg-white/10 inline-flex items-center justify-center gap-1 w-full md:w-auto cursor-pointer ${
                      isAboutActive()
                        ? "text-white bg-white/10"
                        : "text-gray-300 hover:text-white"
                    }`}
                  >
                    <span className="relative z-10">About Us</span>
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isAboutDropdownOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-blue-600/0 to-blue-600/0 group-hover:from-blue-600/20 group-hover:via-blue-500/20 group-hover:to-blue-600/20 rounded-lg transition-all duration-500"></div>
                    <span className="absolute inset-0 opacity-0 group-hover:opacity-100 blur-md bg-blue-500/20 rounded-lg transition-opacity duration-300"></span>
                  </button>

                  {/* About Dropdown Menu */}
                  {isAboutDropdownOpen && (
                    <div className="md:absolute top-full left-0 mt-2 w-full md:w-64 bg-gray-900/95 backdrop-blur-md rounded-xl shadow-2xl border border-white/10 overflow-hidden z-50">
                      <Link
                        to="/about-us"
                        className={`flex items-center gap-3 px-4 py-3 transition-all duration-200 group cursor-pointer ${
                          isActive("/about-us")
                            ? "text-white bg-white/15"
                            : "text-gray-300 hover:text-white hover:bg-white/10"
                        }`}
                        onClick={() => {
                          closeMenu();
                          closeAboutDropdown();
                        }}
                      >
                        <div className="w-8 h-8 bg-blue-600/20 rounded-lg flex items-center justify-center group-hover:bg-blue-600/40 transition-colors duration-200">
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
                              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                        </div>
                        <div>
                          <p className="font-semibold">About</p>
                          <p className="text-xs text-gray-400">
                            Learn more about our company
                          </p>
                        </div>
                      </Link>

                      <div className="h-px bg-white/10 mx-4"></div>

                      <Link
                        to="/accreditation-and-membership"
                        className={`flex items-center gap-3 px-4 py-3 transition-all duration-200 group cursor-pointer ${
                          isActive("/accreditation-and-membership")
                            ? "text-white bg-white/15"
                            : "text-gray-300 hover:text-white hover:bg-white/10"
                        }`}
                        onClick={() => {
                          closeMenu();
                          closeAboutDropdown();
                        }}
                      >
                        <div className="w-8 h-8 bg-green-600/20 rounded-lg flex items-center justify-center group-hover:bg-green-600/40 transition-colors duration-200">
                          <svg
                            className="w-4 h-4 text-green-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                            />
                          </svg>
                        </div>
                        <div>
                          <p className="font-semibold">
                            Accreditation & Membership
                          </p>
                          <p className="text-xs text-gray-400">
                            Our certifications and memberships
                          </p>
                        </div>
                      </Link>
                    </div>
                  )}
                </div>

                {/* Services with Click Dropdown */}
                <div className="relative w-full md:w-auto">
                  <button
                    onClick={toggleServicesDropdown}
                    className={`relative group px-4 py-2 font-medium transition-all duration-300 rounded-lg hover:bg-white/10 inline-flex items-center justify-center gap-1 w-full md:w-auto cursor-pointer ${
                      isServicesActive()
                        ? "text-white bg-white/10"
                        : "text-gray-300 hover:text-white"
                    }`}
                  >
                    <span className="relative z-10">Services</span>
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isServicesDropdownOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-blue-600/0 to-blue-600/0 group-hover:from-blue-600/20 group-hover:via-blue-500/20 group-hover:to-blue-600/20 rounded-lg transition-all duration-500"></div>
                    <span className="absolute inset-0 opacity-0 group-hover:opacity-100 blur-md bg-blue-500/20 rounded-lg transition-opacity duration-300"></span>
                  </button>

                  {/* Services Dropdown Menu */}
                  {isServicesDropdownOpen && (
                    <div className="md:absolute top-full left-0 mt-2 w-full md:w-[500px] lg:w-[600px] bg-gray-900/95 backdrop-blur-md rounded-xl shadow-2xl border border-white/10 overflow-hidden z-50">
                      <div className="p-4">
                        <div className="mb-2 pb-2 border-b border-white/10">
                          <Link
                            to="/services"
                            className={`flex items-center justify-between px-3 py-2 transition-all duration-200 rounded-lg cursor-pointer text-sm font-semibold ${
                              isActive("/services")
                                ? "text-white bg-blue-600/30"
                                : "text-blue-300 hover:text-white hover:bg-white/10"
                            }`}
                            onClick={() => {
                              closeMenu();
                              closeServicesDropdown();
                            }}
                          >
                            <span>View All Services</span>
                            <span aria-hidden="true">→</span>
                          </Link>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {ServicesList.map((service) => (
                            <Link
                              key={service.id}
                              to={service.path}
                              className={`flex items-center gap-3 px-3 py-2 transition-all duration-200 rounded-lg group cursor-pointer ${
                                isActive(service.path)
                                  ? "text-white bg-blue-600/30"
                                  : "text-gray-300 hover:text-white hover:bg-white/10"
                              }`}
                              onClick={() => {
                                closeMenu();
                                closeServicesDropdown();
                              }}
                            >
                              <div
                                className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors duration-200 ${
                                  isActive(service.path)
                                    ? "bg-blue-500"
                                    : "bg-blue-600/20 group-hover:bg-blue-600/40"
                                }`}
                              >
                                <svg
                                  className="w-3 h-3 text-blue-400"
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
                              <span className="text-sm">{service.name}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Other Navigation Links */}
                {["Social Values", "Coverage", "Contact Us"].map((item) => (
                  <Link
                    key={item}
                    to={getPath(item)}
                    className={`relative group px-4 py-2 font-medium transition-all duration-300 rounded-lg w-full md:w-auto text-center cursor-pointer ${
                      isActive(getPath(item))
                        ? "text-white bg-white/10"
                        : "text-gray-300 hover:text-white hover:bg-white/10"
                    }`}
                    onClick={closeMenu}
                  >
                    <span className="relative z-10">{item}</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-blue-600/0 to-blue-600/0 group-hover:from-blue-600/20 group-hover:via-blue-500/20 group-hover:to-blue-600/20 rounded-lg transition-all duration-500"></div>
                    <span className="absolute inset-0 opacity-0 group-hover:opacity-100 blur-md bg-blue-500/20 rounded-lg transition-opacity duration-300"></span>
                  </Link>
                ))}
              </nav>

              {/* Social Links */}
              <div className="flex items-center gap-3 mt-4 md:mt-0 pt-4 md:pt-0 border-t border-white/10 md:border-t-0 w-full md:w-auto justify-center">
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
                    className={`group relative w-9 h-9 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center ${social.color} transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/30 border border-white/20 cursor-pointer`}
                  >
                    <svg
                      className="w-4 h-4 text-white transition-transform duration-300 group-hover:scale-110"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d={social.icon} />
                    </svg>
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
    </>
  );
}

export default Header;
