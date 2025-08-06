import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Rooms from "./components/RoomSection";
import Testimonials from "./components/Reviews";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Rooms />
      <Gallery />
      <Testimonials />
      <Footer />
    </>
  );
}
