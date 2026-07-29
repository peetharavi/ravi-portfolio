import { useParams, Link } from "react-router-dom";

const projectDetails = {
  "safety-monitoring": {
  title: "Smart Site Safety Monitoring",
  img: "https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg",
  desc: "AI-powered system designed for hazardous industries like oil & gas and construction. It detects PPE compliance, unsafe behavior, and sends real-time alerts to improve workplace safety.",
},

  "ai-video-analytics": {
    title: "AI Video Analytics Platform",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    desc: "A scalable video analytics solution that processes live camera feeds using AI models to detect anomalies, improve security, and enhance operational efficiency.",
  },

  "iot-services": {
    title: "IoT Managed Services",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    desc: "End-to-end IoT ecosystem providing device monitoring, predictive maintenance, and centralized dashboards across multiple industrial use cases.",
  },

  "motopark": {
    title: "Motopark E-Commerce Platform",
    img: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796",
    desc: "A modern e-commerce platform for automobile accessories with payment integration, inventory management, and customer analytics.",
  },

  "water-management": {
    title: "Smart City Water Management",
    img: "https://images.unsplash.com/photo-1509395176047-4a66953fd231",
    desc: "IoT-based water monitoring system for cities that tracks usage, detects leaks, and provides real-time analytics for efficient resource management.",
  },

  "smart-campus": {
    title: "Smart Campus",
    img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b",
    desc: "Integrated campus solution combining access control, attendance, energy monitoring, and smart automation systems.",
  },

 "vr-cricket": {
  title: "Virtual Reality Cricket Bat",
  img: "https://images.pexels.com/photos/163452/cricket-bat-ball-sport-game-163452.jpeg",
  desc: "VR-based cricket training tool that uses motion sensors and immersive environments to improve player performance and technique.",
},
};

export default function ProjectDetails() {
  const { id } = useParams();
  const project = projectDetails[id];

  if (!project) {
    return (
      <div className="text-white p-20">
        Project not found
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#050816] text-white px-6 md:px-20 py-24">

      <Link to="/projects" className="text-blue-400 mb-6 inline-block">
        ← Back to Projects
      </Link>

      <img
        src={project.img}
        alt={project.title}
        className="w-full max-h-[400px] object-cover rounded-xl mb-8"
      />

      <h1 className="text-3xl md:text-5xl font-bold mb-4">
        {project.title}
      </h1>

      <p className="text-gray-400 max-w-3xl leading-relaxed">
        {project.desc}
      </p>

    </section>
  );
}