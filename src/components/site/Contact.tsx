import { useState } from "react";
import { MapPin, Mail, Phone, Clock, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";

const Field = ({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) => (
  <label className="block">
    <span className="block text-[0.65rem] tracking-[0.25em] uppercase text-muted-foreground/80 mb-3 ml-1 font-bold">{label}</span>
    <input
      {...props}
      style={{ borderWidth: '1px' }}
      className="w-full bg-white border-primary/30 rounded-[4px] px-5 py-4 text-foreground placeholder:text-muted-foreground/30 focus:border-primary focus:ring-1 focus:ring-primary/20 focus:outline-none transition-all duration-300 shadow-sm"
    />
  </label>
);

export const Contact = ({ simple = false }: { simple?: boolean }) => {
  const { toast } = useToast();
  const [sending, setSending] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      (e.target as HTMLFormElement).reset();
      toast({ title: "Message sent", description: "Thank you, our admissions team will be in touch shortly." });
    }, 700);
  };

  const formContent = (
    <form
      onSubmit={onSubmit}
      className={`${simple ? "w-full" : "lg:col-span-8 bg-muted/30 border border-white/50 p-10 md:p-14 rounded-[10px] shadow-2xl reveal reveal-right"}`}
    >
      <div className="grid sm:grid-cols-2 gap-x-6 gap-y-6">
        <div className="reveal">
          <Field label="Parent's Full Name" name="name" type="text" required placeholder="Your name" />
        </div>
        <div className="reveal">
          <Field label="Email Address" name="email" type="email" required placeholder="you@example.com" />
        </div>
        
        <div className="reveal">
          <span className="block text-[0.65rem] tracking-[0.25em] uppercase text-muted-foreground/80 mb-3 ml-1 font-bold">Inquiry Type</span>
          <Select>
            <SelectTrigger 
              style={{ borderWidth: '1px' }}
              className="w-full bg-white border-primary/30 rounded-[4px] h-14 px-5 text-foreground focus:ring-primary/20"
            >
              <SelectValue placeholder="Select purpose" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="admissions">General Admissions</SelectItem>
              <SelectItem value="tour">Schedule a School Tour</SelectItem>
              <SelectItem value="fees">Fee Information</SelectItem>
              <SelectItem value="other">General Inquiry</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="reveal">
          <span className="block text-[0.65rem] tracking-[0.25em] uppercase text-muted-foreground/80 mb-3 ml-1 font-bold">Level of Interest</span>
          <Select>
            <SelectTrigger 
              style={{ borderWidth: '1px' }}
              className="w-full bg-white border-primary/30 rounded-[4px] h-14 px-5 text-foreground focus:ring-primary/20"
            >
              <SelectValue placeholder="Select grade level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="creche">Crèche / Preschool</SelectItem>
              <SelectItem value="lower">Lower Primary</SelectItem>
              <SelectItem value="upper">Upper Primary</SelectItem>
              <SelectItem value="jhs">Junior High School</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="reveal">
          <span className="block text-[0.65rem] tracking-[0.25em] uppercase text-muted-foreground/80 mb-3 ml-1 font-bold">How did you find us?</span>
          <Select>
            <SelectTrigger 
              style={{ borderWidth: '1px' }}
              className="w-full bg-white border-primary/30 rounded-[4px] h-14 px-5 text-foreground focus:ring-primary/20"
            >
              <SelectValue placeholder="Select source" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="referral">Word of Mouth / Referral</SelectItem>
              <SelectItem value="social">Social Media</SelectItem>
              <SelectItem value="search">Search Engine</SelectItem>
              <SelectItem value="billboard">Billboard / Signage</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="reveal">
          <Field label="Child's Current School" name="current_school" type="text" placeholder="Optional" />
        </div>

        <label className="reveal block sm:col-span-2">
          <span className="block text-[0.65rem] tracking-[0.25em] uppercase text-muted-foreground/80 mb-3 ml-1 font-bold">Message / Specific Questions</span>
          <textarea
            name="message"
            required
            rows={4}
            placeholder="Tell us a little more about what you're looking for…"
            style={{ borderWidth: '1px' }}
            className="w-full bg-white border-primary/30 rounded-[4px] px-5 py-4 text-foreground placeholder:text-muted-foreground/30 focus:border-primary focus:ring-1 focus:ring-primary/20 focus:outline-none transition-all duration-300 shadow-sm resize-none"
          />
        </label>
      </div>
      <div className="mt-8">
        <Button
          type="submit"
          disabled={sending}
          className="group flex items-center gap-6 bg-primary hover:bg-primary/90 text-white rounded-full h-14 pl-8 pr-2 py-2 text-[0.7rem] font-bold tracking-[0.2em] uppercase transition-all duration-500 hover:shadow-xl hover:-translate-y-1 w-full sm:w-auto"
        >
          {sending ? "Sending Inquiry…" : "Submit Inquiry"}
          <span className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center transition-all duration-500 group-hover:bg-white group-hover:scale-110">
            <ArrowUpRight className="h-4 w-4 text-white transition-all duration-500 group-hover:text-primary group-hover:rotate-45" strokeWidth={2.5} />
          </span>
        </Button>
      </div>
    </form>
  );

  if (simple) return formContent;

  return (
    <section id="contact" className="py-24 md:py-40 bg-white">
      <div className="container-prose grid lg:grid-cols-12 gap-16 items-start">
        <div className="lg:col-span-4 reveal">
          <p className="text-accent text-[0.7rem] tracking-[0.25em] uppercase font-bold mb-6">Get in Touch</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.05] mb-8">
            Begin the conversation.
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-12 text-lg">
            Our admissions team is here to guide you through every step of joining the RichJane family.
          </p>

          <ul className="space-y-8" data-reveal-stagger="100">
            <li className="reveal flex gap-5 group">
              <div className="h-12 w-12 rounded-[10px] bg-accent/5 flex items-center justify-center border border-accent/10 transition-colors group-hover:bg-accent group-hover:border-accent shrink-0">
                <MapPin className="h-5 w-5 text-accent transition-colors group-hover:text-white" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-[0.62rem] tracking-[0.2em] uppercase text-muted-foreground font-bold mb-1">Address</div>
                <div className="text-foreground/90 font-medium">Katamanso, Greater Accra, Ghana</div>
              </div>
            </li>
            <li className="reveal flex gap-5 group">
              <div className="h-12 w-12 rounded-[10px] bg-accent/5 flex items-center justify-center border border-accent/10 transition-colors group-hover:bg-accent group-hover:border-accent shrink-0">
                <Phone className="h-5 w-5 text-accent transition-colors group-hover:text-white" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-[0.62rem] tracking-[0.2em] uppercase text-muted-foreground font-bold mb-1">Telephone</div>
                <div className="text-foreground/90 font-medium">+233 546 848 062</div>
              </div>
            </li>
          </ul>
        </div>

        {formContent}
      </div>
    </section>
  );
};
