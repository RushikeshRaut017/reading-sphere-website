import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Facilities from "./components/Facilities";
import Gallery from "./components/Gallery";
import Hours from "./components/Hours";
import Location from "./components/Location";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingActions from "./components/FloatingActions";
import { initAnalytics } from "./lib/analytics";

export default function App() {
  useEffect(() => {
    initAnalytics();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Facilities />
        <Gallery />
        <Hours />
        <Location />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
