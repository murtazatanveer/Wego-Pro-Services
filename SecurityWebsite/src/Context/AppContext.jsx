import { createContext, useState, useEffect, useContext } from "react";
import homePageImg from "./assets/HomePage.png";
import logo from "./assets/Logo.png";
import construction from "../Services/ConstructionPage/assets/Construction.png";
import event from "../Services/EventSecurityPage/assets/Event.png";
import cctv from "./assets/cctv.png";
import guard from "./assets/SecurityGuard.png";

// Create Context
const AppContext = createContext();

// Custom hook to use context
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
};

// Provider Component
export const AppProvider = ({ children }) => {
  // ALL STATES IN ONE OBJECT
  const [state, setState] = useState({
    // Menu states
    isMenuOpen: false,
    scrolled: false,

    // Image loading states
    heroImageLoaded: false,
    logoImageLoaded: false,
    constructionLoaded: false,
    eventLoaded: false,
    cctvLoaded: false,
    guardLoaded: false,
  });

  // Helper function to update any state
  const updateState = (key, value) => {
    setState((prev) => ({ ...prev, [key]: value }));
  };

  // Helper function to set image loaded
  const setImageLoaded = (imageName) => {
    setState((prev) => ({ ...prev, [imageName]: true }));
  };

  // Toggle menu function
  const toggleMenu = () => {
    setState((prev) => ({ ...prev, isMenuOpen: !prev.isMenuOpen }));
  };

  // Set menu open/close
  const setMenuOpen = (value) => {
    setState((prev) => ({ ...prev, isMenuOpen: value }));
  };

  // Set scrolled state
  const setScrolledState = (value) => {
    setState((prev) => ({ ...prev, scrolled: value }));
  };

  // Scroll animation observer
  useEffect(() => {
    const handleScroll = () => {
      setState((prev) => ({ ...prev, scrolled: window.scrollY > 50 }));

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

  // Preload images and track loading state
  useEffect(() => {
    const heroImg = new Image();
    heroImg.src = homePageImg;
    heroImg.onload = () => setImageLoaded("heroImageLoaded");

    const logoImg = new Image();
    logoImg.src = logo;
    logoImg.onload = () => setImageLoaded("logoImageLoaded");

    const constructionImg = new Image();
    constructionImg.src = construction;
    constructionImg.onload = () => setImageLoaded("constructionLoaded");

    const eventImg = new Image();
    eventImg.src = event;
    eventImg.onload = () => setImageLoaded("eventLoaded");

    const cctvImg = new Image();
    cctvImg.src = cctv;
    cctvImg.onload = () => setImageLoaded("cctvLoaded");

    const guardImg = new Image();
    guardImg.src = guard;
    guardImg.onload = () => setImageLoaded("guardLoaded");
  }, []);

  // Context value - ALL STATES in one object
  const value = {
    // All states
    ...state,
    // All images
    homePageImg,
    logo,
    construction,
    event,
    cctv,
    guard,
    // All helper functions
    updateState,
    setImageLoaded,
    toggleMenu,
    setMenuOpen,
    setScrolledState,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
