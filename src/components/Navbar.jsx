import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="flex justify-between px-8 py-4 border-b dark:border-gray-700">
      <h1 className="font-bold text-xl">Ravi Peetha</h1>

      <div className="flex gap-6 items-center">
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/blog">Blog</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <ThemeToggle />
      </div>
    </nav>
  );
}