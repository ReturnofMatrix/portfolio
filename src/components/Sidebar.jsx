import { useEffect, useState } from "react";

export default function Sidebar() {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  useEffect(() => {
    if (!isMobileNavOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsMobileNavOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobileNavOpen]);

  return (
    <>
      {/* Mobile top bar */}
      <header className="sticky top-0 z-40 border-b border-gray-800 bg-black/90 backdrop-blur md:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="min-w-0">
            <p className="truncate text-base font-semibold">Roshan Bhogan</p>
            <p className="truncate text-sm text-gray-400">Full-Stack Developer</p>
          </div>

          <button
            type="button"
            className="rounded-lg border border-gray-700 px-3 py-2 text-sm"
            onClick={() => setIsMobileNavOpen((v) => !v)}
            aria-expanded={isMobileNavOpen}
            aria-controls="mobile-nav"
          >
            Menu
          </button>
        </div>

        {isMobileNavOpen && (
          <div id="mobile-nav" className="border-t border-gray-800 px-4 py-3">
            <nav className="space-y-3 text-base">
              <a href="#hero" className="block hover:text-gray-300" onClick={() => setIsMobileNavOpen(false)}>
                Home
              </a>
              <a href="#skills" className="block hover:text-gray-300" onClick={() => setIsMobileNavOpen(false)}>
                Skills
              </a>
              <a href="#projects" className="block hover:text-gray-300" onClick={() => setIsMobileNavOpen(false)}>
                Projects
              </a>
              <a href="#about" className="block hover:text-gray-300" onClick={() => setIsMobileNavOpen(false)}>
                About
              </a>
              <a href="#contact" className="block hover:text-gray-300" onClick={() => setIsMobileNavOpen(false)}>
                Contact
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-72 border-r border-gray-800 p-8 md:block">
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
    </>
  );
}
