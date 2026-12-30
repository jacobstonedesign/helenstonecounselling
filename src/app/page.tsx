import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Qualifications from "@/components/Qualifications";
import HowHelenWorks from "@/components/HowHelenWorks";
import TraumaDebriefing from "@/components/TraumaDebriefing";
import Supervision from "@/components/Supervision";
import Fees from "@/components/Fees";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Qualifications />
        <HowHelenWorks />
        <TraumaDebriefing />
        <Supervision />
        <Fees />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
