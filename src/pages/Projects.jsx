const projects = [
  {
    title: "Netflix Clone",
    stack: "React, TMDB API, Firebase",
    link: "https://github.com/yourname/netflix-clone",
    blurb: "Browse, search, and stream-like UI with auth & Firestore.",
  },
  {
    title: "E-Commerce API",
    stack: "Java, Spring Boot, JPA, MySQL",
    link: "https://github.com/yourname/ecom-api",
    blurb: "Catalog, cart, orders, file uploads; CI with Jenkins.",
  },
  // add more…
];

export default function Projects() {
  return (
    <section>
      <h1 className="text-3xl font-semibold mb-6">Projects</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <a
            key={p.title}
            href={p.link}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-white/10 p-5 hover:bg-white/5"
          >
            <div className="text-xl font-medium">{p.title}</div>
            <div className="text-sm text-white/70 mt-1">{p.stack}</div>
            <p className="mt-3 text-white/90">{p.blurb}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
