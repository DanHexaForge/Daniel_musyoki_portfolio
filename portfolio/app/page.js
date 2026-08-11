import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import FeaturedProject from "@/components/FeaturedProject";
import Projects from "@/components/ProjectCard";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import TechStack from "@/components/Techstack";
import Loading from "./loading";
import MonitorXArchitecture from "@/components/MonitorXArchitecture";
import CICD from "@/components/CICD";


export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <FeaturedProject />
        <MonitorXArchitecture />
        <CICD />
        <Experience />
        <Projects />
        <Contact />
        <Footer />  
        <TechStack />
      </main>
      
    </>
  );
}
