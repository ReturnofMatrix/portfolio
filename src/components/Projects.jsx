import Project from './Project';
import SectionHeader from "./SectionHeader";

export default function Projects() {
  return (
    <section className="border-t border-surface-border px-5 py-14 sm:px-12 sm:py-20">
      <SectionHeader
        eyebrow="Builds"
        title="Projects"
        subtitle="A few things I’ve shipped end-to-end."
      />
      <div className="space-y-6 sm:space-y-8">
        <Project
          title="AI Chatbot Dashboard"
          period="Nov 2025 — Jan 2026"
          stack="Java • Spring Boot • Hibernate/JPA • MongoDB • Docker • GitHub Actions"
          highlights={[
            "Designed a layered Spring Boot backend following clean architecture using DTOs and Hibernate ORM.",
            "Developed RESTful APIs for AI conversation management and backend orchestration.",
            "Containerized with Docker and automated CI/CD using GitHub Actions.",
            "Applied object-oriented design principles to build scalable backend services.",
          ]}
        />
        <Project
          title="InstaChat — Full-Stack Social Media Platform"
          period="May 2024 — Dec 2024"
          stack="React.js • Node.js • Express.js • PostgreSQL • Passport.js • Docker"
          highlights={[
            "Built a full-stack social platform using React.js, Express.js and PostgreSQL.",
            "Designed and implemented 15+ RESTful APIs supporting authentication, messaging and social features.",
            "Implemented JWT authentication, Passport.js and role-based authorization.",
            "Dockerized the application using Docker Compose for consistent local development and deployment.",
          ]}
          gitLink="https://github.com/ReturnofMatrix/messagingApp"
        />
      </div>
    </section>
  );
}
