import { Suspense, lazy } from "react";
import About from "./components/About";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import CustomCursor from "./components/CustomCursor";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navigation from "./components/Navigation";
import Projects from "./components/Projects";
import SEO from "./components/SEO";
import Skills from "./components/Skills";
import { Toaster } from "./components/ui/sonner";

const LazyParticleBackground = lazy(
  () => import("./components/ParticleBackground"),
);

function App() {
  return (
    <>
      <SEO />
      <CustomCursor />

      {/* Fixed particle background */}
      <Suspense fallback={null}>
        <LazyParticleBackground />
      </Suspense>

      <div className="relative min-h-screen text-foreground overflow-x-hidden">
        <Navigation />

        <main className="relative z-10">
          <section id="hero" className="relative min-h-screen bg-background/95">
            <Hero />
          </section>

          <section id="about" className="relative bg-background/95">
            <About />
          </section>

          <section id="experience" className="relative bg-background/95">
            <Experience />
          </section>

          <section id="skills" className="relative bg-background/95">
            <Skills />
          </section>

          <section id="projects" className="relative bg-background/95">
            <Projects />
          </section>

          <section id="achievements" className="relative bg-background/95">
            <Achievements />
          </section>

          <section id="contact" className="relative bg-background/95">
            <Contact />
          </section>
        </main>

        <Footer />
      </div>
      <Toaster theme="dark" />
    </>
  );
}

export default App;
