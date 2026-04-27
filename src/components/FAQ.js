import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FAQ = () => {
  const [open, setOpen] = useState(null);

  const data = [
    {
      q: "Is Olive free to use?",
      a: "Yes, Olive offers free basic features with optional premium upgrades.",
    },
    {
      q: "Does the app work offline?",
      a: "No, Olive requires an internet connection to analyze food data.",
    },
    {
      q: "How accurate is Olive?",
      a: "Olive uses trusted databases and continuously improves accuracy.",
    },
    {
      q: "Can I scan any product?",
      a: "Yes, most grocery products with barcodes are supported.",
    },
  ];

  return (
    <div className="py-32 px-6 bg-[#eef3ef]">

      {/* TITLE */}
      <h2 className="text-[42px] md:text-[52px] text-center font-semibold text-[#1f3d2b] mb-16">
        Frequently Asked Questions
      </h2>

      {/* FAQ LIST */}
      <div className="max-w-3xl mx-auto">

        {data.map((item, i) => (
          <div key={i} className="border-b border-gray-300 py-6">

            {/* QUESTION */}
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => setOpen(open === i ? null : i)}
            >
              <p className="text-lg font-medium text-[#1f3d2b]">
                {item.q}
              </p>

              {open === i ? (
                <Minus size={20} />
              ) : (
                <Plus size={20} />
              )}
            </div>

            {/* ANSWER */}
            <div
              className={`overflow-hidden transition-all duration-500 ${
                open === i ? "max-h-40 mt-3" : "max-h-0"
              }`}
            >
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.a}
              </p>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default FAQ;