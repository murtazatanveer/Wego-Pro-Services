// src/Hooks/useScrollReveal.js
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const useScrollReveal = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");
    if (reveals.length === 0) return undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      reveals.forEach((el) => el.classList.add("active"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    reveals.forEach((reveal) => {
      if (!reveal.classList.contains("active")) {
        observer.observe(reveal);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [pathname]);
};

export default useScrollReveal;
