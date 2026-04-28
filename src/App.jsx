import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#07111f] text-slate-100">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-6rem] top-12 h-72 w-72 rounded-full bg-emerald-300/12 blur-3xl" />
        <div className="absolute right-[-10rem] top-[18rem] h-[26rem] w-[26rem] rounded-full bg-cyan-300/8 blur-3xl" />
        <div className="absolute bottom-[-4rem] left-1/4 h-80 w-80 rounded-full bg-amber-200/8 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),transparent_22%,transparent_78%,rgba(255,255,255,0.03))]" />
      </div>

      <div className="relative z-10">
        <Navbar />
        <main className="pt-28 sm:pt-32">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Certificates />
          <Experience />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </div>
  );
}

export default App;
