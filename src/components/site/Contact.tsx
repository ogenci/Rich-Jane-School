import { useState } from "react";
import { MapPin, Mail, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const Field = ({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) => (
  <label className="block">
    <span className="block text-[0.65rem] tracking-[0.25em] uppercase text-muted-foreground mb-2">{label}</span>
    <input
      {...props}
      className="w-full bg-transparent border-0 border-b border-border focus:border-accent focus:outline-none py-3 text-foreground placeholder:text-muted-foreground/50 transition-colors"
    />
  </label>
);

export const Contact = () => {
  const { toast } = useToast();
  const [sending, setSending] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      (e.target as HTMLFormElement).reset();
      toast({ title: "Message sent", description: "Thank you — our admissions team will be in touch shortly." });
    }, 700);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-secondary/40">
      <div className="container-prose grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5 reveal">
          <p className="eyebrow mb-5">Get in Touch</p>
          <h2 className="font-serif text-4xl md:text-5xl text-primary leading-[1.1] mb-8">
            We would love to hear from you.
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-10 max-w-md">
            Reach out to schedule a campus visit, request admission information, or ask any question
            about life at Richjane.
          </p>

          <ul className="space-y-6" data-reveal-stagger="100">
            <li className="reveal flex gap-4 group">
              <MapPin className="h-5 w-5 text-accent shrink-0 mt-1 transition-transform duration-500 group-hover:-translate-y-0.5" strokeWidth={1.5} />
              <div>
                <div className="text-[0.65rem] tracking-[0.25em] uppercase text-muted-foreground mb-1">Address</div>
                <div className="text-foreground/90">Katamanso, Greater Accra Region, Ghana</div>
              </div>
            </li>
            <li className="reveal flex gap-4 group">
              <Phone className="h-5 w-5 text-accent shrink-0 mt-1 transition-transform duration-500 group-hover:-translate-y-0.5" strokeWidth={1.5} />
              <div>
                <div className="text-[0.65rem] tracking-[0.25em] uppercase text-muted-foreground mb-1">Telephone</div>
                <div className="text-foreground/90">
                  <a href="tel:+233546848062" className="link-gold hover:text-accent transition-colors">+233 546 848 062</a>
                  <span className="text-muted-foreground"> · </span>
                  <a href="tel:+233553025650" className="link-gold hover:text-accent transition-colors">+233 553 025 650</a>
                </div>
              </div>
            </li>
            <li className="reveal flex gap-4 group">
              <Mail className="h-5 w-5 text-accent shrink-0 mt-1 transition-transform duration-500 group-hover:-translate-y-0.5" strokeWidth={1.5} />
              <div>
                <div className="text-[0.65rem] tracking-[0.25em] uppercase text-muted-foreground mb-1">Email</div>
                <a href="mailto:info@richjaneschool.com" className="link-gold text-foreground/90 hover:text-accent transition-colors">info@richjaneschool.com</a>
              </div>
            </li>
            <li className="reveal flex gap-4 group">
              <Clock className="h-5 w-5 text-accent shrink-0 mt-1 transition-transform duration-500 group-hover:-translate-y-0.5" strokeWidth={1.5} />
              <div>
                <div className="text-[0.65rem] tracking-[0.25em] uppercase text-muted-foreground mb-1">Office Hours</div>
                <div className="text-foreground/90">Monday — Friday · 7:00 AM – 4:00 PM</div>
              </div>
            </li>
          </ul>
        </div>

        <form
          onSubmit={onSubmit}
          className="lg:col-span-7 lg:col-start-7 bg-card p-10 md:p-14 shadow-card card-rounded reveal reveal-right"
        >
          <div className="grid sm:grid-cols-2 gap-8" data-reveal-stagger="80">
            <div className="reveal"><Field label="Full Name" name="name" type="text" required placeholder="Your name" /></div>
            <div className="reveal"><Field label="Email" name="email" type="email" required placeholder="you@example.com" /></div>
            <div className="reveal sm:col-span-2">
              <Field label="Subject" name="subject" type="text" required placeholder="Admission inquiry" />
            </div>
            <label className="reveal block sm:col-span-2">
              <span className="block text-[0.65rem] tracking-[0.25em] uppercase text-muted-foreground mb-2">Message</span>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell us a little about your child and what you're looking for…"
                className="w-full bg-transparent border-0 border-b border-border focus:border-accent focus:outline-none py-3 text-foreground placeholder:text-muted-foreground/50 transition-colors resize-none"
              />
            </label>
          </div>
          <div className="mt-10">
            <Button
              type="submit"
              disabled={sending}
              className="shimmer bg-primary hover:bg-primary-glow text-primary-foreground rounded-none h-12 px-10 tracking-[0.18em] uppercase text-xs transition-transform duration-500 hover:-translate-y-0.5"
            >
              {sending ? "Sending…" : "Send Message"}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
};
