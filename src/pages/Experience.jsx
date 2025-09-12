import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";

/* ---------- DATA ---------- */
const experiences = [
  {
    id: "core-providers",
    role: "Software Engineer Intern (Remote)",
    company: "Core Providers",
    location: "Texas, USA",
    start: "Jan 2023",
    end: "Apr 2023",
    bullets: [
      "Contributed to a SPA using React.js (front) and Java Spring Boot (back).",
      "Implemented memory mgmt and namespace migration; added JUnit tests to catch critical bugs.",
      "Designed email alert features for error notifications; improved robustness and user support by 60%.",
      "Owned end-to-end web app flows and Azure cloud hosting; collaborated across teams.",
    ],
    tech: ["React", "Java", "Spring Boot", "JUnit", "Azure", "CI/CD"],
  },
  {
    id: "apssdc",
    role: "Android App Developer Intern (Remote)",
    company: "APSSDC",
    location: "Vijayawada, IN",
    start: "May 2021",
    end: "July 2021",
    bullets: [
      "Built a mobile app for real-time hospital bed availability using Java & Firebase.",
      "Implemented secure auth and optimized DB queries; reduced data retrieval time by 30%.",
      "Resolved 95% of identified issues before deployment; improved reliability and security.",
      "Ran performance testing and debugging to ensure smooth UX.",
    ],
    tech: ["Java", "Firebase", "Android", "Testing", "Performance"],
  },
];

const education = [
  {
    id: "concordia",
    school: "Concordia University",
    degree: "M.Eng in Software Engineering",
    location: "Montreal, QC",
    start: "Sept 2023",
    end: "May 2025",
    logo: "/logos/concordia.png",
    courses: [
      "Programming and Problem Solving",
      "Software Comprehension and Maintenance",
      "Advanced Programming Practices",
      "Software Design Methodologies",
    ],
  },
  {
    id: "srm",
    school: "SRM University",
    degree: "B.Tech in Computer Science",
    location: "Andhra Pradesh, IN",
    start: "June 2019",
    end: "April 2023",
    logo: "/logos/srm.png",
    courses: [
      "Data Structures",
      "Algorithms",
      "Programming",
      "Math",
      "Compilers",
    ],
  },
];

/* ---------- HELPERS ---------- */
const yearOf = (s) => {
  const m = String(s).match(/(20\d{2}|19\d{2})/);
  return m ? Number(m[1]) : null;
};

function SectionHeader({ label, accent = "indigo" }) {
  const ring =
    accent === "teal"
      ? "shadow-[0_0_0_6px_rgba(94,234,212,.25)]"
      : "shadow-[0_0_0_6px_rgba(147,197,253,.25)]";
  const dot = accent === "teal" ? "bg-teal-300" : "bg-indigo-300";
  return (
    <div className="relative pl-12 md:pl-16">
      <div
        className={`absolute left-5 md:left-8 top-1.5 size-3 rounded-full ${dot} ${ring}`}
      />
      <div className="inline-block rounded-full border border-white/15 bg-white/5 backdrop-blur-md px-3 py-1 text-xs tracking-widest uppercase text-white/80">
        {label}
      </div>
    </div>
  );
}

function LogoAvatar({ src, alt, fallback, ring = "ring-white/20" }) {
  return (
    <div className="ml-auto">
      {src ? (
        <img
          src={src}
          alt={alt}
          className={`h-10 w-10 md:h-12 md:w-12 rounded-xl object-contain bg-white/5 ring-1 ${ring} p-1`}
        />
      ) : (
        <div
          className={`h-10 w-10 md:h-12 md:w-12 rounded-xl grid place-items-center bg-white/5 ring-1 ${ring}`}
        >
          <span className="text-xs md:text-sm text-white/80">{fallback}</span>
        </div>
      )}
    </div>
  );
}

