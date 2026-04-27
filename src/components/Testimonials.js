const Testimonials = () => {
  return (
    <div className="py-40 px-6 bg-[#eef3ef] text-center">

      {/* Heading */}
      <h2 className="text-[42px] md:text-[60px] font-semibold text-[#1f3d2b] mb-20">
        What Our Users Say
      </h2>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

        {/* CARD 1 */}
        <div className="bg-white p-8 rounded-[30px] shadow-[0_20px_60px_rgba(0,0,0,0.08)] text-left">

          <p className="text-gray-600 leading-relaxed mb-6">
            “Olive helped me avoid harmful ingredients instantly.
            I feel much more confident while shopping now.”
          </p>

          <div className="flex items-center gap-3">
            <img
              src="https://i.pravatar.cc/40?img=1"
              className="w-10 h-10 rounded-full"
              alt=""
            />
            <div>
              <p className="font-semibold text-[#1f3d2b]">Sarah</p>
              <p className="text-xs text-gray-500">Health Enthusiast</p>
            </div>
          </div>

        </div>

        {/* CARD 2 */}
        <div className="bg-white p-8 rounded-[30px] shadow-[0_20px_60px_rgba(0,0,0,0.08)] text-left">

          <p className="text-gray-600 leading-relaxed mb-6">
            “The best grocery app I’ve ever used. It’s simple,
            fast, and incredibly helpful for daily use.”
          </p>

          <div className="flex items-center gap-3">
            <img
              src="https://i.pravatar.cc/40?img=2"
              className="w-10 h-10 rounded-full"
              alt=""
            />
            <div>
              <p className="font-semibold text-[#1f3d2b]">John</p>
              <p className="text-xs text-gray-500">Fitness Coach</p>
            </div>
          </div>

        </div>

        {/* CARD 3 */}
        <div className="bg-white p-8 rounded-[30px] shadow-[0_20px_60px_rgba(0,0,0,0.08)] text-left">

          <p className="text-gray-600 leading-relaxed mb-6">
            “Perfect for families who care about health.
            It makes choosing safe food so much easier.”
          </p>

          <div className="flex items-center gap-3">
            <img
              src="https://i.pravatar.cc/40?img=3"
              className="w-10 h-10 rounded-full"
              alt=""
            />
            <div>
              <p className="font-semibold text-[#1f3d2b]">Emma</p>
              <p className="text-xs text-gray-500">Mother of 2</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Testimonials;