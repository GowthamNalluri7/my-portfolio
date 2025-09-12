import { useRef } from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "WarZone – Computer Gameplay",
    period: "Java • Spring • Maven • CI/CD",
    bullets: [
      "Interactive strategy gameplay with AI-driven decisions.",
      "Cloud observability for performance & latency tracking.",
      "Applied Observer/Adapter/Strategy design patterns.",
    ],
    tech: ["Java", "Spring", "Maven", "CI/CD", "Design Patterns"],
    image: "/projects/warzone.png",
    code: "https://github.com/GowthamNalluri7/WarZone",
    demo: "",
  },
  {
    title: "Fuel Station Management System",
    period: "Python • Django • SQL • K8s • Docker",
    bullets: [
      "Scalable web app for station inventory & sales with real-time metrics.",
      "Kubernetes + Docker for containerized deployment & HA.",
      "Automated logging/alerts; optimized SQL queries.",
    ],
    tech: ["Python", "Django", "SQL", "Docker", "Kubernetes"],
    image: "/projects/fuel-station.png",
    code: "https://github.com/GowthamNalluri7/",
    demo: "",
  },
  {
    title: "Meble – Furniture App",
    period: "Java • React • Android Studio",
    bullets: [
      "Mobile app to browse & purchase furniture; secure payments & 3rd-party APIs.",
      "Wish lists & personalization to boost engagement.",
      "Thorough testing & debugging for smooth UX.",
    ],
    tech: ["Java", "React", "Android"],
    image: "/projects/meble.png",
    code: "https://github.com/GowthamNalluri7/",
    demo: "",
  },
  {
    title: "Netflix Clone",
    period: "React • Vite • TMDB • Firebase",
    bullets: [
      "Auth (Firebase), categorized lists from TMDB, responsive UI.",
      "Reusable components, clean modular code.",
    ],
    tech: ["React", "TMDB", "Firebase", "Vite"],
    image: "/projects/netflix.png",
    code: "https://github.com/GowthamNalluri7/Netflix_Clone",
    demo: "",
  },
  {
    title: "Travel Companion App",
    period: "Android • Context-aware recommendations",
    bullets: [
      "Personalized travel ideas using real-time location, time & weather.",
      "Dynamic logic adapts to user conditions; clean UI.",
    ],
    tech: ["Java", "Android"],
    image: "/projects/travel.jpeg",
    code: "https://github.com/GowthamNalluri7/TravelCompanion",
    demo: "",
  },
];

// 3D tilt on mouse
function useTilt() {
  const ref = useRef(null);
  const onMove = (e) => {
    const card = ref.current;
    if (!card) return;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width; // 0..1
    const py = (e.clientY - r.top) / r.height; // 0..1
    const rotateY = (px - 0.5) * 14; // left/right
    const rotateX = (0.5 - py) * 14; // up/down
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    // move the image/parallax via CSS translateZ handled by .tilt-img
  };
  const onLeave = () => {
    const card = ref.current;
    if (card) card.style.transform = "rotateX(0deg) rotateY(0deg)";
  };
  return { ref, onMove, onLeave };
}

function ProjectCard({ p }) {
  const tilt = useTilt();

  const clickTarget = p.code || p.demo || "#";

  return (
    <a
      href={clickTarget}
      target="_blank"
      rel="noreferrer"
      className="block tilt-wrap group cursor-pointer"
      aria-label={`${p.title} – open ${p.code ? "GitHub" : "link"}`}
    >
      <div
        ref={tilt.ref}
        onMouseMove={tilt.onMove}
        onMouseLeave={tilt.onLeave}
        className="tilt rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-5 md:p-6"
      >
        <div className="grid md:grid-cols-12 gap-5 md:gap-6 items-center">
          {/* Left: text */}
          <div className="md:col-span-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-300" />
              <h3 className="text-2xl font-semibold">{p.title}</h3>
            </div>
            <div className="mt-2 text-white/70 text-sm">{p.period}</div>

            <ul className="mt-4 text-white/85 space-y-1.5">
              {p.bullets.map((b, i) => (
                <li key={i} className="leading-relaxed">
                  • {b}
                </li>
              ))}
            </ul>

            {/* tech chips */}
            <div className="mt-4 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="chip inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs md:text-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-300" />
                  {t}
                </span>
              ))}
            </div>

            {/* small actions */}
            <div className="mt-4 flex gap-2 text-sm">
              {p.code && (
                <span className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1 bg-white/5">
                  <Github size={16} /> Code
                </span>
              )}
              {p.demo && (
                <span className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1 bg-white/5">
                  <ExternalLink size={16} /> Demo
                </span>
              )}
            </div>
          </div>

          {/* Right: image with parallax depth */}
          <div className="md:col-span-6">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black/30">
              <img
                src={p.image}
                alt={`${p.title} screenshot`}
                className="tilt-img block w-full h-full object-cover"
                style={{ minHeight: 220 }}
                loading="lazy"
              />
              {/* subtle gradient stroke */}
              <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/15" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-indigo-300/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </div>
      </div>
    </a>
  );
}

export default function Projects() {
  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <motion.h1
          className="text-3xl md:text-4xl font-semibold tracking-tight"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Projects
        </motion.h1>

        <div className="mt-8 space-y-6">
          {projects.map((p) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <ProjectCard p={p} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