/* ---------- PAGE ---------- */
export default function Experience() {
  const sectionRef = useRef(null);
  const itemRefs = useRef({});
  const [activeYear, setActiveYear] = useState(null);
  const [progress, setProgress] = useState(0);

  // Order: Experience (new → old) then Education (new → old)
  const items = useMemo(() => {
    const exp = [...experiences]
      .map((e) => ({
        ...e,
        type: "exp",
        startYear: yearOf(e.start) ?? yearOf(e.end),
      }))
      .sort((a, b) => (b.startYear || 0) - (a.startYear || 0));
    const edu = [...education]
      .map((e) => ({
        ...e,
        type: "edu",
        startYear: yearOf(e.start) ?? yearOf(e.end),
      }))
      .sort((a, b) => (b.startYear || 0) - (a.startYear || 0));
    return [
      { type: "section", id: "sec-exp", label: "Experience", accent: "indigo" },
      ...exp,
      { type: "section", id: "sec-edu", label: "Education", accent: "teal" },
      ...edu,
    ];
  }, []);

  const years = useMemo(() => {
    const set = new Set(
      items
        .filter((i) => i.type !== "section")
        .map((i) => i.startYear)
        .filter(Boolean)
    );
    return Array.from(set).sort((a, b) => b - a);
  }, [items]);

  // Highlight current year on rail
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            const y = en.target.getAttribute("data-year");
            if (y) setActiveYear(Number(y));
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0.2 }
    );
    Object.values(itemRefs.current).forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [items]);

  // section progress bar
  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      const total = rect.height - viewH;
      const passed = Math.min(Math.max(0, -rect.top), total > 0 ? total : 1);
      setProgress(total > 0 ? passed / total : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollToYear = (yr) => {
    const first = items.find((i) => i.type !== "section" && i.startYear === yr);
    if (first && itemRefs.current[first.id]) {
      itemRefs.current[first.id].scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  const accentStyles = (type) => {
    const isEdu = type === "edu";
    return {
      nodeRing: "border-white/20 bg-white/10",
      spine: isEdu
        ? "linear-gradient(180deg, rgba(94,234,212,.25), rgba(94,234,212,.06))"
        : "linear-gradient(180deg, rgba(147,197,253,.25), rgba(147,197,253,.06))",
      chipDot: isEdu ? "bg-teal-300" : "bg-indigo-300",
      cardHover: "hover:bg-white/[0.07]",
      logoRing: isEdu ? "ring-teal-200/30" : "ring-indigo-200/30",
    };
  };

  return (
    <section ref={sectionRef} className="relative py-14 md:py-20">
      {/* progress bar */}
      <div className="fixed left-0 right-0 top-0 h-1.5 bg-white/5 z-20">
        <div
          className="h-full bg-gradient-to-r from-indigo-300 via-teal-300 to-sky-300"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 grid grid-cols-12 gap-6">
        {/* Year Rail */}
        <aside className="col-span-12 md:col-span-3">
          <div className="md:sticky md:top-24">
            <h2 className="text-sm uppercase tracking-widest text-white/60">
              Years
            </h2>
            <div className="relative mt-4 pl-6">
              <div
                className="absolute left-1.5 top-0 bottom-0 w-[2px] rounded-full"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(147,197,253,.7), rgba(147,197,253,.15))",
                }}
              />
              <ul className="space-y-3">
                {years.map((y) => (
                  <li key={y} className="relative">
                    <span
                      className={`absolute -left-[7px] top-1.5 size-3 rounded-full transition
                      ${
                        activeYear === y
                          ? "bg-indigo-300 shadow-[0_0_0_6px_rgba(147,197,253,.25)]"
                          : "bg-white/30"
                      }`}
                    />
                    <button
                      onClick={() => scrollToYear(y)}
                      className={`text-left text-sm transition hover:text-white
                        ${
                          activeYear === y
                            ? "text-white font-medium"
                            : "text-white/70"
                        }`}
                    >
                      {y}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        {/* Timeline */}
        <div className="col-span-12 md:col-span-9 relative">
          {/* default spine */}
          <div
            className="pointer-events-none absolute left-6 md:left-8 top-0 bottom-0 w-[2px]"
            style={{
              background:
                "linear-gradient(180deg, rgba(147,197,253,.25), rgba(147,197,253,.05))",
            }}
          />

          <div className="space-y-8">
            {/* Experience */}
            <SectionHeader label="Experience" accent="indigo" />
            {experiences
              .slice()
              .sort((a, b) => (yearOf(b.start) || 0) - (yearOf(a.start) || 0))
              .map((it) => {
                const S = accentStyles("exp");
                return (
                  <motion.div
                    key={it.id}
                    ref={(el) => (itemRefs.current[it.id] = el)}
                    data-year={yearOf(it.start) || ""}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.45 }}
                    className="relative pl-12 md:pl-16"
                  >
                    {/* node */}
                    <div className="absolute left-5 md:left-8 top-4">
                      <div
                        className={`grid place-items-center size-7 rounded-full ${S.nodeRing}`}
                      >
                        <Briefcase size={16} className="text-indigo-200" />
                      </div>
                    </div>
                    {/* card */}
                    <div
                      className={`rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 md:p-6 ${S.cardHover}`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <div className="text-lg md:text-xl font-semibold">
                              {it.role} • {it.company}
                            </div>
                            <div className="text-sm text-white/60">•</div>
                            <div className="text-sm text-white/70">
                              {it.start} — {it.end}
                            </div>
                            {it.location && (
                              <div className="flex items-center gap-1 text-sm text-white/60">
                                <MapPin size={14} /> {it.location}
                              </div>
                            )}
                          </div>
                          <ul className="mt-3 space-y-1.5 leading-relaxed text-white/90">
                            {it.bullets.map((b, i) => (
                              <li key={i}>• {b}</li>
                            ))}
                          </ul>
                          {it.tech?.length ? (
                            <div className="mt-4 flex flex-wrap gap-2">
                              {it.tech.map((t) => (
                                <span
                                  key={t}
                                  className="chip inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs"
                                >
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full ${S.chipDot}`}
                                  />
                                  {t}
                                </span>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}

            {/* Education */}
            <SectionHeader label="Education" accent="teal" />
            {education
              .slice()
              .sort((a, b) => (yearOf(b.start) || 0) - (yearOf(a.start) || 0))
              .map((it) => {
                const S = accentStyles("edu");
                return (
                  <motion.div
                    key={it.id}
                    ref={(el) => (itemRefs.current[it.id] = el)}
                    data-year={yearOf(it.start) || ""}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.45 }}
                    className="relative pl-12 md:pl-16"
                  >
                    {/* node */}
                    <div className="absolute left-5 md:left-8 top-4">
                      <div
                        className={`grid place-items-center size-7 rounded-full ${S.nodeRing}`}
                      >
                        <GraduationCap size={16} className="text-teal-200" />
                      </div>
                    </div>

                    {/* light teal spine overlay behind this block */}
                    <div
                      className="pointer-events-none absolute left-6 md:left-8 top-0 bottom-0 w-[2px]"
                      style={{ background: S.spine }}
                    />

                    {/* card */}
                    <div
                      className={`rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 md:p-6 ${S.cardHover}`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <div className="text-lg md:text-xl font-semibold">
                              {it.degree} • {it.school}
                            </div>
                            <div className="text-sm text-white/60">•</div>
                            <div className="text-sm text-white/70">
                              {it.start} — {it.end}
                            </div>
                            {it.location && (
                              <div className="flex items-center gap-1 text-sm text-white/60">
                                <MapPin size={14} /> {it.location}
                              </div>
                            )}
                          </div>

                          {/* Key Courses */}
                          {it.courses?.length && (
                            <div className="mt-3">
                              <div className="text-sm text-white/70 mb-1">
                                Key Courses:
                              </div>
                              <ul className="list-disc list-inside text-white/90 text-sm grid sm:grid-cols-2 gap-x-6 gap-y-1">
                                {it.courses.map((c, i) => (
                                  <li key={i}>{c}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>

                        {/* logo */}
                        <LogoAvatar
                          src={it.logo}
                          alt={`${it.school} logo`}
                          fallback={it.school
                            ?.split(" ")
                            .map((w) => w[0])
                            .slice(0, 2)
                            .join("")}
                          ring={S.logoRing}
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
          </div>

          <div className="mt-8 h-12 rounded-xl bg-gradient-to-b from-transparent to-white/5" />
        </div>
      </div>
    </section>
  );
}
