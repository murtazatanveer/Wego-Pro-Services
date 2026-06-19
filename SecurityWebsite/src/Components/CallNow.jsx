function CallNow() {
  return (
    <>
      {/* CTA Button - Larger on mobile, properly spaced */}
      <a
        href="tel:+44 7424 370084"
        className=" cursor-pointer bg-blue-600 hover:bg-transparent hover:border-2 hover:border-white text-white font-semibold py-2.5 sm:py-3 px-6 sm:px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg text-sm sm:text-base"
      >
        CALL NOW
      </a>
    </>
  );
}
export default CallNow;
