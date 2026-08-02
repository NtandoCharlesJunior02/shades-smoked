import { Link } from "react-scroll";

export default function WeekendSpecials() {
 const specials = [
  {
    title: "Saturday Smoke Feast",
    image:
      "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1200&q=80",
    price: "From R250",
    description:
      "Smoked brisket, pork ribs, boerewors, pap and chakalaka. Perfect for family and friends."
  },
  {
    title: "Sunday Family Combo",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
    price: "From R450",
    description:
      "A generous family platter with smoked meats, chicken, sausages, pap, chakalaka and traditional South African sides."
  }
];

  return (
    <section id="specials" className="bg-[#111111] py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="uppercase tracking-[6px] text-orange-500">
            Weekend Specials
          </p>

          <h2 className="text-5xl font-black text-white mt-4">
            DON'T MISS OUT
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            Every weekend we prepare premium smoked meat with authentic South African braai flavour.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {specials.map((item, index) => (
            <div
              key={index}
              className="bg-[#1b1b1b] rounded-3xl overflow-hidden border border-gray-800 hover:border-orange-500 hover:-translate-y-2 transition-all duration-300"
            >

              <img
                src={item.image}
                alt={item.title}
                className="w-full h-72 object-cover"
              />

              <div className="p-8">

                <div className="flex justify-between items-center mb-5">
                  <h3 className="text-3xl font-black text-white">
                    {item.title}
                  </h3>

                  <span className="text-orange-500 text-2xl font-bold">
                    {item.price}
                  </span>
                </div>

                <p className="text-gray-400 leading-8 mb-8">
                  {item.description}
                </p>

                <div className="flex flex-col sm:flex-row gap-4">

                  <a
                    href="https://wa.me/27608037988?text=Hello%20Shades%20%26%20Smoked,%20I%20would%20like%20to%20order%20the%20Weekend%20Special."
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-center bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-full font-semibold transition"
                  >
                    Order Now
                  </a>

                  <Link
                    to="payment"
                    smooth={true}
                    duration={600}
                    offset={-80}
                    className="flex-1 cursor-pointer text-center border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white py-4 rounded-full font-semibold transition"
                  >
                    Payment Details
                  </Link>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}