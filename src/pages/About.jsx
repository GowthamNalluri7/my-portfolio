import { motion } from "framer-motion";
import { Code2, Cloud, Rocket, Send } from "lucide-react";

const summary = `
Entry-level Software Developer with academic and internship experience in full-stack
development using Java, Python, and SQL. Strong in OOP, data structures, algorithms,
multithreading, and RESTful APIs. Comfortable with Git and Agile workflows.
Passionate about building scalable, efficient systems with clean, human-friendly UIs.
`;

const skills = [
  "Java",
  "Python",
  "JavaScript",
  "TypeScript",
  "React",
  "Spring Boot",
  "HTML/CSS",
  "SQL",
  "Object-Oriented Design",
  "Data Structures",
  "Algorithms",
  "Multithreading",
  "Git",
  "GitHub",
  "Kubernetes",
  "Docker",
  "Postman",
  "Jira",
  "VSCode",
  "MySQL",
  "PostgreSQL",
  "AWS",
  "Azure",
  "Node.js",
  "RESTful APIs",
  "JSON",
  "Unit Testing (Jest, JUnit)",
  "Debugging Tools",
  "Performance Optimization",
];

const highlights = [
  {
    icon: <Code2 className="size-5" />,
    title: "Code with Impact",
    text: "I enjoy creating solutions that people actually use — from hospital bed apps to scalable e-commerce APIs.",
  },
  {
    icon: <Cloud className="size-5" />,
    title: "Cloud & DevOps Ready",
    text: "Skilled in modern workflows with GitHub, Docker, Jenkins, and cloud platforms like Azure & AWS.",
  },
  {
    icon: <Rocket className="size-5" />,
    title: "Growth Mindset",
    text: "Always open to challenges, quick at learning new tech — like picking up Spring Boot at FIS Global in record time.",
  },
];

export default function About() {
  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        {/* Title */}
        <motion.h1
          className="text-3xl md:text-4xl font-semibold tracking-tight"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          About <span className="text-indigo-300">Gowtham</span>
        </motion.h1>

        {/* Summary card */}
        <motion.div
          className="mt-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-6 md:p-8"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <p className="text-white/90 leading-relaxed whitespace-pre-line">
            {summary.trim()}
          </p>

          <div className="mt-6 flex gap-3">
            <a
              href="/Gowtham_Resume.pdf"
              target="_blank"
              className="bg-white text-black px-4 py-2 rounded-full text-sm shadow hover:-translate-y-0.5 transition"
            >
              Download Resume
            </a>
            <a
              href="/contact"
              className="border border-white/30 px-4 py-2 rounded-full text-sm hover:bg-white/10 transition inline-flex items-center gap-1"
            >
              <Send className="size-4" /> Contact
            </a>
          </div>
        </motion.div>

        {/* Highlights */}
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 hover:bg-white/[0.07] transition hover:-translate-y-1"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + i * 0.05 }}
            >
              <div className="flex items-center gap-3">
                <div className="grid place-items-center size-9 rounded-xl bg-white/10 border border-white/15 text-indigo-200">
                  {h.icon}
                </div>
                <div className="font-medium">{h.title}</div>
              </div>
              <p className="mt-3 text-white/80 text-sm leading-relaxed">
                {h.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Skills (chips) */}
        <motion.div
          className="mt-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <div className="mb-4 text-sm uppercase tracking-widest text-white/60">
            Skills
          </div>

          <div className="flex flex-wrap gap-3">
            {skills.map((s) => (
              <span
                key={s}
                className="chip inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/90 hover:bg-white/10 hover:-translate-y-0.5 transition"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-300" />
                {s}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
