import { useState, useEffect } from "react";

const data = [
  {
    name: "Sparkling Water",
    brand: "San Pellegrino",
    score: 52,
    status: "Limit",
    image: "https://picsum.photos/400/300?random=1",
  },
  {
    name: "Protein Bar",
    brand: "Healthy Bites",
    score: 85,
    status: "Good",
    image: "https://picsum.photos/400/300?random=2",
  },
  {
    name: "Chocolate Snack",
    brand: "SweetCo",
    score: 40,
    status: "Avoid",
    image: "https://picsum.photos/400/300?random=3",
  },
];

const Phone = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % data.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getColor = (score) => {
    if (score >= 80) return "text-green-600";
    if (score >= 50) return "text-yellow-500";
    return "text-red-500";
  };

  return (
    <div className="flex justify-center mt-20">

      <div className="w-[360px] h-[680px] bg-white rounded-[50px] shadow-[0_40px_100px_rgba(0,0,0,0.2)] p-3">

        <div className="bg-[#f5f7f6] h-full rounded-[40px] p-4 overflow-hidden">

          {/* NOTCH */}
          <div className="w-20 h-2 bg-black mx-auto rounded-full mb-5"></div>

          <div className="absolute w-64 h-64 bg-green-200 rounded-full blur-3xl opacity-20 left-1/2 -translate-x-1/2 top-40"></div>

          {/* SLIDER */}
          <div className="relative overflow-hidden h-[420px]">

            <div
              className="flex transition-all duration-700 ease-in-out"
              style={{
                transform: `translateX(-${index * 100}%)`,
              }}
            >
              {data.map((item, i) => (
                <div
  key={i}
  className="w-full flex-shrink-0 px-2 transition-all duration-700"
  style={{
  transform: i === index
    ? "scale(1) translateY(0px)"
    : "scale(0.92) translateY(10px)",
  opacity: i === index ? 1 : 0.5,
}}
>

                  <div className="bg-white rounded-3xl shadow-[0_25px_80px_rgba(0,0,0,0.15)] p-4">

                    <img
                      src={item.image}
                      alt="product"
                      className="h-40 w-full object-cover rounded-2xl"
                    />

                    <div className="mt-4">
                      <h3 className="text-sm font-semibold">
                        {item.name}
                      </h3>

                      <p className="text-xs text-gray-500">
                        {item.brand}
                      </p>

                      <div className="flex gap-2 mt-2">
                        <span className={`font-bold ${getColor(item.score)}`}>
                          {item.score}/100
                        </span>

                        <span className="text-xs text-gray-500">
                          {item.status}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 bg-gray-100 rounded-xl p-3">
                      <p className="text-xs font-semibold">
                        🥑 Oliver Says:
                      </p>
                      <p className="text-[11px] text-gray-600">
                        This product contains both safe and questionable ingredients.
                      </p>
                    </div>

                  </div>

                </div>
              ))}
            </div>

          </div>

          {/* DOTS */}
          <div className="flex justify-center mt-4 gap-2">
            {data.map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full ${
                  i === index ? "bg-green-600" : "bg-gray-300"
                }`}
              />
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Phone;