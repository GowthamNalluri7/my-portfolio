import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

const rotatingSubtitles = [
  "Software Developer",
  "Recent Grad",
  "Java • Python • React",
];

export default function Home() {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");

  // typing subtitle
  useEffect(() => {
    const target = rotatingSubtitles[idx % rotatingSubtitles.length];
    let i = 0;
    setText("");
    const typer = setInterval(() => {
      i++;
      setText(target.slice(0, i));
      if (i === target.length) {
        clearInterval(typer);
        setTimeout(() => setIdx((v) => v + 1), 1200);
      }
    }, 40);
    return () => clearInterval(typer);
  }, [idx]);

  return (
    <section className="py-20 md:py-28">
      <div className="grid md:grid-cols-12 gap-8 items-center">
        {/* Left side: intro */}
        <div className="md:col-span-7">
          <p className="text-indigo-300/80 uppercase tracking-widest text-xs">
            I prefer under the waves, but if I’m dry, I code
          </p>

          <h1 className="mt-4 text-5xl md:text-7xl font-extrabold tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-sky-300 to-white/90">
              Gowtham&nbsp;Nalluri
            </span>
          </h1>

          <motion.h2
            className="mt-3 text-2xl md:text-3xl text-white/90 min-h-[2.25rem]"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {text}
            <span className="ml-0.5 inline-block w-3 h-6 align-[-3px] bg-white/80 animate-pulse" />
          </motion.h2>

          {/* Buttons + socials */}
          <div className="mt-8 flex flex-wrap gap-3 items-center">
            <a
              href="/Gowtham_Resume.pdf"
              target="_blank"
              className="bg-white text-black px-5 py-2 rounded-full shadow hover:-translate-y-0.5 transition"
            >
              Download Resume
            </a>
            <a
              href="/contact"
              className="border border-white/30 px-5 py-2 rounded-full hover:bg-white/10 transition"
            >
              Contact Me
            </a>
            <div className="flex items-center gap-3 ml-2">
              <a
                href="https://github.com/GowthamNalluri7"
                target="_blank"
                className="p-2 rounded-full bg-white/5 hover:bg-white/10"
              >
                <Github size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/gowtham-nalluri"
                target="_blank"
                className="p-2 rounded-full bg-white/5 hover:bg-white/10"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="mailto:gowthamnalluri57@gmail.com"
                className="p-2 rounded-full bg-white/5 hover:bg-white/10"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Right side: photo */}
        <motion.div
          className="md:col-span-5 flex justify-center md:justify-end"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md">
            <img
              src="/me.jpg"
              alt="Gowtham"
              className="h-full w-full object-cover"
            />
            <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/15" />
          </div>
        </motion.div>
      </div>

      {/* floating contact pill */}
      <a
        href="/contact"
        className="fixed right-4 bottom-6 md:right-8 md:bottom-8 rounded-full px-4 py-2 border border-white/30 bg-black/30 backdrop-blur-md hover:bg-white/10 transition"
      >
        Let’s talk →
      </a>
    </section>
  );
}
