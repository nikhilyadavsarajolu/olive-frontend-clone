const HowItWorks = () => {
  return (
    <div className="py-40 px-6 bg-[#eef3ef] text-center">

      {/* Heading */}
      <h2 className="text-[42px] md:text-[60px] font-semibold text-[#1f3d2b] leading-tight">
        How the Olive Food
        <br />
        Scanner App Works
      </h2>

      {/* Cards */}
      <div className="mt-24 grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

        {/* CARD 1 */}
        <div className="bg-white p-8 rounded-[30px] shadow-[0_20px_60px_rgba(0,0,0,0.08)] hover:shadow-[0_25px_70px_rgba(0,0,0,0.12)] transition text-left">

          <div className="mb-6 flex justify-center">
            <div className="w-16 h-16 flex items-center justify-center bg-green-100 rounded-full text-green-700 text-xl">
              🔍
            </div>
          </div>

          <h3 className="font-semibold text-lg text-[#1f3d2b] mb-3 text-center">
            Scan & Detect
          </h3>

          <p className="text-gray-600 text-sm leading-relaxed text-center">
            Scan barcodes to instantly detect ingredients and identify harmful substances.
          </p>
        </div>

        {/* CARD 2 */}
        <div className="bg-white p-8 rounded-[30px] shadow-[0_20px_60px_rgba(0,0,0,0.08)] hover:shadow-[0_25px_70px_rgba(0,0,0,0.12)] transition text-left">

          <div className="mb-6 flex justify-center">
            <div className="w-16 h-16 flex items-center justify-center bg-green-100 rounded-full text-green-700 text-xl">
              📊
            </div>
          </div>

          <h3 className="font-semibold text-lg text-[#1f3d2b] mb-3 text-center">
            Data Analysis
          </h3>

          <p className="text-gray-600 text-sm leading-relaxed text-center">
            Our system validates product safety using trusted food databases.
          </p>
        </div>

        {/* CARD 3 */}
        <div className="bg-white p-8 rounded-[30px] shadow-[0_20px_60px_rgba(0,0,0,0.08)] hover:shadow-[0_25px_70px_rgba(0,0,0,0.12)] transition text-left">

          <div className="mb-6 flex justify-center">
            <div className="w-16 h-16 flex items-center justify-center bg-green-100 rounded-full text-green-700 text-xl">
              💡
            </div>
          </div>

          <h3 className="font-semibold text-lg text-[#1f3d2b] mb-3 text-center">
            Smart Recommendations
          </h3>

          <p className="text-gray-600 text-sm leading-relaxed text-center">
            Get healthier alternatives and personalized food insights instantly.
          </p>
        </div>

      </div>

    </div>
  );
};

export default HowItWorks;