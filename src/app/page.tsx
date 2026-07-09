import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Capabilities from "@/components/Capabilities";
import FeaturedProject from "@/components/FeaturedProject";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="relative z-10">
        <Hero />
        <FeaturedProject />
        <Projects />
        <Capabilities />
        <About />
        <Contact />
      </main>
    </>
  );
}
