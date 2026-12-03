
// Import all our individual UI components.
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

// Assemble all components into a single page.
export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero
          name="Your Name"
          role="Software Engineer"
          description="Passionate about building useful software and solving real-world problems."
        />

        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
