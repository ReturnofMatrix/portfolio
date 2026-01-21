import SkillCard from './SkillCard';

export default function Skills() {
  return (
    <section className="border-t border-gray-800 px-6 py-16 sm:px-12 sm:py-20">
      <h2 className="text-3xl font-bold mb-8 sm:text-4xl sm:mb-10">Skills</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
        <SkillCard title="Languages" items={["Java", "JavaScript", "Python"]} />
        <SkillCard title="Frameworks" items={["ReactJS", "NodeJS", "Express"]} />
        <SkillCard title="Databases" items={["MongoDB", "PostgreSQL", "SQL Server", "MySQL"]} />
        <SkillCard title="Tools" items={["Git", "GitHub", "AWS", "VS Code"]} />
      </div>
    </section>
  );
}