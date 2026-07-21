import SectionHeading from "@/components/SectionHeading";
import SkillBar from "@/components/SkillBar";
import Reveal from "@/components/Reveal";
import { skillCategories } from "@/data/skills";

export const metadata = {
  title: "Skills | Harish",
  description:
    "Technical skills of Harish: Python, JavaScript, React.js, Django, HTML, CSS, Tailwind CSS, MySQL, Git, GitHub, and REST API.",
};

export default function SkillsPage() {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I use to build end-to-end products"
          description="A blend of AI, backend, and frontend skills that let me take a product from a trained model to a polished, responsive interface."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {skillCategories.map((cat, i) => (
            <Reveal key={cat.label} delay={i * 0.08} className="card p-6 md:p-8">
              <p className="eyebrow mb-6">{cat.label}</p>
              <div className="space-y-6">
                {cat.skills.map((s) => (
                  <SkillBar key={s.name} name={s.name} level={s.level} />
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="card mt-8 p-6 md:p-8">
          <p className="eyebrow mb-5">Always Learning</p>
          <p className="max-w-2xl text-sm leading-relaxed text-ink-500">
            Technology moves fast, especially in AI. Alongside these core
            skills, I&apos;m continuously exploring deep learning
            architectures, cloud deployment, and modern frontend patterns to
            keep building better, faster, and smarter applications.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
