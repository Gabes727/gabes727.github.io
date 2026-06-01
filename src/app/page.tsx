import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Wedge from "@/components/Wedge";
import GrowthAudit from "@/components/GrowthAudit";
import HowItWorks from "@/components/HowItWorks";
import WhoItsFor from "@/components/WhoItsFor";
import About from "@/components/About";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Hero />
        <Problem />
        <Wedge />
        <GrowthAudit />
        <HowItWorks />
        <WhoItsFor />
        <About />
        {/* Testimonials hidden until first audits complete — remove {false &&} wrapper to enable */}
        {false && <Testimonials />}
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
