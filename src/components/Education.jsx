import SectionHeader from "./SectionHeader";
import GradientCard from "./GradientCard";

function EducationItem({ degree, institution, period }) {
  return (
    <GradientCard>
      <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div>
          <h3 className="text-lg font-semibold sm:text-xl">{degree}</h3>
          <p className="text-gray-400">{institution}</p>
        </div>
        <p className="text-sm text-accent-cyan shrink-0">{period}</p>
      </div>
    </GradientCard>
  );
}

export default function Education() {
  return (
    <section className="border-t border-surface-border px-5 py-14 sm:px-12 sm:py-20">
      <SectionHeader
        eyebrow="Academics"
        title="Education"
        subtitle="Formal education and degrees."
      />
      <div className="space-y-5 sm:space-y-6">
        <EducationItem
          degree="Master of Computer Applications (MCA)"
          institution="PES University, Bengaluru"
          period="2022 — 2024"
        />
        <EducationItem
          degree="Bachelor of Business Administration (BBA)"
          institution="Jain College, Belgaum"
          period="2019 — 2022"
        />
      </div>
    </section>
  );
}
