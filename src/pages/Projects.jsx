import { motion } from "framer-motion";
import Reveal from "../components/Reveal";

const projects = [
  {
    title: "AI Platform",
    img: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
  },
  {
    title: "IoT Dashboard",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
  },
  {
    title: "E-Commerce",
    img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
  },
];

export default function Projects() {
  return (
    <motion.div className="min-h-screen pt-28 px-10">
      <Reveal>
        <h1 className="text-4xl mb-10 gradient-text">Projects</h1>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            whileHover={{ rotateY: 10, scale: 1.05 }}
            className="rounded-2xl overflow-hidden bg-white/5 border border-white/10"
          >
            <img src={p.img} className="h-48 w-full object-cover" />
            <div className="p-5">
              <h2 className="text-lg">{p.title}</h2>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}