export default function Menu() {
  const menu = [
    {
      name: "Smoked Brisket",
      price: "R180",
      image:
        "https://images.unsplash.com/photo-1544025162-d76694265947?w=800",
      description:
        "Slow-smoked beef brisket with rich smoky flavour."
    },
    {
      name: "Smoked Pork Ribs",
      price: "R220",
      image:
        "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=800",
      description:
        "Tender pork ribs smoked until perfectly juicy."
    },
    {
      name: "Grilled Chicken",
      price: "R120",
      image:
        "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800",
      description:
        "Flame-grilled chicken seasoned with our signature spices."
    },
    {
      name: "Pork Belly",
      price: "R170",
      image:
        "https://images.unsplash.com/photo-1558030006-450675393462?w=800",
      description:
        "Crispy smoked pork belly served fresh from the grill."
    },
    {
      name: "Shisanyama Platter",
      price: "R250",
      image:
        "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800",
      description:
        "A mixed platter of premium South African braai favourites."
    },
    {
      name: "Boerewors & Pap",
      price: "R110",
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800",
      description:
        "Traditional boerewors served with pap and chakalaka."
    }
  ];

  return (
    <section id="menu" className="bg-[#0d0d0d] py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="uppercase tracking-[6px] text-orange-500 mb-3">
            Signature Menu
          </p>

          <h2 className="text-5xl font-black text-white">
            OUR MENU
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            Premium smoked meats prepared with authentic South African
            braai tradition.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {menu.map((item, index) => (
            <div
              key={index}
              className="bg-[#1a1a1a] rounded-3xl overflow-hidden border border-gray-800 hover:border-orange-500 duration-300"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-64 object-cover"
              />

              <div className="p-8">

                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-3xl font-black text-white">
                    {item.name}
                  </h3>

                  <span className="text-orange-500 text-2xl font-bold">
                    {item.price}
                  </span>
                </div>

                <p className="text-gray-400 mb-8 leading-7">
                  {item.description}
                </p>

                <a
                  href="https://wa.me/27608037988"
                  target="_blank"
                  rel="noreferrer"
                  className="block text-center bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-full font-semibold transition"
                >
                  Order on WhatsApp
                </a>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}