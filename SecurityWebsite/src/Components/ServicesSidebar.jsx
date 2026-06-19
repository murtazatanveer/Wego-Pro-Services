// src/components/ServicesSidebar.jsx
import { Link, useLocation } from "react-router-dom";
import { ServicesList } from "./ServicesList";

const ServicesSidebar = () => {
  const location = useLocation();

  // Function to check if a service path is active
  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg sticky top-24">
      {/* Header with Icon */}
      <div className="text-center mb-4">
        <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
          <svg
            className="w-7 h-7 text-blue-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
            />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-gray-800">Our Services</h3>
        <div className="w-16 h-1 bg-blue-600 mx-auto mt-2 rounded-full"></div>
      </div>

      {/* 
        Services List - Continuous Wheel Animation 
        1. The container has a fixed height.
        2. We duplicate the list so it looks infinite.
        3. The animation moves the list up continuously.
        4. Hovering pauses the animation so users can click.
      */}
      <div className="relative h-96 overflow-hidden mt-4 group">
        <div className="flex flex-col animate-marquee hover:pause">
          {/* First Iteration of Services */}
          {ServicesList.map((service, index) => (
            <Link
              key={`list1-${index}`}
              to={service.path}
              className={`group/item flex items-center gap-3 p-3 rounded-xl transition-all duration-300 cursor-pointer flex-shrink-0 ${
                isActive(service.path)
                  ? "bg-blue-600 shadow-lg text-white"
                  : "hover:bg-blue-600 hover:shadow-lg"
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors duration-300 flex-shrink-0 ${
                  isActive(service.path)
                    ? "bg-white"
                    : "bg-blue-100 group-hover/item:bg-white"
                }`}
              >
                <svg
                  className={`w-3 h-3 transition-colors duration-300 ${
                    isActive(service.path)
                      ? "text-blue-600"
                      : "text-blue-600 group-hover/item:text-blue-600"
                  }`}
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
              <span
                className={`text-sm font-medium flex-1 transition-colors duration-300 ${
                  isActive(service.path)
                    ? "text-white"
                    : "text-gray-700 group-hover/item:text-white"
                }`}
              >
                {service.name}
              </span>
              <svg
                className={`w-4 h-4 transition-all duration-300 flex-shrink-0 ${
                  isActive(service.path)
                    ? "opacity-100 translate-x-0 text-white"
                    : "opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-0 text-white -translate-x-2"
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          ))}

          {/* 
            Second Iteration (Duplicate) 
            This creates the illusion of an infinite loop
          */}
          {ServicesList.map((service, index) => (
            <Link
              key={`list2-${index}`}
              to={service.path}
              className={`group/item flex items-center gap-3 p-3 rounded-xl transition-all duration-300 cursor-pointer flex-shrink-0 ${
                isActive(service.path)
                  ? "bg-blue-600 shadow-lg text-white"
                  : "hover:bg-blue-600 hover:shadow-lg"
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors duration-300 flex-shrink-0 ${
                  isActive(service.path)
                    ? "bg-white"
                    : "bg-blue-100 group-hover/item:bg-white"
                }`}
              >
                <svg
                  className={`w-3 h-3 transition-colors duration-300 ${
                    isActive(service.path)
                      ? "text-blue-600"
                      : "text-blue-600 group-hover/item:text-blue-600"
                  }`}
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
              <span
                className={`text-sm font-medium flex-1 transition-colors duration-300 ${
                  isActive(service.path)
                    ? "text-white"
                    : "text-gray-700 group-hover/item:text-white"
                }`}
              >
                {service.name}
              </span>
              <svg
                className={`w-4 h-4 transition-all duration-300 flex-shrink-0 ${
                  isActive(service.path)
                    ? "opacity-100 translate-x-0 text-white"
                    : "opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-0 text-white -translate-x-2"
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesSidebar;
