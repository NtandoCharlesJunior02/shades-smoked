import { Link } from "react-scroll";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full bg-black/95 backdrop-blur-md border-b border-gray-800 z-50">
      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">

        {/* Logo */}
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-white">
            SHADES <span className="text-orange-500">&</span> SMOKED
          </h1>

          <p className="text-xs md:text-sm uppercase tracking-[5px] text-orange-500">
            Braai Sessions
          </p>
        </div>

        {/* Navigation */}
       <nav className="hidden md:flex items-center gap-10 text-white">

  <Link
    to="home"
    spy={true}
    smooth={true}
    offset={-80}
    duration={600}
    className="cursor-pointer transition hover:text-orange-500"
    activeClass="text-orange-500"
  >
    Home
  </Link>

  <Link
    to="about"
    spy={true}
    smooth={true}
    offset={-80}
    duration={600}
    className="cursor-pointer transition hover:text-orange-500"
    activeClass="text-orange-500"
  >
    About
  </Link>

  <Link
    to="menu"
    spy={true}
    smooth={true}
    offset={-80}
    duration={600}
    className="cursor-pointer transition hover:text-orange-500"
    activeClass="text-orange-500"
  >
    Menu
  </Link>

  <Link
    to="specials"
    spy={true}
    smooth={true}
    offset={-80}
    duration={600}
    className="cursor-pointer transition hover:text-orange-500"
    activeClass="text-orange-500"
  >
    Specials
  </Link>

  <Link
    to="gallery"
    spy={true}
    smooth={true}
    offset={-80}
    duration={600}
    className="cursor-pointer transition hover:text-orange-500"
    activeClass="text-orange-500"
  >
    Gallery
  </Link>

  <Link
    to="payment"
    spy={true}
    smooth={true}
    offset={-80}
    duration={600}
    className="cursor-pointer transition hover:text-orange-500"
    activeClass="text-orange-500"
  >
    Payment
  </Link>

 <Link
  to="hours"
  spy={true}
  smooth={true}
  offset={-80}
  duration={600}
  className="cursor-pointer transition hover:text-orange-500"
  activeClass="text-orange-500"
>
  Hours
</Link>

  <Link
    to="contact"
    spy={true}
    smooth={true}
    offset={-80}
    duration={600}
    className="cursor-pointer transition hover:text-orange-500"
    activeClass="text-orange-500"
  >
    Contact
  </Link>

</nav>

      </div>
    </header>
  );
}