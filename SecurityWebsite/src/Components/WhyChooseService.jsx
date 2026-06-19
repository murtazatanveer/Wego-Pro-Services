function WhyChooseService({ features }) {
  const count = features.length;

  return (
    <div
      className={`grid mx-auto ${
        count === 4
          ? "grid-cols-1 md:grid-cols-2 max-w-5xl gap-x-6 gap-y-12" // ✅ 4 items: 1 col on mobile, 2 cols on tablet+
          : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl gap-6" // 6 items: Standard responsive grid
      }`}
    >
      {features.map((feature, index) => (
        <div
          key={index}
          className="w-full group relative bg-white rounded-2xl p-6 sm:p-8 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] reveal overflow-hidden border border-transparent hover:border-blue-100"
          style={{
            transitionDelay: `${index * 100}ms`,
            animation: "fadeInUp 0.3s ease-out forwards",
          }}
        >
          {/* Hover Glow Effect - Blue top gradient bar */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>

          {/* Background Shine Effect on Hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

          {/* Content */}
          <div className="relative z-10">
            {/* Icon with rounded blue background */}
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors duration-300">
              <span className="text-3xl">{feature.icon}</span>
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-700 transition-colors duration-300">
              {feature.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed">
              {feature.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default WhyChooseService;
