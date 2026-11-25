import React, { useEffect } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import AboutP from "./pages/AboutP";
import ProjectsP from "./pages/ProjectsP";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ServicesP from "./pages/ServicesP";
import ContactP from "./pages/ContactP";
// import ProjectDetail from "./components/ProjectDetail"; // optional: for a /projects/:slug route

gsap.registerPlugin(ScrollTrigger);

const NAV_H = 56; // height of the sticky Navbar

/**
 * Smooth scroll (Lenis) wired into GSAP's ticker so ScrollTrigger animations stay in sync.
 * Lives inside <BrowserRouter> so it can react to route changes:
 *   - new page  -> jump to the top
 *   - "/#id"    -> after the page renders, scroll to that section
 */
const SmoothScroll = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Respect users who ask for less motion: keep native scrolling.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo-out
      smoothWheel: true,
    });

    window.__lenis = lenis; // used by Navbar for scrollTo

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => lenis.raf(time * 1000); // gsap time is in seconds
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  useEffect(() => {
    let timer;
    if (hash) {
      // give the new page a moment to render, then go to the section
      timer = setTimeout(() => {
        const el = document.getElementById(hash.slice(1));
        if (!el) return;
        if (window.__lenis) window.__lenis.scrollTo(el, { offset: -NAV_H, immediate: true });
        else el.scrollIntoView();
        ScrollTrigger.refresh();
      }, 200);
    } else {
      if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
      ScrollTrigger.refresh();
    }
    return () => clearTimeout(timer);
  }, [pathname, hash]);

  return null;
};

const NotFound = () => (
  <section className="flex min-h-[60svh] flex-col items-center justify-center gap-4 px-5 text-center">
    <p className="text-5xl" style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}>Page not found</p>
    <Link to="/" className="text-[12px] uppercase tracking-wide text-[#B8913F]" style={{ fontFamily: "'Space Mono', monospace" }}>
      Back to home
    </Link>
  </section>
);

/* The "Let's start a conversation" banner + form is skipped on /contact, where the page already has a form. */
const BottomSections = () => {
  const { pathname } = useLocation();
  return (
    <>
      {pathname !== "/contact" && <Contact />}
      <Footer />
    </>
  );
};

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <SmoothScroll />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutP />} />
          <Route path="/projects" element={<ProjectsP />} />
          <Route path="/services" element={<ServicesP />} />
          <Route path="/contact" element={<ContactP />} />
          {/* <Route path="/projects/:slug" element={<ProjectDetail />} /> */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <BottomSections />
      </BrowserRouter>
    </div>
  );
};

export default App;