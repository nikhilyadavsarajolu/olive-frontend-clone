import React from "react";

const Features = () => {
  return (
    <div className="py-40 px-6 bg-[#eef3ef] text-center">

      {/* Heading */}
      <h2 className="text-[42px] md:text-[60px] font-semibold text-[#1f3d2b] leading-tight">
        How the Olive Food
        <br />
        Scanner App Works
      </h2>

      {/* Cards */}
      <div className="mt-24 grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">

        {/* CARD 1 */}
        <div className="bg-white rounded-[32px] p-8 text-left shadow-[0_20px_60px_rgba(0,0,0,0.08)] hover:shadow-[0_25px_70px_rgba(0,0,0,0.12)] transition">

          <h3 className="font-semibold text-lg mb-6 text-[#1f3d2b]">
            Scan & Detect
          </h3>

          <div className="relative flex justify-center items-center h-48 mb-6">

            {/* Glow */}
            <div className="absolute w-44 h-44 bg-green-200 rounded-full blur-3xl opacity-40"></div>

            {/* Main */}
            <img
              src="https://picsum.photos/100?1"
              className="h-28 z-10"
              alt=""
            />
          </div>

          <p className="text-gray-600 text-sm leading-relaxed">
            Scan barcodes to instantly detect ingredients and identify harmful substances.
          </p>
        </div>

        {/* CARD 2 */}
        <div className="bg-white rounded-[32px] p-8 text-left shadow-[0_20px_60px_rgba(0,0,0,0.08)] hover:shadow-[0_25px_70px_rgba(0,0,0,0.12)] transition">

          <h3 className="font-semibold text-lg mb-6 text-[#1f3d2b]">
            Data Analysis & Validation
          </h3>

          <div className="relative flex justify-center items-center h-48 mb-6">

            <img
              src="https://picsum.photos/80?2"
              className="h-20 opacity-30 blur-md absolute left-0"
              alt=""
            />

            <img
              src="https://picsum.photos/100?3"
              className="h-28 z-10"
              alt=""
            />

            <img
              src="https://picsum.photos/80?4"
              className="h-20 opacity-30 blur-md absolute right-0"
              alt=""
            />
          </div>

          {/* Badge */}
          <div className="flex justify-center mb-4">
            <span className="bg-green-100 text-green-800 px-4 py-1 rounded-full text-xs font-medium">
              Safe to consume
            </span>
          </div>

          <p className="text-gray-600 text-sm leading-relaxed">
            Our system compares ingredients with a trusted database to validate safety.
          </p>
        </div>

        {/* CARD 3 */}
        <div className="bg-white rounded-[32px] p-8 text-left shadow-[0_20px_60px_rgba(0,0,0,0.08)] hover:shadow-[0_25px_70px_rgba(0,0,0,0.12)] transition">

          <h3 className="font-semibold text-lg mb-6 text-[#1f3d2b]">
            Insights & Recommendations
          </h3>

          <div className="relative flex justify-center items-center h-48 mb-6">

            <div className="absolute rotate-[-12deg] bg-white p-3 rounded-xl shadow-md left-6">
              <img src="https://picsum.photos/80?5" className="h-20" alt="" />
            </div>

            <div className="bg-white p-3 rounded-xl shadow-lg z-10">
              <img src="https://picsum.photos/100?6" className="h-24" alt="" />
            </div>

            <div className="absolute rotate-[12deg] bg-white p-3 rounded-xl shadow-md right-6">
              <img src="https://picsum.photos/80?7" className="h-20" alt="" />
            </div>

          </div>

          <p className="text-gray-600 text-sm leading-relaxed">
            Get personalized insights and healthier recommendations instantly.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Features;