import { motion } from "framer-motion";
import CertificatesSection from "./CertificatesSection";

const skills = [
  "AI", "IoT", "LoRaWAN", "Python", "Computer Vision",
  "Industrial Automation", "Project Management", "React"
];

const experiences = [
  {
    company: "Dualroots IT Solutions",
    roles: [
      {
        title: "Innovation Manager – Connected Technologies",
        period: "Jul 2025 – Present",
        desc: "Leading AI & IoT solutions for industrial sectors including Oil & Gas, Construction, and Mining. Building predictive and safety-focused intelligent systems.",
      },
      {
        title: "IoT Specialist / Technical Project Manager",
        period: "Jul 2024 – Aug 2025",
        desc: "Managed IoT deployments, led technical teams, and delivered scalable connected solutions.",
      },
    ],
  },
  {
    company: "CyberEye",
    roles: [
      {
        title: "Technical Project Manager",
        period: "Apr 2022 – Jul 2024",
        desc: "Led large-scale IoT & LoRaWAN deployments ensuring performance and customer satisfaction.",
      },
      {
        title: "Senior IoT Application Engineer",
        period: "Aug 2020 – Apr 2022",
        desc: "Developed scalable IoT applications and backend systems.",
      },
    ],
  },
  {
    company: "ProYuga Advanced Technologies",
    roles: [
      {
        title: "Hardware Application Development Engineer",
        period: "Jun 2019 – Jul 2020",
        desc: "Worked on hardware architecture and IoT-based solutions.",
      },
      {
        title: "Virtual Reality IoT Intern",
        period: "Dec 2018 – May 2019",
        desc: "Built VR-integrated IoT applications and prototypes.",
      },
    ],
  },
  {
    company: "ScriptBees",
    roles: [
      {
        title: "Software Trainee (Internship)",
        period: "Aug 2018 – Nov 2018",
        desc: "Worked on Python, Machine Learning, and IoT-based applications.",
      },
    ],
  },
];


export default function About() {
  return (
    <section className="min-h-screen bg-[#050816] text-white px-6 md:px-20 py-24">

      {/* HEADER */}
      <motion.h1 
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-6xl font-bold mb-6"
      >
        About Me
      </motion.h1>

      {/* SUMMARY */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-gray-400 max-w-4xl leading-relaxed mb-12"
      >
        Innovation Manager specializing in AI, IoT, and Connected Technologies.
        I build intelligent industrial systems that improve safety, efficiency, and compliance.
        Passionate about solving real-world problems using cutting-edge technology.
      </motion.p>

      {/* SKILLS */}
      <div className="mb-20">
        <h2 className="text-2xl font-semibold mb-6">Skills</h2>

        <div className="flex flex-wrap gap-3">
          {skills.map((skill, i) => (
            <motion.span
              key={i}
              whileHover={{ scale: 1.1 }}
              className="px-4 py-2 bg-white/10 border border-white/20 rounded-full text-sm"
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </div>

      {/* TIMELINE */}
<div className="relative border-l border-white/10 pl-8 space-y-12">

  {experiences.map((exp, i) => (
    <motion.div
      key={i}
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay: i * 0.2 }}
      className="relative"
    >

      {/* DOT
      <div className="absolute -left-[18px] top-2 w-4 h-4 bg-blue-500 rounded-full shadow-lg shadow-blue-500/50"></div> */}

      {/* COMPANY */}
      <h3 className="text-xl font-semibold mb-4 text-blue-400">
        {exp.company}
      </h3>

      {/* ROLES */}
      <div className="space-y-4">
        {exp.roles.map((role, idx) => (
          <div
            key={idx}
            className="bg-white/5 backdrop-blur-md border border-white/10 p-5 rounded-xl"
          >
            <h4 className="font-semibold">
              {role.title}
            </h4>

            <p className="text-gray-500 text-sm mb-2">
              {role.period}
            </p>

            <p className="text-gray-400">
              {role.desc}
            </p>
          </div>
        ))}
      </div>

    </motion.div>
  ))}

</div>

      {/* EDUCATION */}
      <h2 className="text-2xl font-semibold mt-20 mb-8">
        Education
      </h2>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white/5 p-6 rounded-xl border border-white/10">
          <h3 className="font-semibold">B.Tech</h3>
          <p className="text-gray-400">ECE – RGUKT Nuzvid</p>
          <p className="text-gray-500 text-sm">2015 – 2019</p>
          <p className="text-green-400 text-sm">91%</p>
        </div>

        <div className="bg-white/5 p-6 rounded-xl border border-white/10">
          <h3 className="font-semibold">PUC</h3>
          <p className="text-gray-400">M.Bi.P.C – RGUKT</p>
          <p className="text-gray-500 text-sm">2013 – 2015</p>
          <p className="text-green-400 text-sm">93%</p>
        </div>

        <div className="bg-white/5 p-6 rounded-xl border border-white/10">
          <h3 className="font-semibold">SSC</h3>
          <p className="text-gray-400">Z.P.H.S Bonangi</p>
          <p className="text-gray-500 text-sm">2011 – 2013</p>
          <p className="text-green-400 text-sm">97%</p>
        </div>

      </div>

 <CertificatesSection />

    </section>
    
  );
}