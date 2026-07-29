import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed w-full top-0 z-50 px-6 md:px-20 py-4 flex justify-between items-center bg-white/5 backdrop-blur-lg border-b border-white/10 text-white">

      {/* LOGO */}
      <h1 className="text-lg md:text-xl font-bold">
        Ravi Peetha
      </h1>

      {/* NAV LINKS */}
      <div className="hidden md:flex gap-8 text-sm">

        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`cursor-pointer transition duration-300 ${
              location.pathname === link.path
                ? "text-white font-semibold"
                : "text-gray-400 hover:text-white"
            }`}
          >
            {link.name}
          </Link>
        ))}

      </div>

      {/* BUTTON */}
      <Link to="/contact">
        <button className="px-5 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 hover:scale-105 transition">
          Let’s Talk
        </button>
      </Link>

    </nav>
  );
}