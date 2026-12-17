import { useEffect } from "react";
import HeroComponent from "../components/HeroComponent";
import BlobComponent from "../components/BlobComponent";
import About from "./About";
import Services from "./Services";
import Career from "./Career";
import Contact from "./Contact";

const Home = () => {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <section id="home">
        <div className="hero-bg-image"></div>
        {/* <div className="hero-bg-overlay"></div> */}
        <HeroComponent />
        <div className="blob-desktop-only">
          <BlobComponent />
        </div>
      </section>

      <section id="about">
        <About />
      </section>

      <section id="services">
        <Services />
      </section>

      <section id="career">
        <Career />
      </section>

      <section id="contact">
        <Contact />
      </section>
    </>
  );
};

export default Home;
