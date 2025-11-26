import SkillCard from './SkillCard';

export default function Skills() {
  return (
    <section className="px-12 py-20 border-t border-gray-800">
      <h2 className="text-4xl font-bold mb-10">Skills</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <SkillCard title="Languages" items={["Java", "JavaScript", "Python"]} />
        <SkillCard title="Frameworks" items={["ReactJS", "NodeJS", "Express"]} />
        <SkillCard title="Databases" items={["MongoDB", "PostgreSQL", "SQL Server", "MySQL"]} />
        <SkillCard title="Tools" items={["Git", "GitHub", "AWS", "VS Code"]} />
      </div>
    </section>
  );
}