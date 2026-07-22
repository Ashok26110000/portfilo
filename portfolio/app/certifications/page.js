import SectionHeading from "@/components/SectionHeading";
import CertificationCard from "@/components/CertificationCard";
import { certifications } from "@/data/certifications";

export const metadata = {
  title: "Certifications | Harish",
  description:
    "Internship certifications earned by Harish as a Trainee Engineer and Full Stack Developer.",
};

export default function CertificationsPage() {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Certifications"
          title="Continuous learning, verified"
          description="Internship certifications reflecting my experience in trainee engineering and full stack development."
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
