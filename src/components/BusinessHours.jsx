import { Clock } from "lucide-react";

export default function BusinessHours() {
  const hours = [
    { day: "Monday", time: "Closed" },
    { day: "Tuesday", time: "Closed" },
    { day: "Wednesday", time: "Closed" },
    { day: "Thursday", time: "Closed" },
    { day: "Friday", time: "12:00 PM - 8:00 PM" },
    { day: "Saturday", time: "10:00 AM - 8:00 PM" },
    { day: "Sunday", time: "10:00 AM - 6:00 PM" },
  ];

  return (
    <section id="hours" className="bg-[#111111] py-24">
      <div className="max-w-5xl mx-auto px-6">

        <div className="text-center mb-14">
          <Clock className="mx-auto text-orange-500 mb-4" size={50} />

          <p className="uppercase tracking-[6px] text-orange-500">
            Opening Hours
          </p>

          <h2 className="text-5xl font-black text-white mt-4">
            BUSINESS HOURS
          </h2>

          <p className="text-gray-400 mt-5">
            Visit us during the following trading hours.
          </p>
        </div>

        <div className="bg-[#1b1b1b] rounded-3xl border border-gray-800 overflow-hidden">

          {hours.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center px-8 py-6 border-b border-gray-800 last:border-b-0"
            >
              <span className="text-white font-semibold">
                {item.day}
              </span>

              <span
                className={`font-semibold ${
                  item.time === "Closed"
                    ? "text-red-500"
                    : "text-orange-500"
                }`}
              >
                {item.time}
              </span>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}