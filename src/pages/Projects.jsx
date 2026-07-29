import { Link } from "react-router-dom";

const projectsData = [
  {
    id: "safety-monitoring",
    title: "Smart Site Safety Monitoring",
    img: "https://images.unsplash.com/photo-1581091215367-59ab6b4f2e9b",
  },
  {
    id: "ai-video-analytics",
    title: "AI Video Analytics Platform",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
  },
  {
    id: "iot-services",
    title: "IoT Managed Services",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475",
  },
  {
    id: "motopark",
    title: "Motopark E-Commerce Platform",
    img: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796",
  },
  {
    id: "water-management",
    title: "Smart City Water Management",
    img: "https://images.unsplash.com/photo-1509395176047-4a66953fd231",
  },
  {
    id: "smart-campus",
    title: "Smart Campus",
    img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b",
  },
  {
    id: "vr-cricket",
    title: "Virtual Reality Cricket Bat",
    img: "https://images.unsplash.com/photo-1593341646782-e0c4e6bb7c83",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="min-h-screen bg-[#050816] text-white px-6 md:px-20 py-24">
      
      <h1 className="text-3xl md:text-5xl font-bold mb-12 text-center">
        My Projects
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        {projectsData.map((project) => (
          <Link
            key={project.id}
            to={`/projects/${project.id}`}
            className="rounded-xl overflow-hidden bg-white/5 border border-white/10 hover:scale-105 transition duration-300"
          >
            <img
              src={project.img}
              alt={project.title}
              className="w-full h-48 object-cover"
            />

            <div className="p-4">
              <h2 className="text-lg font-semibold">
                {project.title}
              </h2>
            </div>
          </Link>
        ))}
      </div>

    </section>
  );
}