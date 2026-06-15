// src/hooks/useScrollReveal.js
import { useEffect } from "react";

const useScrollReveal = () => {
  useEffect(() => {
    // Get all elements with "reveal" class
    const reveals = document.querySelectorAll(".reveal");

    // Create Intersection Observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // If element is visible on screen
          if (entry.isIntersecting) {
            // Add "active" class to trigger animation
            entry.target.classList.add("active");
            // Stop watching this element (optimization)
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1, // Trigger when 10% of element is visible
        rootMargin: "0px 0px -50px 0px", // Small offset (optional)
      },
    );

    // Start watching all reveal elements
    reveals.forEach((reveal) => {
      observer.observe(reveal);
    });

    // Cleanup when component unmounts
    return () => {
      reveals.forEach((reveal) => {
        observer.unobserve(reveal);
      });
    };
  }, []);
};

export default useScrollReveal;
