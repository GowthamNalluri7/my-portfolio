export default function Home() {
  return (
    <section className="py-24 md:py-32">
      <p className="text-indigo-300 uppercase tracking-widest text-xs">
        I prefer under the waves, but if I’m dry, I code
      </p>
      <h1 className="mt-4 text-5xl md:text-7xl font-bold tracking-tight">
        Gowtham <span className="text-indigo-300">Nalluri</span>
      </h1>
      <h2 className="mt-3 text-2xl md:text-3xl text-white/90">
        Software Developer
      </h2>

      <div className="mt-8 flex gap-3">
        <a
          href="/Teja_Resume.pdf"
          className="bg-white text-black px-5 py-2 rounded-md"
        >
          Download Resume
        </a>
        <a
          href="/contact"
          className="border border-white/40 px-5 py-2 rounded-md hover:bg-white/10"
        >
          Contact Me
        </a>
      </div>
    </section>
  );
}
