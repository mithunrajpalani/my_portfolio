import { Navbar } from "@/components/ui/Navbar";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { SmoothScroll } from "@/components/utils/SmoothScroll";
import { PageLoadAnimation } from "@/components/ui/PageLoadAnimation";
import { GlobalBackground } from "@/components/ui/GlobalBackground";
import { Hero } from "@/components/sections/Hero";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Certificates } from "@/components/sections/Certificates";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      <PageLoadAnimation />
      <CustomCursor />
      <GlobalBackground />
      <Navbar />
      <main className="relative">
        <Hero />
        <Skills />
        <Projects />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
