const Benefits = () => {
  return (
    <div className="bg-[#1f3d2b] text-white py-32 px-6">

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-16">

        {/* LEFT */}
        <div className="max-w-lg">
          <h2 className="text-[42px] md:text-[52px] font-semibold leading-tight">
            Health Benefits <br /> of Using Olive
          </h2>
        </div>

        {/* RIGHT */}
        <div className="max-w-md">
          <p className="text-green-200 text-lg leading-relaxed mb-8">
            Olive flags harmful ingredients and gives you clear,
            personalized insights so you can confidently make better
            food choices every day.
          </p>

          <button className="bg-white text-[#1f3d2b] px-7 py-3 rounded-full font-medium hover:opacity-90 transition">
            Download for iOS →
          </button>
        </div>

      </div>

    </div>
  );
};

export default Benefits;