import { portfolio } from "@/data/portfolio";
import { DashedRule } from "@/components/Band";
import SocialRail from "@/components/SocialRail";
import SectionRail from "@/components/SectionRail";
import MobileNav from "@/components/MobileNav";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Writing from "@/components/sections/Writing";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <SocialRail />
      <SectionRail items={portfolio.nav} />

      <main id="top" className="relative z-10">
        <Hero />
        {/*<DashedRule />*/}
        {/*<Header />*/}
        <DashedRule />
        <MobileNav items={portfolio.nav} />

        <About />
        <DashedRule />
        <Experience />
        <DashedRule />
        <Projects />
        <DashedRule />
        <Skills />
        <DashedRule />
        <Writing />
        <DashedRule />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
