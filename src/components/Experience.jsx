import SectionHeader from "./SectionHeader";
import GradientCard from "./GradientCard";

function ExperienceItem({ title, company, period, highlights }) {
  return (
    <div className="relative pl-6 sm:pl-8">
      <div className="pointer-events-none absolute left-2.5 top-0 bottom-0 w-px bg-gradient-to-b from-accent-cyan/35 via-surface-border to-transparent sm:left-3" />
      <div className="absolute left-[3px] top-6 h-5 w-5 rounded-full border border-accent-cyan/40 bg-surface shadow-glowCyan ring-gradient sm:left-1.5" />

      <GradientCard>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4 mb-5">
          <div>
            <h3 className="text-xl font-semibold sm:text-2xl">{title}</h3>
            <p className="text-accent-violet italic">{company}</p>
          </div>
          <p className="text-sm text-accent-cyan shrink-0">{period}</p>
        </div>

        <ul className="space-y-2.5 text-gray-300 text-sm sm:text-base leading-relaxed">
          {highlights.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="text-accent-cyan shrink-0 mt-1.5">▸</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </GradientCard>
    </div>
  );
}

export default function Experience() {
  return (
    <section className="border-t border-surface-border px-5 py-14 sm:px-12 sm:py-20">
      <SectionHeader
        eyebrow="Work"
        title="Professional Experience"
        subtitle="Impact-focused highlights from real production systems."
      />
      <div className="space-y-6 sm:space-y-8">
        <ExperienceItem
          title="Full-Stack Developer Intern"
          company="BharatGo (Megapod Techworks Pvt. Ltd.)"
          period="Mar 2026 — Present"
          highlights={[
            "Built an AI-powered vendor analytics chatbot using AWS Lambda and Amazon Bedrock Converse API with tool-calling, integrating Amazon Nova and Claude Haiku LLMs to answer natural language business analytics queries.",
            "Audited and optimized AWS Lambda AI workflows, removing a redundant image-generation call from a production marketing pipeline to cut monthly infrastructure costs by ~90%.",
            "Developed and debugged production features across a multi-tenant Shopify-style SaaS platform using Next.js, React, Node.js, Express.js and PostgreSQL.",
            "Diagnosed and resolved production issues involving Redux state management, asynchronous API communication, PostgreSQL queries and dynamic UI rendering.",
            "Deployed and managed cloud infrastructure using AWS EC2, Lambda, S3, RDS, Amplify, ACM and Secrets Manager within a production environment.",
            "Collaborated in Agile development, code reviews, Git workflows and production troubleshooting to deliver reliable software releases.",
          ]}
        />
      </div>
    </section>
  );
}
