import Link from "next/link";
import { ArrowUpRight, Sparkles, Code2, Brain } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export const metadata = {
  title: "About | Harish",
  description:
    "Learn more about Harish, a fresher AI & Full Stack Developer from Tamil Nadu, India, passionate about solving real-world problems through technology.",
};

const pillars = [
  {
    icon: Brain,
    title: "AI-First Thinking",
    text: "I approach problems by asking where machine learning can genuinely add intelligence — not just where it can be bolted on.",
  },
  {
    icon: Code2,
    title: "Full Stack Craftsmanship",
    text: "From Django APIs to React interfaces, I care about writing code that's clean, maintainable, and easy for a team to build on.",
  },
  {
    icon: Sparkles,
    title: "Real-World Focus",
    text: "Every project I build starts from an actual problem — a farmer needing faster diagnosis, a shop needing to sell online.",
  },
];

export default function AboutPage() {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="About Me"
          title="Hi, I'm Ashok D — nice to meet you."
        />

        <div className="grid gap-14 md:grid-cols-[1fr_1fr]">
          <Reveal className="space-y-5 text-base leading-relaxed text-ink-300">
            <p>
              I&apos;m a fresher AI &amp; Full Stack Developer based in Tamil
              Nadu, India, with a genuine passion for building technology that
              solves real problems. My journey started with curiosity about
              how machines can learn from data, and it grew into a broader
              love for turning ideas into complete, working software —
              from the model that powers a feature to the interface people
              actually use.
            </p>
            <p>
              During my B.Tech in Information Technology, I focused on
              strengthening my fundamentals in Python, data structures, and
              machine learning, while also getting hands-on with full stack
              development using Django and React. I like to learn by
              building: instead of only studying concepts, I take them
              straight into projects, which is how ideas like an AI-powered
              plant disease detector and a full e-commerce platform came to
              life.
            </p>
            <p>
              What excites me most about software is the moment a system
              designed on paper actually works end-to-end — the model
              predicts correctly, the API responds instantly, and the
              interface feels effortless to use. As a fresher, I bring energy,
              adaptability, and a strong foundation, and I&apos;m looking for
              a team where I can keep growing while contributing to
              meaningful, real-world products.
            </p>
            <p>
              Outside of coding, I spend time exploring new AI research,
              contributing to personal projects on GitHub, and sharpening my
              problem-solving skills through consistent practice.
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-medium text-accent-light hover:text-white"
            >
              Let&apos;s work together <ArrowUpRight size={16} />
            </Link>
          </Reveal>

          <div className="space-y-5">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1}>
                <div className="card flex gap-4 p-6">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent-light">
                    <p.icon size={20} />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-white">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-500">
                      {p.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.3} className="card p-6">
              <p className="eyebrow mb-4">Quick Facts</p>
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-white/[0.06] pb-3">
                  <dt className="text-ink-500">Location</dt>
                  <dd className="text-ink-100">Tamil Nadu, India</dd>
                </div>
                <div className="flex justify-between border-b border-white/[0.06] pb-3">
                  <dt className="text-ink-500">Role</dt>
                  <dd className="text-ink-100">AI &amp; Full Stack Developer</dd>
                </div>
                <div className="flex justify-between border-b border-white/[0.06] pb-3">
                  <dt className="text-ink-500">Education</dt>
                  <dd className="text-ink-100">B.Tech, Information Technology</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-500">Status</dt>
                  <dd className="text-cyan">Open to opportunities</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
