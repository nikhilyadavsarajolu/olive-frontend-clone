import { Apple } from "lucide-react";

const Hero = () => {
  return (
    <div className="text-center pt-28 pb-20 px-6">

      {/* Tagline */}
      <p className="text-gray-500 text-sm mb-5 tracking-wide">
        Trusted by thousands of healthy families
      </p>

      {/* Heading */}
      <h1 className="text-[44px] md:text-[64px] font-semibold text-[#1f3d2b] leading-[1.1]">
        The Safest Way <br /> to Shop for Groceries
      </h1>

      {/* Description */}
      <p className="mt-6 text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
        Use the Olive Food Scanner App to instantly eliminate harmful
        ingredients and get expert-backed insights for healthier choices.
      </p>

      {/* CTA */}
      <button className="mt-10 bg-[#1f3d2b] text-white px-8 py-3 rounded-full text-sm font-medium shadow-md hover:shadow-lg transition flex items-center gap-2 justify-center mx-auto">
  
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-4 h-4"
  >
    <path d="M16.365 1.43c0 1.14-.41 2.22-1.23 3.03-.87.87-2.03 1.36-3.24 1.26-.13-1.12.4-2.31 1.2-3.12.82-.85 2.16-1.46 3.27-1.17zM21.54 17.02c-.6 1.36-.88 1.97-1.65 3.15-1.08 1.66-2.6 3.74-4.49 3.76-1.67.02-2.1-1.1-4.36-1.09-2.26.01-2.74 1.11-4.41 1.1-1.89-.02-3.33-1.9-4.41-3.56C.6 18.32-.5 14.78 1.2 12.05c1.2-1.92 3.08-3.04 4.84-3.04 1.8 0 2.93 1.12 4.41 1.12 1.45 0 2.34-1.12 4.41-1.12 1.56 0 3.22.85 4.42 2.32-3.89 2.13-3.26 7.66 2.26 8.69z"/>
  </svg>

  Download for iOS
</button>

    </div>
  );
};

export default Hero;