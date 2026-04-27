const Pricing = () => {
  return (
    <div className="py-40 px-6 bg-[#eef3ef] text-center">

      {/* Heading */}
      <h2 className="text-[42px] md:text-[60px] font-semibold text-[#1f3d2b] mb-16">
        Simple Pricing
      </h2>

      {/* Cards */}
      <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">

        {/* FREE PLAN */}
        <div className="bg-white p-10 rounded-[30px] shadow-[0_20px_60px_rgba(0,0,0,0.08)] text-left">

          <h3 className="text-xl font-semibold text-[#1f3d2b] mb-2">
            Free
          </h3>

          <p className="text-4xl font-bold text-[#1f3d2b] mb-4">
            $0
          </p>

          <p className="text-gray-500 mb-6">
            Basic features to get started
          </p>

          {/* Features */}
          <ul className="space-y-3 text-sm text-gray-600 mb-8">
            <li>✔ Scan products</li>
            <li>✔ Basic ingredient insights</li>
            <li>✔ Limited recommendations</li>
          </ul>

          <button className="w-full border border-[#1f3d2b] text-[#1f3d2b] py-3 rounded-full font-medium hover:bg-[#1f3d2b] hover:text-white transition">
            Get Started
          </button>

        </div>

        {/* PREMIUM PLAN */}
        <div className="bg-[#1f3d2b] text-white p-10 rounded-[30px] shadow-[0_30px_80px_rgba(0,0,0,0.2)] text-left relative">

          {/* Badge */}
          <span className="absolute top-6 right-6 bg-white text-[#1f3d2b] text-xs px-3 py-1 rounded-full font-medium">
            Popular
          </span>

          <h3 className="text-xl font-semibold mb-2">
            Premium
          </h3>

          <p className="text-4xl font-bold mb-4">
            $9<span className="text-lg font-normal">/mo</span>
          </p>

          <p className="text-green-200 mb-6">
            Unlock full health insights
          </p>

          {/* Features */}
          <ul className="space-y-3 text-sm mb-8">
            <li>✔ Unlimited scans</li>
            <li>✔ Advanced ingredient analysis</li>
            <li>✔ Personalized recommendations</li>
            <li>✔ Priority updates</li>
          </ul>

          <button className="w-full bg-white text-[#1f3d2b] py-3 rounded-full font-medium hover:opacity-90 transition">
            Get Premium
          </button>

        </div>

      </div>

    </div>
  );
};

export default Pricing;