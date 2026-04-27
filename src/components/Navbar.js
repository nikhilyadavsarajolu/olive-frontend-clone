import { useState } from "react";
import { ChevronDown } from "lucide-react";

const Navbar = () => {
  const [active, setActive] = useState(null);

  return (
    <div className="flex justify-between items-center px-12 py-6 relative">

      {/* LOGO */}
      <div className="flex items-center gap-2">

  {/* REAL OLIVE SHAPE */}
  <svg
    width="26"
    height="26"
    viewBox="0 0 26 44"
    fill="none"
  >
    <path
      d="M25.1663 27.0132C25.1663 35.8274 22.081 42.9728 12.5992 42.9728C3.1175 42.9728 0.0322266 35.8274 0.0322266 27.0132C0.0322266 18.1991 7.69597 12.3589 12.5992 12.3589C17.5025 12.3589 25.1663 18.1991 25.1663 27.0132Z"
      fill="rgb(174,185,62)"
    />
  </svg>

  {/* TEXT */}
  <span className="text-[18px] font-medium text-[#1f3824] tracking-tight">
    Olive
  </span>

</div>

      {/* MENU */}
      <div className="flex gap-8 items-center text-gray-700">

        {/* SOLUTIONS */}
        <div
          className="relative"
          onMouseEnter={() => setActive("solutions")}
          onMouseLeave={() => setActive(null)}
        >
          <div className="flex items-center gap-1 cursor-pointer">
            Solutions
            <ChevronDown
              size={16}
              className={`transition ${active === "solutions" ? "rotate-180" : ""}`}
            />
          </div>

          {active === "solutions" && (
            <div className="absolute top-10 left-0 bg-white shadow-xl rounded-2xl p-6 w-[500px] grid grid-cols-2 gap-6 z-50">
              <div>
                <h4 className="font-semibold">Allergy Scanner</h4>
                <p className="text-sm text-gray-500">Detect allergens</p>
              </div>
              <div>
                <h4 className="font-semibold">Gluten Free</h4>
                <p className="text-sm text-gray-500">Check gluten items</p>
              </div>
              <div>
                <h4 className="font-semibold">Dairy Check</h4>
                <p className="text-sm text-gray-500">Find dairy products</p>
              </div>
              <div>
                <h4 className="font-semibold">Ingredient Analysis</h4>
                <p className="text-sm text-gray-500">Understand labels</p>
              </div>
            </div>
          )}
        </div>

        {/* FEATURES */}
        <p className="cursor-pointer hover:text-green-900">Features</p>

        {/* PRICING */}
        <p className="cursor-pointer hover:text-green-900">Pricing</p>

        {/* BLOG */}
        <div
          className="relative"
          onMouseEnter={() => setActive("blog")}
          onMouseLeave={() => setActive(null)}
        >
          <div className="flex items-center gap-1 cursor-pointer">
            Blog
            <ChevronDown
              size={16}
              className={`transition ${active === "blog" ? "rotate-180" : ""}`}
            />
          </div>

          {active === "blog" && (
            <div className="absolute top-10 left-0 bg-white shadow-xl rounded-2xl p-6 w-[400px] z-50">
              <p className="mb-2">Healthy Eating Tips</p>
              <p className="mb-2">Food Safety Guides</p>
              <p>Nutrition Insights</p>
            </div>
          )}
        </div>

        {/* RESTAURANTS */}
        <p className="cursor-pointer hover:text-green-900">Restaurants</p>

        {/* FOOD */}
        <div
          className="relative"
          onMouseEnter={() => setActive("food")}
          onMouseLeave={() => setActive(null)}
        >
          <div className="flex items-center gap-1 cursor-pointer">
            Food
            <ChevronDown
              size={16}
              className={`transition ${active === "food" ? "rotate-180" : ""}`}
            />
          </div>

          {active === "food" && (
            <div className="absolute top-10 left-0 bg-white shadow-xl rounded-2xl p-6 w-[400px] grid grid-cols-2 gap-4 z-50">
              <p>Snacks</p>
              <p>Beverages</p>
              <p>Ice Cream</p>
              <p>Baby Food</p>
            </div>
          )}
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="flex gap-4 items-center">
        <p className="cursor-pointer">Sign in</p>

        <button className="bg-green-900 text-white px-5 py-2 rounded-full hover:bg-green-800 transition">
          Get Olive →
        </button>
      </div>
    </div>
  );
};

export default Navbar;