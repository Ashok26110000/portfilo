import SectionHeading from "@/components/SectionHeading";
import CertificationCard from "@/components/CertificationCard";
import { certifications } from "@/data/certifications";

export const metadata = {
  title: "Certifications | Harish",
  description:
    "Certifications earned by Harish in Python, Machine Learning, Django, React, and related technologies.",
};

export default function CertificationsPage() {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Certifications"
          title="Continuous learning, verified"
          description="Courses and certifications I've completed to strengthen my foundation across AI and full stack development."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <CertificationCard key={cert.title} cert={cert} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
