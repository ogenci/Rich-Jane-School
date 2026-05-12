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
    a: "Our graduates progress to Ghana's leading senior high schools — including Achimota, Wesley Girls', Presec-Legon and Mfantsipim — supported by our dedicated BECE preparation and SHS placement counselling.",
  },
];

export const FAQ = () => {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container-prose">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-5 reveal">
            <p className="eyebrow mb-5">Parents Often Ask</p>
            <h2 className="font-serif text-4xl md:text-5xl text-primary leading-[1.1]">
              Clear answers for the questions that matter most.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Choosing a school is one of the most considered decisions a family will make. If your
              question isn't answered here, our admissions team is a phone call away.
            </p>
            <a
              href="tel:+233546848062"
              className="inline-block mt-8 text-[0.7rem] tracking-[0.25em] uppercase text-accent border-b border-accent pb-1 hover:text-primary hover:border-primary transition-colors"
            >
              +233 546 848 062
            </a>
          </div>

          <div className="lg:col-span-7 reveal reveal-right">
            <Accordion type="single" collapsible className="w-full" data-reveal-stagger="80">
              {FAQS.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="reveal border-border group">
                  <AccordionTrigger className="font-serif text-lg md:text-xl text-primary hover:text-accent text-left py-6 transition-colors">
                    <span className="transition-transform duration-500 group-hover:translate-x-1">{f.q}</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-base pb-6">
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
