import { Flame, Beef, MapPin } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="bg-[#111111] py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div>
            <p className="uppercase tracking-[6px] text-orange-500 mb-3">
              About Us
            </p>

            <h2 className="text-5xl font-black text-white mb-8">
              AUTHENTIC BRAAI EXPERIENCE
            </h2>

            <p className="text-gray-400 leading-8 mb-6">
              Shades & Smoked is passionate about bringing people together
              through authentic South African braai. Every meal is prepared
              with quality ingredients, slow-smoked meats and unforgettable
              flavour.
            </p>

            <p className="text-gray-400 leading-8">
              Whether you're craving smoked brisket, juicy pork ribs,
              perfectly grilled chicken or a family feast, we're ready to
              serve you every weekend.
            </p>
          </div>

          <div className="grid gap-6">

            <div className="bg-[#1b1b1b] rounded-3xl p-8 border border-gray-800 flex gap-5">
              <Flame className="text-orange-500" size={42} />
              <div>
                <h3 className="text-white text-xl font-bold mb-2">
                  Slow Smoked
                </h3>
                <p className="text-gray-400">
                  Carefully smoked for rich flavour and tenderness.
                </p>
              </div>
            </div>

            <div className="bg-[#1b1b1b] rounded-3xl p-8 border border-gray-800 flex gap-5">
              <Beef className="text-orange-500" size={42} />
              <div>
                <h3 className="text-white text-xl font-bold mb-2">
                  Premium Meat
                </h3>
                <p className="text-gray-400">
                  Fresh, quality meat prepared with care.
                </p>
              </div>
            </div>

            <div className="bg-[#1b1b1b] rounded-3xl p-8 border border-gray-800 flex gap-5">
              <MapPin className="text-orange-500" size={42} />
              <div>
                <h3 className="text-white text-xl font-bold mb-2">
                  Easy Collection
                </h3>
                <p className="text-gray-400">
                  Collect your order at 34 Mampondo Ngcobo Lane.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}