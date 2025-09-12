import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Projects from "./pages/Projects.jsx";
import Experience from "./pages/Experience.jsx";
import Contact from "./pages/Contact.jsx";
import Galaxy from "./components/Galaxy.jsx";
import { Link } from "react-router-dom";

export default function App() {
  const linkBase = "px-4 py-2 rounded-md transition-colors";
  return (
    <div className="min-h-screen text-white font-display">
      {/* background */}
      <Galaxy />

      {/* nav */}
      <header className="sticky top-0 backdrop-blur-md bg-black/30 z-10">
        <nav className="mx-auto max-w-6xl flex items-center justify-between py-3 px-4">
          {/* <div className="text-xl font-semibold tracking-wide">Gowtham.dev</div> */}
          <Link to="/" className="font-bold hover:text-indigo-300 transition">
            Gowtham.dev
          </Link>
          <div className="flex gap-2 text-sm">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `${linkBase} ${
                  isActive ? "bg-white text-black" : "hover:bg-white/10"
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `${linkBase} ${
                  isActive ? "bg-white text-black" : "hover:bg-white/10"
                }`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/projects"
              className={({ isActive }) =>
                `${linkBase} ${
                  isActive ? "bg-white text-black" : "hover:bg-white/10"
                }`
              }
            >
              Projects
            </NavLink>
            <NavLink
              to="/experience"
              className={({ isActive }) =>
                `${linkBase} ${
                  isActive ? "bg-white text-black" : "hover:bg-white/10"
                }`
              }
            >
              Experience
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `${linkBase} ${
                  isActive ? "bg-white text-black" : "hover:bg-white/10"
                }`
              }
            >
              Contact
            </NavLink>
          </div>
        </nav>
      </header>

      {/* pages */}
      <main className="mx-auto max-w-6xl px-4 py-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      {/* footer */}
      <footer className="py-10 text-center text-sm text-white/70">
        © {new Date().getFullYear()} Gowtham • Built with React & Three.js
      </footer>
    </div>
  );
}
