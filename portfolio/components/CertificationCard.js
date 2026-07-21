import { Award } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function CertificationCard({ cert, index = 0 }) {
  return (
    <Reveal delay={index * 0.08}>
      <div className="card group flex items-start gap-4 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent-light transition-colors group-hover:bg-accent/20">
          <Award size={20} />
        </div>
        <div>
          <h3 className="font-display text-base font-semibold leading-snug text-white">
            {cert.title}
          </h3>
          <p className="mt-1 text-sm text-ink-500">{cert.issuer}</p>
          <span className="mt-2 inline-block tech-chip">{cert.date}</span>
        </div>
      </div>
    </Reveal>
  );
}
