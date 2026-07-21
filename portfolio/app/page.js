import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import SkillBar from "@/components/SkillBar";
import { projects } from "@/data/projects";
import { allSkills } from "@/data/skills";

const stats = [
  { value: "2+", label: "Years of Hands-on Building" },
  { value: "2", label: "Flagship Projects Shipped" },
  { value: "10+", label: "Technologies Mastered" },
  { value: "100%", label: "Committed to Clean Code" },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Stats strip */}
      <section className="border-y border-white/[0.06] bg-base-950/40">
        <div className="container-page grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="text-center md:text-left">
              <p className="font-display text-3xl font-semibold text-white">{s.value}</p>
              <p className="mt-1 text-sm text-ink-500">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* About teaser */}
      <section className="section">
        <div className="container-page grid gap-12 md:grid-cols-2 md:items-center">
          <Reveal>
            <p className="eyebrow mb-3">About Me</p>
            <h2 className="font-display text-3xl font-semibold text-white md:text-4xl">
              Turning ideas into intelligent, working software.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-500">
              I&apos;m a fresher AI &amp; Full Stack Developer from Tamil Nadu,
              India, driven by curiosity and a hands-on love for building. I
              enjoy taking a problem apart, understanding it deeply, and
              shipping a solution that actually works — whether that&apos;s a
              CNN model detecting plant disease or a full e-commerce platform
              from scratch.
            </p>
            <Link href="/about" className="mt-6 inline-flex items-center gap-2 font-medium text-accent-light hover:text-white">
              Read my full story <ArrowUpRight size={16} />
            </Link>
          </Reveal>

          <Reveal delay={0.15} className="card p-6 md:p-8">
            <p className="eyebrow mb-5">Core Skills</p>
            <div className="space-y-5">
              {allSkills.slice(0, 5).map((s) => (
                <SkillBar key={s.name} name={s.name} level={s.level} />
              ))}
            </div>
            <Link href="/skills" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink-300 hover:text-white">
              View all skills <ArrowUpRight size={14} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Featured projects */}
      <section className="section bg-base-950/40 border-y border-white/[0.06]">
        <div className="container-page">
          <SectionHeading
            eyebrow="Featured Work"
            title="Projects that solve real problems"
            description="A closer look at two projects where AI and full-stack engineering come together."
          />
          <div className="grid gap-8 md:grid-cols-2">
            {projects.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <Reveal className="container-page">
          <div className="card relative overflow-hidden p-10 text-center md:p-16">
            <div className="pointer-events-none absolute inset-0 bg-grid-glow" />
            <div className="relative">
              <h2 className="font-display text-3xl font-semibold text-white md:text-4xl">
                Let&apos;s build something intelligent together.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-ink-500">
                Open to internships, full-time roles, and collaborative
                projects in AI and full stack development.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link href="/contact" className="btn-primary">
                  Contact Me <ArrowUpRight size={16} />
                </Link>
                <Link href="/projects" className="btn-secondary">
                  See All Projects
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
