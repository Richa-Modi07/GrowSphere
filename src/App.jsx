import React, { useEffect } from "react";
import { BrowserRouter } from "react-router";
import Lenis from "lenis";
import {
  Navbar,
  Hero,
  About,
  Services,
  Industries,
  Pricing,
  Contact,
  Footer,
  Cursor,
} from "./components";

const App = () => {
  useEffect(() => {
    // Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <BrowserRouter>
      <div className="relative bg-black text-white min-h-screen selection:bg-white selection:text-black">
        {/* Custom Outlined Ring Cursor */}
        {/* <Cursor /> */}

        {/* Global Noise Overlay */}
        <div className="noise-overlay" />

        {/* 7 Core Website Sections */}
        <Navbar />
        <main>
          <Hero />
          <About />
          <Services />
          <Industries />
          <Pricing />
          <Contact />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
