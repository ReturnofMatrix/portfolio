export default function Sidebar() {
  return (
    <aside className="w-72 h-screen border-r border-gray-800 p-8 sticky top-0">
      <h1 className="text-3xl font-bold mb-2">Roshan Bhogan</h1>
      <p className="text-gray-400 mb-8">Full-Stack Developer</p>

      <nav className="space-y-4 text-lg">
        <a href="#hero" className="block hover:text-gray-300">➤ Home</a>
        <a href="#skills" className="block hover:text-gray-300">➤ Skills</a>
        <a href="#projects" className="block hover:text-gray-300">➤ Projects</a>
        <a href="#about" className="block hover:text-gray-300">➤ About</a>
        <a href="#contact" className="block hover:text-gray-300">➤ Contact</a>
      </nav>
    </aside>
  );
}
