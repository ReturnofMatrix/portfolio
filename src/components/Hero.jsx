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
        <a
        href="/Roshan_Bhogan_Resume.pdf"
        target="_blank"
        className="px-6 py-3 bg-white text-black rounded-lg font-semibold"
        >
        View Resume
        </a>

        <a href="#contact" className="px-6 py-3 border border-white rounded-lg font-semibold">
          Contact Me
        </a>
      </div>
    </section>
  );
}