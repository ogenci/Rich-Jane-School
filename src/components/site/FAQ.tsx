import { Phone, Mail } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    q: "What ages and grades do you accept?",
    a: "We welcome children from Crèche and Pre-School through Lower Primary, Upper Primary, and Junior High School (JHS 1–3). Our pathway is continuous, so families can stay with us from age 2 to 15.",
  },
  {
    q: "How does the admission process work?",
    a: "Begin by requesting a campus visit. Families meet our admissions team, tour the facilities, and the child sits a brief age-appropriate placement assessment. Decisions are typically communicated within five working days.",
  },
  {
    q: "What does tuition include?",
    a: "Tuition covers academic instruction, the digital learning platform, library access, and most co-curricular activities. Optional add-ons such as the bus service, meals, and select clubs are billed transparently. A full fee schedule is shared during admissions.",
  },
  {
    q: "Do you offer transport from my area?",
    a: "Our Safe & Sound Bus System covers Katamanso and the surrounding Greater Accra communities. Routes are reviewed each term and we are happy to confirm availability for your address.",
  },
  {
    q: "How do you communicate with parents?",
    a: "Parents receive weekly progress notes, termly report cards, scheduled parent-teacher conferences, and direct WhatsApp access to their child's class teacher for day-to-day matters.",
  },
  {
    q: "What happens after Junior High?",
    a: "Our graduates progress to Ghana's leading senior high schools, including Achimota, Wesley Girls', Presec-Legon and Mfantsipim, supported by our dedicated BECE preparation and SHS placement counselling.",
  },
];

export const FAQ = () => {
  return (
    <section className="py-24 md:py-40 bg-white">
      <div className="container-prose">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          <div className="lg:col-span-5 reveal">
            <p className="text-accent text-[0.7rem] tracking-[0.25em] uppercase font-bold mb-6">Parents Often Ask</p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.05] tracking-tight">
              Clear answers for the <br className="hidden md:block" /> questions that matter.
            </h2>
            <p className="mt-8 text-muted-foreground leading-relaxed text-lg max-w-md">
              Choosing a school is one of the most considered decisions a family will make. If your
              question isn't answered here, our admissions team is a phone call away.
            </p>
            
            <div className="mt-12 p-8 bg-muted/30 rounded-[10px] border border-border/50">
              <p className="text-[0.62rem] tracking-[0.2em] uppercase text-muted-foreground font-bold mb-4">Still have questions?</p>
              <div className="space-y-4">
                <a href="tel:+233546848062" className="flex items-center gap-3 text-primary font-serif text-xl hover:text-accent transition-colors">
                  <span className="h-8 w-8 rounded-full bg-accent/10 flex items-center justify-center">
                    <Phone className="h-4 w-4 text-accent" />
                  </span>
                  +233 546 848 062
                </a>
                <a href="mailto:info@richjaneschool.com" className="flex items-center gap-3 text-primary font-serif text-xl hover:text-accent transition-colors">
                  <span className="h-8 w-8 rounded-full bg-accent/10 flex items-center justify-center">
                    <Mail className="h-4 w-4 text-accent" />
                  </span>
                  Email Admissions
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {FAQS.map((f, i) => (
                <AccordionItem 
                  key={i} 
                  value={`item-${i}`} 
                  className="reveal border-none bg-muted/20 rounded-[10px] px-8 transition-all duration-300 hover:bg-muted/30 data-[state=open]:bg-white data-[state=open]:shadow-xl data-[state=open]:border data-[state=open]:border-border/50"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <AccordionTrigger className="font-serif text-xl md:text-2xl text-primary hover:text-accent text-left py-8 hover:no-underline transition-colors">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-lg pb-8">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};
