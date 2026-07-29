import { motion } from "framer-motion";

export default function Timeline() {
  const items = [
    {
      year: "2024 - Present",
      role: "Innovation Manager",
      company: "Your Company",
      description: "Leading IoT and AI initiatives for smart infrastructure."
    },
    {
      year: "2020 - 2024",
      role: "Senior Engineer",
      company: "Previous Company",
      description: "Built scalable industrial IoT systems."
    },
    {
      year: "2017 - 2020",
      role: "Engineer",
      company: "Earlier Company",
      description: "Worked on automation and embedded systems."
    }
  ];

  return (
    <div className="relative border-l border-gray-300 dark:border-gray-700 ml-4">
      {items.map((item, index) => (
        <motion.div
          key={index}
          className="mb-10 ml-6"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Dot */}
          <div className="absolute w-4 h-4 bg-indigo-500 rounded-full -left-2"></div>

          {/* Content */}
          <h3 className="text-lg font-semibold">
            {item.role} — {item.company}
          </h3>

          <span className="text-sm text-gray-500">
            {item.year}
          </span>

          <p className="text-gray-600 dark:text-gray-400 mt-2">
            {item.description}
          </p>
        </motion.div>
      ))}
    </div>
  );
}