import { Component, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Toaster } from "sonner";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import Preloader from "./components/Preloader";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Timeline from "./components/Timeline";
import ResumeSection from "./components/ResumeSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

gsap.registerPlugin(ScrollTrigger);

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-ink px-6 text-center text-bone">
          <div>
            <p className="font-display text-4xl">SOMETHING WENT WRONG.</p>
            <p className="mt-4 font-mono text-xs text-bone/50">PLEASE REFRESH THE PAGE.</p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function Portfolio() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  return (
    <div className="grain bg-ink font-sans text-bone antialiased">
      <AnimatePresence>{!loaded && <Preloader onDone={() => setLoaded(true)} />}</AnimatePresence>
      <Nav loaded={loaded} />
      <main>
        <Hero loaded={loaded} />
        <Ticker
          testid="ticker-a"
          items={["AI & DATA SCIENCE", "FULL STACK DEVELOPMENT", "MACHINE LEARNING", "CREATIVE TECHNOLOGY"]}
          className="bg-signal text-ink"
          duration="30s"
        />
        <About />
        <Services />
        <Projects />
        <Ticker
          testid="ticker-b"
          items={["BUILDING IDEAS", "SOLVING PROBLEMS", "CREATING IMPACT"]}
          className="bg-grape text-bone"
          reverse
          duration="46s"
        />
        <Skills />
        <Timeline />
        <ResumeSection />
        <Ticker
          testid="ticker-c"
          items={["PYTHON", "REACT", "FASTAPI", "OPENCV", "SQL", "JAVA"]}
          className="bg-bolt text-bone"
          duration="24s"
        />
        <Contact />
      </main>
      <Footer />
      <Toaster theme="dark" position="bottom-right" toastOptions={{ style: { background: "#1D1926", color: "#F2EBDD", border: "1px solid rgba(242,236,226,0.15)" } }} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <Portfolio />
    </ErrorBoundary>
  );
}
