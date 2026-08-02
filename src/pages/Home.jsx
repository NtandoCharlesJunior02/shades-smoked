import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Menu from "../components/Menu";
import WeekendSpecials from "../components/WeekendSpecials";
import Gallery from "../components/Gallery";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Payment from "../components/Payment";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import BusinessHours from "../components/BusinessHours";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <WeekendSpecials />
      <Gallery />
      <Contact />
      <Footer />
      <Payment />
      <FloatingWhatsApp />
      <BusinessHours />
    </>
  );
}