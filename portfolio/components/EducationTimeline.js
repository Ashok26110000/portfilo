import { GraduationCap } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function EducationTimeline({ items }) {
  return (
    <div className="relative pl-14 md:pl-16">
      <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-accent via-white/10 to-transparent md:left-[23px]" />

      <div className="space-y-10">
        {items.map((item, i) => (
          <Reveal key={item.degree} delay={i * 0.1}>
            <div className="relative">
              <div className="absolute -left-14 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-base-900 text-accent-light md:-left-16">
                <GraduationCap size={18} />
              </div>

              <div className="card p-6 md:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold text-white">
                    {item.degree}
                  </h3>
                  <span className="tech-chip">{item.duration}</span>
                </div>
                <p className="mt-1 text-sm font-medium text-accent-light">
                  {item.institution}
                </p>
                <p className="text-xs text-ink-700">{item.location}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">
                  {item.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.highlights.map((h) => (
                    <span key={h} className="tech-chip">{h}</span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
