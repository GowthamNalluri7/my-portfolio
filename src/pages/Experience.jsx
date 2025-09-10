const roles = [
  {
    where: "FIS Global",
    title: "Software Engineer",
    when: "Mar 2021 – Jun 2023",
    bullets: [
      "Built REST APIs in Spring Boot and optimized SQL queries.",
      "Improved code quality with tests and SonarQube; reduced bugs pre-release.",
      "Collaborated with frontend & mentored interns.",
    ],
  },
  // add part-time roles or internships…
];

export default function Experience() {
  return (
    <section>
      <h1 className="text-3xl font-semibold mb-6">Experience</h1>
      <div className="space-y-6">
        {roles.map((r) => (
          <div key={r.where} className="rounded-lg border border-white/10 p-5">
            <div className="flex items-center justify-between">
              <div className="text-xl font-medium">
                {r.title} • {r.where}
              </div>
              <div className="text-sm text-white/70">{r.when}</div>
            </div>
            <ul className="list-disc pl-5 mt-3 space-y-1">
              {r.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
