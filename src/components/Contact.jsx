export default function Contact() {
  return (
    <section id="contact" className="bg-[#111111] py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="uppercase tracking-[6px] text-orange-500 mb-3">
            Contact Us
          </p>

          <h2 className="text-5xl font-black text-white">
            GET IN TOUCH
          </h2>

          <p className="text-gray-400 mt-5">
            We'd love to serve you. Contact us using the details below.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Phone */}
          <div className="bg-[#1b1b1b] rounded-3xl p-8 border border-gray-800">
            <h3 className="text-orange-500 text-xl font-bold mb-3">
              Phone
            </h3>

            <a
              href="tel:0608037988"
              className="text-white hover:text-orange-500"
            >
              060 803 7988
            </a>
          </div>

          {/* WhatsApp */}
          <div className="bg-[#1b1b1b] rounded-3xl p-8 border border-gray-800">
            <h3 className="text-orange-500 text-xl font-bold mb-3">
              WhatsApp
            </h3>

            <a
              href="https://wa.me/27608037988"
              target="_blank"
              rel="noreferrer"
              className="text-white hover:text-orange-500"
            >
              Send a Message
            </a>
          </div>

          {/* Instagram */}
          <div className="bg-[#1b1b1b] rounded-3xl p-8 border border-gray-800">
            <h3 className="text-orange-500 text-xl font-bold mb-3">
              Instagram
            </h3>

            <a
              href="https://www.instagram.com/shades_smoked"
              target="_blank"
              rel="noreferrer"
              className="text-white hover:text-orange-500"
            >
              @shades_smoked
            </a>
          </div>

          {/* Location */}
          <div className="bg-[#1b1b1b] rounded-3xl p-8 border border-gray-800">
            <h3 className="text-orange-500 text-xl font-bold mb-3">
              Location
            </h3>

            <p className="text-white">
              34 Mampondo Ngcobo Lane
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}