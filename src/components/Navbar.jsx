import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import profile from "../assets/ravi1.jpeg";

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Blogs", path: "/blogs" }, // ✅ added
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed w-full top-0 z-50 px-6 md:px-20 py-4 flex justify-between items-center bg-white/5 backdrop-blur-lg border-b border-white/10 text-white">

      {/* LOGO */}
      <Link to="/" className="flex items-center gap-3 group">
        <div className="relative">
          <img
            src={profile}
            alt="Ravi"
            className="w-10 h-10 rounded-full object-cover border-2 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.6)] group-hover:scale-105 transition duration-300"
          />
          <div className="absolute inset-0 rounded-full bg-blue-500 opacity-20 blur-md group-hover:opacity-40 transition"></div>
        </div>

        <h1 className="text-lg md:text-xl font-semibold group-hover:text-blue-400 transition">
          Ravi Peetha
        </h1>
      </Link>

      {/* DESKTOP MENU */}
      <div className="hidden md:flex gap-8 text-sm">
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`relative transition ${
              location.pathname === link.path
                ? "text-white font-semibold"
                : "text-gray-400 hover:text-white"
            }`}
          >
            {link.name}
            <span
              className={`absolute left-0 -bottom-1 h-[2px] bg-blue-500 transition-all ${
                location.pathname === link.path
                  ? "w-full"
                  : "w-0 hover:w-full"
              }`}
            />
          </Link>
        ))}
      </div>

      {/* DESKTOP CTA */}
      <div className="hidden md:flex items-center gap-4">
        {/* <a
          href="/Ravi_Peetha_CV.pdf"
          download
          className="px-4 py-2 border border-white/20 rounded-lg hover:bg-white hover:text-black transition"
        >
          CV
        </a> */}

        <Link to="/contact">
          <button className="px-5 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 hover:scale-105 transition">
            Let’s Talk
          </button>
        </Link>
      </div>

      {/* MOBILE BUTTON */}
      <button
        className="md:hidden text-2xl"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-[#0a0a1a]/95 backdrop-blur-lg border-t border-white/10 flex flex-col items-center gap-6 py-6 md:hidden">

          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={`text-lg ${
                location.pathname === link.path
                  ? "text-white font-semibold"
                  : "text-gray-400"
              }`}
            >
              {link.name}
            </Link>
          ))}

          <a
            href="/Ravi_Peetha_CV.pdf"
            download
            className="px-6 py-2 border rounded-lg"
          >
            Download CV
          </a>

          <Link to="/contact" onClick={() => setMenuOpen(false)}>
            <button className="px-6 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500">
              Let’s Talk
            </button>
          </Link>

        </div>
      )}
    </nav>
  );
}