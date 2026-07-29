import { Link, useLocation } from "react-router-dom";
import profile from "../assets/ravi1.jpeg";

export default function Navbar() {
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },

    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed w-full top-0 z-50 px-6 md:px-20 py-4 flex justify-between items-center bg-white/5 backdrop-blur-lg border-b border-white/10 text-white">

      {/* 🔥 LEFT: CLICKABLE LOGO */}
      <Link to="/" className="flex items-center gap-3 group">

        {/* PROFILE IMAGE */}
        <div className="relative">
          <img
            src={profile}
            alt="Ravi"
            className="w-10 h-10 rounded-full object-cover border-2 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.6)] group-hover:scale-105 transition duration-300"
          />

          {/* subtle glow pulse */}
          <div className="absolute inset-0 rounded-full bg-blue-500 opacity-20 blur-md group-hover:opacity-40 transition"></div>
        </div>

        {/* NAME */}
        <h1 className="text-lg md:text-xl font-semibold tracking-wide group-hover:text-blue-400 transition">
          Ravi Peetha
        </h1>

      </Link>

      {/* NAV LINKS */}
      <div className="hidden md:flex gap-8 text-sm">
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`relative transition duration-300 ${
              location.pathname === link.path
                ? "text-white font-semibold"
                : "text-gray-400 hover:text-white"
            }`}
          >
            {link.name}

            {/* underline animation */}
            <span
              className={`absolute left-0 -bottom-1 h-[2px] bg-blue-500 transition-all duration-300 ${
                location.pathname === link.path
                  ? "w-full"
                  : "w-0 hover:w-full"
              }`}
            ></span>
          </Link>
        ))}
      </div>

      {/* CTA BUTTON */}
      <Link to="/contact">
        <button className="px-5 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/30 transition duration-300">
          Let’s Talk
        </button>
      </Link>

    </nav>
  );
}