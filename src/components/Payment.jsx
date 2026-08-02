import { Link } from "react-scroll";

export default function Payment() {
  return (
    <section id="payment" className="bg-[#0d0d0d] py-24">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="uppercase tracking-[6px] text-orange-500 mb-3">
            Payment & Ordering
          </p>

          <h2 className="text-5xl font-black text-white">
            HOW TO ORDER
          </h2>

          <p className="text-gray-400 mt-4">
            Follow these simple steps to place your order.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Banking Details */}
          <div className="bg-[#1a1a1a] rounded-3xl p-10 border border-gray-800">

            <h3 className="text-2xl font-bold text-orange-500 mb-8">
              Banking Details
            </h3>

            <div className="space-y-6 text-gray-300">

              <div>
                <p className="text-sm text-gray-500">Account Number</p>
                <p className="text-2xl font-bold text-white">
                  2568525793
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Reference</p>
                <p className="text-white">
                  Your Name + Order
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">WhatsApp</p>
                <p className="text-white">
                  060 803 7988
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="text-white">
                  34 Mampondo Ngcobo Lane
                </p>
              </div>

            </div>

          </div>

          {/* Order Process */}
          <div className="bg-[#1a1a1a] rounded-3xl p-10 border border-gray-800">

            <h3 className="text-2xl font-bold text-orange-500 mb-8">
              Order Process
            </h3>

            <ol className="space-y-5 text-gray-300 list-decimal list-inside mb-10">

              <li>Choose your meal from the menu.</li>

              <li>Pay using the account number provided.</li>

              <li>Use <strong>Your Name + Order</strong> as the payment reference.</li>

              <li>Send your Proof of Payment on WhatsApp.</li>

              <li>Wait for your order confirmation.</li>

            </ol>

            <div className="flex flex-col gap-4">

              <a
                href="https://wa.me/27608037988"
                target="_blank"
                rel="noreferrer"
                className="text-center bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-full font-semibold transition"
              >
                Send Proof of Payment
              </a>

              <a
                href="https://wa.me/27608037988"
                target="_blank"
                rel="noreferrer"
                className="text-center border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white py-4 rounded-full font-semibold transition"
              >
                Order on WhatsApp
              </a>

              <Link
                to="menu"
                smooth={true}
                duration={600}
                offset={-80}
                className="cursor-pointer text-center border border-gray-600 text-gray-300 hover:border-orange-500 hover:text-orange-500 py-4 rounded-full font-semibold transition"
              >
                Back to Menu
              </Link>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}