import { SiteHeader } from "@/components/site/SiteHeader";
import { Hero } from "@/components/site/Hero";
import { Pillars } from "@/components/site/Pillars";
import { About } from "@/components/site/About";
import { Stats } from "@/components/site/Stats";
import { Departments } from "@/components/site/Departments";
import { Facilities } from "@/components/site/Facilities";
import { VirtualLearning } from "@/components/site/VirtualLearning";
import { ExtraCurricular } from "@/components/site/ExtraCurricular";
import { Faculty } from "@/components/site/Faculty";
import { Testimonials } from "@/components/site/Testimonials";
import { AdmissionsCTA } from "@/components/site/AdmissionsCTA";
import { Contact } from "@/components/site/Contact";
import { Accreditations } from "@/components/site/Accreditations";
import { Outcomes } from "@/components/site/Outcomes";
import { Safety } from "@/components/site/Safety";
import { FAQ } from "@/components/site/FAQ";
import { Credo } from "@/components/site/Credo";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { SiteFooter } from "@/components/site/SiteFooter";
import { useReveal } from "@/hooks/use-reveal";

const Index = () => {
  useReveal();
  return (
    <div className="min-h-screen bg-background">
      <ScrollProgress />
      <SiteHeader />
      <main>
        <Hero />
        <Accreditations />
        <Pillars />
        <About />
        <Credo />
        <Stats />
        <Outcomes />
        <Departments />
        <Facilities />
        <Safety />
        <VirtualLearning />
        <ExtraCurricular />
        <Faculty />
        <Testimonials />
        <FAQ />
        <AdmissionsCTA />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
};

export default Index;
