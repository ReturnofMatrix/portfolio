export default function Hero() {
  return (
    <section id="hero" className="h-screen flex flex-col justify-center items-start px-12">
      <h1 className="text-6xl font-bold mb-4">Roshan Bhogan</h1>
      <h2 className="text-2xl mb-6 text-gray-300">Full-Stack Developer (MERN + Java)</h2>
      <p className="max-w-xl text-gray-400 mb-8 text-lg">
        A focused engineer who builds real-world applications with strong backend logic,
        clean UI, and scalable architecture.
      </p>
      <div className="flex gap-4">

        <a href="#contact" className="px-6 py-3 border border-white rounded-lg font-semibold">
          Contact Me
        </a>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-sm text-gray-500 uppercase tracking-widest">Scroll</span>
        <a href="#projects">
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