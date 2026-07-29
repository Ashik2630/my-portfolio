import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Resume from "@/components/Resume";
import Technologies from "@/components/Technologies";
import TechnicalSkills from "@/components/TechnicalSkills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ParticleBackground from "@/components/ParticleBackground";
import BackToTop from "@/components/BackToTop";
import AIAssistant from "@/components/AIAssistant";

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      <ParticleBackground />

      {/* Decorative background blobs */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] pointer-events-none animate-pulse-glow"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[120px] pointer-events-none animate-pulse-glow"></div>
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-accent/5 rounded-full blur-[150px] pointer-events-none"></div>

      <Navbar />
      <Hero />
      <About />
      <Resume />
      <Technologies />
      <TechnicalSkills />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
      <BackToTop />
      <AIAssistant />
    </main>
  );
}
