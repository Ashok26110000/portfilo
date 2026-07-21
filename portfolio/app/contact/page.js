import { Mail, Github, Linkedin, MapPin } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "Contact | Ashok D",
  description:
    "Get in touch with Ashok D for opportunities, collaborations, or questions about AI and full stack development projects.",
};

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "ashokharish472@gmail.com",
    href: "mailto:ashokharish472@gmail.com",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/Ashok26110000",
    href: "https://github.com/Ashok26110000",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/ashok-d-ab2a2428a",
    href: "https://www.linkedin.com/in/ashok-d-ab2a2428a",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Tamil Nadu, India",
    href: null,
  },
];

export default function ContactPage() {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          description="Have an opportunity, project, or question in mind? I'd love to hear from you — I usually reply within a day."
        />

        <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            {contactLinks.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.08}>
                {c.href ? (
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="card group flex items-center gap-4 p-5 transition-colors hover:border-accent/40"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent-light">
                      <c.icon size={20} />
                    </span>
                    <span>
                      <span className="block text-xs text-ink-700">{c.label}</span>
                      <span className="block text-sm font-medium text-ink-100 group-hover:text-white">
                        {c.value}
                      </span>
                    </span>
                  </a>
                ) : (
                  <div className="card flex items-center gap-4 p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent-light">
                      <c.icon size={20} />
                    </span>
                    <span>
                      <span className="block text-xs text-ink-700">{c.label}</span>
                      <span className="block text-sm font-medium text-ink-100">
                        {c.value}
                      </span>
                    </span>
                  </div>
                )}
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
