import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function Home() {
  return (
    <main className="relative w-full bg-[#121212] min-h-screen">
      <Header />
      <div className="relative w-full">
        <ScrollyCanvas />
        <Overlay />
      </div>

      <Experience />
      <Projects />
      <Skills />
      <Education />
      
      <Footer />
    </main>
  );
}
