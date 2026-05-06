import "./index.css";
import Aurora from "./components/Aurora";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";

import Projects from "./components/Projects";
import Contact from "./components/Contact";
import ScrollReveal from "./ScrollReveal";

function App() {
  return (
    <>
      <ScrollReveal />
      <Aurora
        colorStops={["#00f0ff", "#00ff9d", "#0055ff"]}
        amplitude={1.2}
        blend={0.4}
        speed={0.8}
      />

      <div className="cursor-glow"></div>

      <Navbar />
      <Hero />
      <About />
    
      <Projects />
      <Contact />

      <footer>
        <p>© 2026 Chandra Reswara. Built with React.</p>
      </footer>
    </>
  );
}

export default App;