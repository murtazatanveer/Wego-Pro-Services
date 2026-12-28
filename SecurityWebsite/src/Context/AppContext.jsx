/* eslint-disable react-refresh/only-export-components */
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

  // Track scrolled state without triggering re-renders on every pixel
  useEffect(() => {
    const handleScroll = () => {
      const nextScrolled = window.scrollY > 50;
      setState((prev) =>
        prev.scrolled === nextScrolled
          ? prev
          : { ...prev, scrolled: nextScrolled },
      );
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Preload images and track loading state (including fallback on error)
  useEffect(() => {
    const assetsToPreload = [
      [homePageImg, "heroImageLoaded"],
      [logo, "logoImageLoaded"],
      [construction, "constructionLoaded"],
      [event, "eventLoaded"],
      [cctv, "cctvLoaded"],
      [guard, "guardLoaded"],
    ];

    assetsToPreload.forEach(([src, key]) => {
      const img = new Image();
      img.onload = () => setImageLoaded(key);
      img.onerror = () => setImageLoaded(key);
      img.src = src;
    });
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
