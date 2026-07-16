import SkillCard from './SkillCard';
import SectionHeader from "./SectionHeader";

const skillGroups = [
  {
    title: "Languages",
    items: ["Java", "JavaScript", "TypeScript", "Python", "SQL"],
  },
  {
    title: "Computer Science",
    items: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems"],
  },
  {
    title: "Frontend",
    items: ["React.js", "Next.js", "Redux Toolkit", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "Spring Boot", "Hibernate/JPA", "RESTful APIs", "JWT Authentication"],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Redis"],
  },
  {
    title: "Cloud & DevOps",
    items: ["AWS (EC2, Lambda, S3, RDS, Amplify, ACM, Bedrock)", "Docker", "Git", "GitHub Actions (CI/CD)"],
  },
  {
    title: "AI / ML",
    items: ["LLM Integrations", "Amazon Bedrock", "Amazon Nova", "Prompt Engineering", "Tool Calling", "AI Agents"],
  },
  {
    title: "Testing",
    items: ["JUnit", "Mockito", "Jest"],
  },
];

export default function Skills() {
  return (
    <section className="border-t border-surface-border px-5 py-14 sm:px-12 sm:py-20">
      <SectionHeader
        eyebrow="Toolkit"
        title="Technical Skills"
        subtitle="Languages, frameworks and systems I’m comfortable shipping with."
      />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
        {skillGroups.map((group) => (
          <SkillCard key={group.title} title={group.title} items={group.items} />
        ))}
      </div>
    </section>
  );
}
