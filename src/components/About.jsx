import SectionHeader from "./SectionHeader";

export default function About() {
  return (
    <section className="border-t border-surface-border px-5 py-14 sm:px-12 sm:py-20">
      <SectionHeader
        eyebrow="About"
        title="Professional Summary"
        subtitle="A quick snapshot of what I build and what I’m strongest at."
      />

      <p className="max-w-3xl text-gray-300 text-base leading-relaxed sm:text-lg">
        Full-Stack Developer with hands-on experience building scalable web applications using the{" "}
        <span className="text-accent-cyan font-semibold">PERN</span> stack (PostgreSQL, Express.js, React.js, Node.js),{" "}
        <span className="text-accent-violet font-semibold">Next.js</span> and{" "}
        <span className="text-accent-cyan font-semibold">AWS</span>. Experienced in designing cloud-native backend
        systems, RESTful APIs and AI-powered applications using{" "}
        <span className="text-accent-violet font-semibold">Amazon Bedrock</span> and Large Language Models (LLMs), with
        additional backend experience in{" "}
        <span className="text-accent-amber font-semibold">Java</span> and{" "}
        <span className="text-accent-amber font-semibold">Spring Boot</span>. Strong foundation in Data Structures &amp;
        Algorithms, Object-Oriented Programming, SQL and system design fundamentals.
      </p>
    </section>
  );
}
