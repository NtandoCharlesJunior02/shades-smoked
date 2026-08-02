import { Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Business */}
          <div>
            <h2 className="text-3xl font-black text-white">
              SHADES <span className="text-orange-500">&</span> SMOKED
            </h2>

            <p className="text-orange-500 uppercase tracking-[5px] mt-2">
              Braai Sessions
            </p>

            <p className="text-gray-400 mt-6 leading-8">
              Authentic South African braai, smoked meats and unforgettable
              flavours prepared fresh every weekend.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white text-xl font-bold mb-6">
              Contact
            </h3>

            <div className="space-y-5">

              <a
                href="tel:0608037988"
                className="flex items-center gap-3 text-gray-400 hover:text-orange-500 transition"
              >
                <Phone size={20} />
                060 803 7988
              </a>

              <a
                href="https://www.instagram.com/shades_smoked"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-gray-400 hover:text-orange-500 transition"
              >
                <span className="text-orange-500 font-bold text-lg">@</span>
                @shades_smoked
              </a>

              <a
                href="https://maps.app.goo.gl/5cJstzSnW54B1nng8"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-gray-400 hover:text-orange-500 transition"
              >
                <MapPin size={20} />
                34 Mampondo Ngcobo Lane
              </a>

            </div>
          </div>

          {/* Order */}
          <div>
            <h3 className="text-white text-xl font-bold mb-6">
              Order Now
            </h3>

            <p className="text-gray-400 mb-6">
              Make payment, then send your proof of payment on WhatsApp.
            </p>

            <a
              href="https://wa.me/27608037988?text=Hello%20Shades%20%26%20Smoked,%20I'd%20like%20to%20place%20an%20order."
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-full text-white font-semibold transition"
            >
              Order on WhatsApp
            </a>

          </div>

        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500">
          © 2026 Shades & Smoked. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}