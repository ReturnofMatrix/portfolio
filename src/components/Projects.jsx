import Project from './Project';

export default function Projects() {
  return (
    <section className="border-t border-gray-800 px-6 py-16 sm:px-12 sm:py-20">
      <h2 className="text-3xl font-bold mb-8 sm:text-4xl sm:mb-10">Projects</h2>
      <div className="space-y-8 sm:space-y-12">
        <Project
          title="InstaChat SPA (Social Media Site)"
          stack="ReactJS • Express • NodeJS • PostgreSQL"
          description="A social platform enabling posting, commenting, saving content, and user interaction. Implemented PassportJS for secure authentication and built scalable backend APIs, improving system design and real-world application workflows."
          gitLink="https://github.com/ReturnofMatrix/messagingApp"
        />
        <Project
          title="Where's Waldo – Photo Tagging Game"
          stack="React • Express • MongoDB • Tailwind"
          description="A real-time image finder game with timer, leaderboard, and coordinate-based hit detection. Includes Prisma/Postgres models for sessions, server validation for clicks, and persistent leaderboard with instant restart flow."
          gitLink="https://github.com/ReturnofMatrix/whereIsWaldo"
        />
        <Project
          title="Inventory Management System"
          stack="NodeJS • Express • MySQL"
          description="Business management system for products, suppliers, and orders. Simplified stock workflows and CRUD operations, strengthening backend architecture and enterprise workflow understanding."
          gitLink="https://github.com/ReturnofMatrix/inventory"
        />
      </div>
    </section>
  );
}