import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { Link } from "react-scroll";
import owner from "../assets/images/owner.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-[#0b0b0b] text-white overflow-hidden pt-20"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 items-center min-h-[calc(100vh-80px)] gap-6">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-orange-500 uppercase tracking-[5px] mb-3 text-sm">
              Premium Smoked Meat Experience
            </p>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
              SHADES
              <span className="block text-orange-500">& SMOKED</span>
            </h1>

            <h2 className="text-xl md:text-2xl mt-4 text-gray-300 uppercase tracking-[6px]">
              Braai Sessions
            </h2>

            <p className="mt-6 text-gray-400 text-base md:text-lg leading-8 max-w-xl">
              Experience authentic South African braai with smoked brisket,
              pork ribs, chicken, sausages, pork belly and shisanyama.
              Freshly prepared every weekend.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-8">

              <Link
                to="menu"
                smooth={true}
                duration={600}
                offset={-80}
                className="cursor-pointer bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-full flex items-center justify-center gap-2 font-semibold transition"
              >
                View Menu
                <ArrowRight size={20} />
              </Link>

              <a
                href="tel:0608037988"
                className="border border-orange-500 hover:bg-orange-500 px-8 py-4 rounded-full flex items-center justify-center gap-2 transition"
              >
                <Phone size={20} />
                060 803 7988
              </a>

            </div>
          </motion.div>

          {/* Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center lg:justify-end items-end h-full"
          >
            <div className="absolute w-[350px] h-[350px] bg-orange-500 rounded-full blur-[120px] opacity-30"></div>

            <img
              src={owner}
              alt="Shades & Smoked Owner"
              className="relative z-10 w-[320px] md:w-[420px] lg:w-[500px] object-contain"
            />
          </motion.div>

        </div>

      </div>
    </section>
  );
}