export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center px-6 py-16 sm:px-12">
      <h1 className="text-4xl font-bold mb-3 sm:text-6xl sm:mb-4">Roshan Bhogan</h1>
      <h2 className="text-lg mb-5 text-gray-300 sm:text-2xl sm:mb-6">Full-Stack Developer (MERN + Java)</h2>
      <p className="max-w-xl text-gray-400 mb-8 text-base sm:text-lg">
        A focused engineer who builds real-world applications with strong backend logic,
        clean UI, and scalable architecture.
      </p>
      <div className="flex flex-wrap gap-4">

        <a href="#contact" className="px-6 py-3 border border-white rounded-lg font-semibold">
          Contact Me
        </a>
      </div>
      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 animate-bounce sm:flex">
        <span className="text-sm text-gray-500 uppercase tracking-widest">Scroll</span>
        <a href="#projects" className="pointer-events-auto">
          <svg 
            className="w-6 h-6 text-gray-400" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth="2" 
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </a>
      </div>
    </section>
  );
}