import Hero from "./Hero";
import Skills from "./Skills";
import Projects from "./Projects";
import About from "./About";
import Contact from "./Contact";

export default function MainContent() {
  return (
    <main className="flex-1 overflow-y-auto">
      <section id="hero"><Hero /></section>
      <section id="skills"><Skills /></section>
      <section id="projects"><Projects /></section>
      <section id="about"><About /></section>
      <section id="contact"><Contact /></section>
    </main>
  );
}
