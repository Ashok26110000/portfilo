import SectionHeading from "@/components/SectionHeading";
import EducationTimeline from "@/components/EducationTimeline";
import { education } from "@/data/education";

export const metadata = {
  title: "Education | Harish",
  description:
    "Educational background of Harish, including his B.Tech in Information Technology.",
};

export default function EducationPage() {
  return (
    <section className="section">
      <div className="container-page max-w-3xl">
        <SectionHeading
          eyebrow="Education"
          title="Academic background"
          description="My formal education laid the groundwork for the practical, project-driven skills I rely on today."
        />
        <EducationTimeline items={education} />
      </div>
    </section>
  );
}
